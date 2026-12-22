import jobsHandler from '../../api/jobs.js';
import { runNodeHandler } from './_adapter.mjs';

export default async (req) => runNodeHandler(jobsHandler, req);

export const config = {
  path: '/api/jobs'
};
