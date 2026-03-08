import { Router } from 'express';
import { calcInvoiceController } from '../controllers/invoice.controller';

const router = Router();

router.post('/calc', calcInvoiceController);

export default router;
