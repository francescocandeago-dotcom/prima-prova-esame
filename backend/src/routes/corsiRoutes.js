import { Router } from 'express';
import { autentica, soloReferenti } from '../middlewares/autenticazione.js';
import { getCorsi, postCorso, deleteCorso } from '../controllers/corsiController.js';

const router = Router();

router.get('/', autentica, getCorsi);
router.post('/', autentica, soloReferenti, postCorso);
router.delete('/:id', autentica, soloReferenti, deleteCorso);

export default router;