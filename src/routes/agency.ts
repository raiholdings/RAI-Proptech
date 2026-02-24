import { Router } from 'express';
import db from '../lib/db';
import { AuthRequest, authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);
router.use(authorize(['AGENCY']));

// 1. Dashboard Stats for Agency
router.get('/dashboard', (req: AuthRequest, res) => {
  const agencyId = req.user?.id;
  
  const stats = {
    totalSales: db.prepare('SELECT COUNT(*) as count FROM broker_profiles WHERE agencyId = ?').get(agencyId).count,
    totalLeads: db.prepare(`
      SELECT COUNT(*) as count 
      FROM leads l
      JOIN broker_profiles bp ON l.saleId = bp.id
      WHERE bp.agencyId = ?
    `).get(agencyId).count,
    activeBookings: db.prepare(`
      SELECT COUNT(*) as count 
      FROM bookings b
      JOIN broker_profiles bp ON b.agentId = bp.id
      WHERE bp.agencyId = ? AND b.bookingStatus = 'PENDING'
    `).get(agencyId).count,
    totalRevenue: 5000000000, // Mocked
  };
  
  res.json(stats);
});

// 2. Manage Team
router.get('/team', (req: AuthRequest, res) => {
  const team = db.prepare(`
    SELECT u.id, u.fullName, u.email, bp.rating, bp.totalDeals, bp.specialization
    FROM users u
    JOIN broker_profiles bp ON u.id = bp.id
    WHERE bp.agencyId = ?
  `).all(req.user?.id);
  res.json(team);
});

// 3. Agency Leads (All leads from their brokers)
router.get('/crm/leads', (req: AuthRequest, res) => {
  const leads = db.prepare(`
    SELECT l.*, u.fullName as brokerName
    FROM leads l
    JOIN broker_profiles bp ON l.saleId = bp.id
    JOIN users u ON bp.id = u.id
    WHERE bp.agencyId = ?
  `).all(req.user?.id);
  res.json(leads);
});

export default router;
