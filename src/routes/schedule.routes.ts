import { Router } from 'express';
import { generateScheduleController } from '../controllers/schedule.controller';

const router = Router();

router.post('/generate', generateScheduleController);

export default router;
