import { Router } from 'express';
import * as DealsCtrl from '../controllers/deals.controller';
import { auth } from '../middlewares/auth';

const router = Router();

router.get('/', DealsCtrl.list);
router.post('/', auth(true), DealsCtrl.create);

export default router;
