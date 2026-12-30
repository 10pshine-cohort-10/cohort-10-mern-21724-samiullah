import { Router } from 'express';
import { create, getAll, getOne, update, remove} from '../controllers/noteController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();


router.get('/',authMiddleware, getAll);
router.post('/',authMiddleware, create);
router.get('/:id', authMiddleware, getOne);
router.put('/:id', authMiddleware, update);
router.delete('/:id', authMiddleware, remove);

export default router;