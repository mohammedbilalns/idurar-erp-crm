import express from 'express';
const router = express.Router();

import { catchErrors } from '#/handlers/errorHandlers.js';
import adminAuth from '#/controllers/coreControllers/adminAuth/index.js';
router.route('/login').post(catchErrors(adminAuth.login));

router.route('/forgetpassword').post(catchErrors(adminAuth.forgetPassword));
router.route('/resetpassword').post(catchErrors(adminAuth.resetPassword));

router.route('/logout').post(adminAuth.isValidAuthToken, catchErrors(adminAuth.logout));

export default router;
