/* ============================================================
   reCAPTCHA Enterprise Verification
   Uses Google Cloud RecaptchaEnterpriseServiceClient
   ============================================================ */

const { RecaptchaEnterpriseServiceClient } = require('@google-cloud/recaptcha-enterprise');

let client = null;

function getClient() {
  if (!client) {
    // Initialize client with credentials from environment
    const credentials = process.env.GOOGLE_CLOUD_CREDENTIALS;
    if (credentials) {
      try {
        const creds = JSON.parse(credentials);
        client = new RecaptchaEnterpriseServiceClient({ credentials });
      } catch (error) {
        console.error('Failed to parse GOOGLE_CLOUD_CREDENTIALS:', error);
        // Fall back to default ADC (Application Default Credentials)
        client = new RecaptchaEnterpriseServiceClient();
      }
    } else {
      // Use default ADC
      client = new RecaptchaEnterpriseServiceClient();
    }
  }
  return client;
}

/**
 * Create an assessment to analyze the risk of a UI action
 * @param {Object} options - Assessment options
 * @param {string} options.token - The reCAPTCHA token from client
 * @param {string} options.recaptchaAction - The action name (e.g., 'SUBMIT', 'LOGIN')
 * @param {string} options.projectID - Google Cloud project ID
 * @param {string} options.recaptchaKey - reCAPTCHA site key
 * @returns {Promise<Object>} - Assessment result with score and validity
 */
async function createAssessment({
  token,
  recaptchaAction,
  projectID = process.env.RECAPTCHA_PROJECT_ID,
  recaptchaKey = process.env.RECAPTCHA_SITE_KEY
}) {
  // If no project ID or credentials, fall back to standard verification
  if (!projectID || !process.env.GOOGLE_CLOUD_CREDENTIALS) {
    console.warn('reCAPTCHA Enterprise not configured, falling back to standard verification');
    return await verifyStandard(token);
  }

  try {
    const client = getClient();
    const projectPath = client.projectPath(projectID);

    // Build the assessment request
    const request = {
      assessment: {
        event: {
          token: token,
          siteKey: recaptchaKey,
        },
      },
      parent: projectPath,
    };

    const [response] = await client.createAssessment(request);

    // Check if the token is valid
    if (!response.tokenProperties.valid) {
      console.log(`reCAPTCHA token invalid: ${response.tokenProperties.invalidReason}`);
      return {
        valid: false,
        error: 'Invalid reCAPTCHA token',
        reason: response.tokenProperties.invalidReason
      };
    }

    // Check if the expected action was executed
    if (response.tokenProperties.action === recaptchaAction) {
      // Get the risk score (0.0 - 1.0, higher is more risky)
      const score = response.riskAnalysis?.score || 0;
      
      // Log reasons for debugging
      if (response.riskAnalysis?.reasons) {
        response.riskAnalysis.reasons.forEach((reason) => {
          console.log(`reCAPTCHA risk reason: ${reason}`);
        });
      }

      return {
        valid: true,
        score: score,
        action: response.tokenProperties.action
      };
    } else {
      console.log(`Action mismatch: expected ${recaptchaAction}, got ${response.tokenProperties.action}`);
      return {
        valid: false,
        error: 'Action mismatch',
        expected: recaptchaAction,
        received: response.tokenProperties.action
      };
    }
  } catch (error) {
    console.error('reCAPTCHA Enterprise assessment failed:', error);
    // Fall back to standard verification on error
    return await verifyStandard(token);
  }
}

/**
 * Standard reCAPTCHA v2/v3 verification (fallback)
 * @param {string} token - The reCAPTCHA token
 * @returns {Promise<Object>} - Verification result
 */
async function verifyStandard(token) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  
  if (!secret) {
    // If no secret key configured, skip verification (for development)
    console.warn('RECAPTCHA_SECRET_KEY not configured, skipping verification');
    return { valid: true, skipped: true };
  }

  if (!token) {
    return { valid: false, error: 'reCAPTCHA token is required' };
  }

  try {
    const resp = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }).toString()
    });
    const data = await resp.json().catch(() => ({}));
    
    if (data && data.success) {
      return { valid: true, score: data.score || 0 };
    }
    
    return { 
      valid: false, 
      error: 'reCAPTCHA verification failed',
      'error-codes': data['error-codes'] 
    };
  } catch (error) {
    console.error('Standard reCAPTCHA verification failed:', error);
    return { valid: false, error: 'Could not verify reCAPTCHA' };
  }
}

/**
 * Verify reCAPTCHA token with automatic fallback
 * @param {string} token - The reCAPTCHA token
 * @param {string} action - The action name for Enterprise
 * @returns {Promise<Object>} - Verification result
 */
async function verifyRecaptcha(token, action = 'SUBMIT') {
  if (!token) {
    return { valid: false, error: 'reCAPTCHA token is required' };
  }

  // Try Enterprise first, fall back to standard
  const result = await createAssessment({
    token,
    recaptchaAction: action
  });

  // For Enterprise, check score threshold (0.5 is recommended)
  if (result.valid && typeof result.score === 'number') {
    const threshold = 0.5;
    if (result.score > threshold) {
      return {
        valid: false,
        error: 'High risk score detected',
        score: result.score
      };
    }
    return result;
  }

  return result;
}

module.exports = { verifyRecaptcha, createAssessment };
