import contactHandler from '../../api/contact.js';
import { runNodeHandler } from './_adapter.mjs';

export default async (req) => runNodeHandler(contactHandler, req);

export const config = {
  path: '/api/contact'
};
