import { Router } from 'express';
import * as commentServices from './comment-services.js';
const router = Router();

router.post('/', commentServices.bulkCreateComments);
router.patch('/:id', commentServices.updateCommentById);
router.post('/find-or-create', commentServices.findOrCreateComment);
router.get('/search', commentServices.findCommentsByWord);
router.get('/newest/:postId', commentServices.getRecentCommentsForPost);
router.get('/details/:id', commentServices.getCommentWithDetails);

export default router;