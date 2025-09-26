import { Router } from 'express';
import * as userServices from './user-services.js';

const router = Router();

router.get('/', userServices.getUsers);
router.post('/signup', userServices.signupUser);
router.put('/:id', userServices.updateUserById);
router.get('/:id', userServices.getUserById);
router.delete('/:id', userServices.deleteUserById);

export default router;