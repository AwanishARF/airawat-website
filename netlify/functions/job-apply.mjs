import jobApplyHandler from '../../api/job-apply.js';
import { runNodeHandler } from './_adapter.mjs';

export default async (req) => runNodeHandler(jobApplyHandler, req);

export const config = {
  path: '/api/job-apply'
};
