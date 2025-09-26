import { Router } from 'express';
import * as postsServices from './post-services.js';

const router = Router();

router.post('/', postsServices.createPost);
router.delete('/:id', postsServices.deletePostById); 
router.get('/details', postsServices.getPostsDetails); 
router.get('/comment-count', postsServices.getPostsCommentCount); 




export default router;