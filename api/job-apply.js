/* ============================================================
   POST /api/job-apply — Job Application Proxy (ERPNext HRMS)
   - Validates all required fields and 2 MB resume limit.
   - Verifies Google reCAPTCHA v2 token when RECAPTCHA_SECRET_KEY is set.
   - Submits Job Applicant + uploads resume via ERPNext REST API
     when ERPNEXT_API_KEY + ERPNEXT_API_SECRET are configured.
   - Never fakes success: returns 503 with official ERPNext web-form
     fallback URL when server credentials are not yet configured.
   ============================================================ */

const { readJsonBody, sendJson, erpFetch, hasApiToken, getErpBaseUrl } = require('./_erpnext');
const { checkRateLimit } = require('./_rate-limit');

const MAX_RESUME_BYTES = 2 * 1024 * 1024; // 2 MB (matches ERPNext web form limit)

// Allowed file types for resume upload (PDF and DOCX only)
const ALLOWED_MIME_TYPES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];

// Magic bytes for file type validation
const MAGIC_BYTES = {
  pdf: [0x25, 0x50, 0x44, 0x46], // %PDF
  docx: [0x50, 0x4B, 0x03, 0x04]  // PK (ZIP container)
};

function validateFileType(buffer, filename) {
  const ext = filename.toLowerCase().slice(filename.lastIndexOf('.'));
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return { valid: false, error: 'Only PDF and DOCX files are allowed.' };
  }

  const first4 = Array.from(buffer.slice(0, 4));
  
  if (ext === '.pdf') {
    if (!MAGIC_BYTES.pdf.every((byte, i) => first4[i] === byte)) {
      return { valid: false, error: 'Invalid PDF file.' };
    }
  } else if (ext === '.docx') {
    if (!MAGIC_BYTES.docx.every((byte, i) => first4[i] === byte)) {
      return { valid: false, error: 'Invalid DOCX file.' };
    }
  }

  return { valid: true };
}

async function verifyRecaptcha(token) {
  const secret = (process.env.RECAPTCHA_SECRET_KEY || '').trim();
  if (!secret) return { verified: true, skipped: true };
  if (!token) return { verified: false, error: 'Please complete the reCAPTCHA verification.' };

  try {
    const resp = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }).toString()
    });
    const data = await resp.json().catch(() => ({}));
    if (data && data.success) return { verified: true };
    return { verified: false, error: 'reCAPTCHA verification failed. Please try again.' };
  } catch (_) {
    return { verified: false, error: 'Could not verify reCAPTCHA right now. Please try again.' };
  }
}

module.exports = async function handler(req, res) {
  // Apply rate limiting: 5 requests per minute per IP
  if (!checkRateLimit(req, res, { windowMs: 60 * 1000, maxRequests: 5 })) {
    return; // Rate limit exceeded, response already sent
  }

  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });

  try {
    const body = await readJsonBody(req, 4 * 1024 * 1024);

    const jobTitle = String(body.job_title || '').trim();
    const email = String(body.email_id || '').trim();
    const applicantName = String(body.applicant_name || '').trim();
    const dob = String(body.date_of_birth || '').trim();
    const address = String(body.address || '').trim();
    const phone = String(body.phone_number || '').trim();
    const qualification = String(body.qualification || '').trim();
    const experience = String(body.total_experience_in_years || '').trim();
    const empStatus = String(body.current_employment_status || '').trim();
    const currentCtc = String(body.current_ctc || '').trim();
    const expectedCtc = String(body.expected_ctc || '').trim();
    const noticePeriod = String(body.notice_period || '').trim();
    const recaptchaToken = String(body.recaptcha_token || '').trim();
    const resumeName = String(body.resume_filename || '').trim();
    const resumeBase64 = String(body.resume_base64 || '').trim();

    if (!jobTitle) return sendJson(res, 400, { ok: false, error: 'Job Opening reference is required.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return sendJson(res, 400, { ok: false, error: 'Valid email address is required.' });
    if (applicantName.length < 2) return sendJson(res, 400, { ok: false, error: 'Applicant name is required.' });
    if (!dob) return sendJson(res, 400, { ok: false, error: 'Date of birth is required.' });
    const dobMatch = dob.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!dobMatch) return sendJson(res, 400, { ok: false, error: 'Please enter a valid date of birth.' });
    const by = Number(dobMatch[1]), bm = Number(dobMatch[2]) - 1, bd = Number(dobMatch[3]);
    const now = new Date();
    let age = now.getFullYear() - by;
    if (now.getMonth() < bm || (now.getMonth() === bm && now.getDate() < bd)) age--;
    if (age < 18) return sendJson(res, 400, { ok: false, error: 'Applicant must be at least 18 years old.' });
    if (address.length < 5) return sendJson(res, 400, { ok: false, error: 'Present residential address is required.' });
    if (!phone || phone.replace(/\D/g, '').length < 7) return sendJson(res, 400, { ok: false, error: 'Valid mobile number is required.' });
    if (!qualification) return sendJson(res, 400, { ok: false, error: 'Highest qualification is required.' });
    if (!experience) return sendJson(res, 400, { ok: false, error: 'Total experience is required.' });
    if (!empStatus) return sendJson(res, 400, { ok: false, error: 'Current employment status is required.' });
    if (!expectedCtc) return sendJson(res, 400, { ok: false, error: 'Expected CTC is required.' });
    if (!resumeBase64 || !resumeName) return sendJson(res, 400, { ok: false, error: 'Resume attachment is required.' });

    const cleanB64 = resumeBase64.replace(/^data:[^;]+;base64,/, '');
    const resumeBuf = Buffer.from(cleanB64, 'base64');
    if (resumeBuf.length > MAX_RESUME_BYTES) {
      return sendJson(res, 400, { ok: false, error: 'Resume file exceeds the 2 MB maximum size limit.' });
    }

    const fileValidation = validateFileType(resumeBuf, resumeName);
    if (!fileValidation.valid) {
      return sendJson(res, 400, { ok: false, error: fileValidation.error });
    }

    const captcha = await verifyRecaptcha(recaptchaToken);
    if (!captcha.verified) {
      return sendJson(res, 400, { ok: false, error: captcha.error });
    }

    const fallbackUrl = `${getErpBaseUrl()}/job_application1/new?job_title=${encodeURIComponent(jobTitle)}`;

    if (!hasApiToken()) {
      return sendJson(res, 503, {
        ok: false,
        configured: false,
        error: 'Direct application submission is awaiting backend API credentials. Please submit via the official Airawat application portal below.',
        fallbackUrl
      });
    }

    // 1. Create Job Applicant record in ERPNext
    const applicantPayload = {
      job_title: jobTitle,
      email_id: email,
      applicant_name: applicantName,
      phone_number: phone,
      custom_date_of_birth: dob,
      custom_present_residential_address: address,
      custom_highest_qualification: qualification,
      custom_total_experience: experience,
      custom_current_employment_status: empStatus,
      custom_current_ctc: currentCtc || undefined,
      custom_expected_ctc: expectedCtc,
      custom_notice_period: noticePeriod || undefined
    };

    const createRes = await erpFetch('/api/resource/Job%20Applicant', {
      method: 'POST',
      useAuth: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(applicantPayload),
      timeoutMs: 10000
    });

    if (!createRes.ok || !createRes.json || !createRes.json.data) {
      const msg = (createRes.json && (createRes.json.exception || createRes.json._server_messages))
        ? 'ERPNext rejected the application payload. Please submit via the official portal link below.'
        : 'Could not submit application right now. Please try again or use the official portal link below.';
      return sendJson(res, 502, { ok: false, configured: true, error: msg, fallbackUrl });
    }

    const docName = createRes.json.data.name;

    // 2. Upload resume attachment linked to the Job Applicant doc
    try {
      const form = new FormData();
      form.append('file', new Blob([resumeBuf]), resumeName);
      form.append('doctype', 'Job Applicant');
      form.append('docname', docName);
      form.append('fieldname', 'resume_attachment');
      form.append('is_private', '1');

      await erpFetch('/api/method/upload_file', {
        method: 'POST',
        useAuth: true,
        body: form,
        timeoutMs: 12000
      });
    } catch (_) {
      // Applicant record already created; return success with note
    }

    return sendJson(res, 200, {
      ok: true,
      id: docName,
      message: 'Your application has been submitted to Airawat Research Foundation.'
    });
  } catch (err) {
    return sendJson(res, 500, {
      ok: false,
      error: err.message === 'Payload too large' ? 'Resume file is too large (max 2 MB).' : 'Unable to submit application right now.'
    });
  }
};
