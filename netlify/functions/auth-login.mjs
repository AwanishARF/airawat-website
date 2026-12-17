import loginHandler from '../../api/auth/login.js';
import { runNodeHandler } from './_adapter.mjs';

export default async (req) => runNodeHandler(loginHandler, req);

export const config = {
  path: '/api/auth/login'
};
