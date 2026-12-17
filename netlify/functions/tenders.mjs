import tendersHandler from '../../api/tenders.js';
import { runNodeHandler } from './_adapter.mjs';

export default async (req) => runNodeHandler(tendersHandler, req);

export const config = {
  path: '/api/tenders'
};
