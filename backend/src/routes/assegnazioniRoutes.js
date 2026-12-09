import { Router } from 'express';
import {
  getAssegnazioni,
  creaAssegnazione,
  aggiornaStato,
  eliminaAssegnazione,
} from '../controllers/assegnazioniController.js';
import { autentica, soloReferente } from '../middlewares/autenticazione.js';

const router = Router();

router.use(autentica);

router.get('/', getAssegnazioni);
router.post('/', soloReferente, creaAssegnazione);
router.patch('/:id/stato', aggiornaStato);
router.delete('/:id', soloReferente, eliminaAssegnazione);

export default router;