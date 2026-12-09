import { Router } from 'express';
import { autentica, soloReferenti } from '../middlewares/autenticazione.js';
import { register, login, getProfilo, getDipendenti } from '../controllers/utentiController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profilo', autentica, getProfilo);
router.get('/dipendenti', autentica, soloReferenti, getDipendenti);

export default router;