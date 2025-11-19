import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { createTask, deleteTask, getTask, getTasks, updateTask } from '../controllers/taskController.js';

const router = Router();

router.use(authMiddleware);
router.get('/', getTasks);
router.post('/', createTask);
router.get('/:id', getTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
