import { Router } from 'express';
import db from '../lib/db';
import { AuthRequest, authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// 1. Buyer Routes
router.get('/buyer/preferences', (req: AuthRequest, res) => {
  const prefs = db.prepare('SELECT * FROM user_preferences WHERE userId = ?').get(req.user?.id);
  res.json(prefs || {});
});

router.get('/buyer/loans', (req: AuthRequest, res) => {
  const loans = db.prepare('SELECT * FROM loan_applications WHERE buyerId = ?').all(req.user?.id);
  res.json(loans);
});

// 2. Sale/Agency Routes
router.get('/sale/leads', (req: AuthRequest, res) => {
  const leads = db.prepare('SELECT * FROM leads WHERE saleId = ?').all(req.user?.id);
  res.json(leads);
});

// 3. Finance Routes
router.get('/finance/applications', authorize(['FINANCE']), (req: AuthRequest, res) => {
  const apps = db.prepare('SELECT * FROM loan_applications').all();
  res.json(apps);
});

// 4. Shared Routes
router.get('/projects', (req: AuthRequest, res) => {
  const projects = db.prepare("SELECT * FROM projects WHERE status = 'ACTIVE' OR status = 'READY_FOR_SALE'").all();
  res.json(projects);
});

export default router;
