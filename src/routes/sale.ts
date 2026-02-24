import { Router } from 'express';
import db from '../lib/db';
import { AuthRequest, authenticate, authorize } from '../middleware/auth';
import { WebSocket } from 'ws';

const router = Router();

router.use(authenticate);
router.use(authorize(['SALE', 'AGENCY']));

// 1. Dashboard Stats for Sale
router.get('/dashboard', (req: AuthRequest, res) => {
  const saleId = req.user?.id;
  
  const stats = {
    totalLeads: db.prepare('SELECT COUNT(*) as count FROM leads WHERE saleId = ?').get(saleId).count,
    activeBookings: db.prepare("SELECT COUNT(*) as count FROM bookings WHERE agentId = ? AND bookingStatus = 'PENDING'").get(saleId).count,
    closedDeals: db.prepare("SELECT COUNT(*) as count FROM bookings WHERE agentId = ? AND bookingStatus = 'COMPLETED'").get(saleId).count,
    totalCommission: 125000000, // Mocked for now
  };
  
  res.json(stats);
});

// 2. Manage Leads (CRM)
router.get('/leads', (req: AuthRequest, res) => {
  const leads = db.prepare('SELECT * FROM leads WHERE saleId = ?').all(req.user?.id);
  res.json(leads);
});

router.post('/leads', (req: AuthRequest, res) => {
  const { fullName, email, phone, interestProject } = req.body;
  const saleId = req.user?.id;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO leads (id, saleId, fullName, email, phone, status, interestProject)
    VALUES (?, ?, ?, ?, ?, 'NEW', ?)
  `).run(id, saleId, fullName, email, phone, interestProject);

  // Broadcast to all connected clients (in a real app, we'd filter by saleId/agencyId)
  const wss: any = req.app.get('wss');
  if (wss) {
    const message = JSON.stringify({
      type: 'NEW_LEAD',
      data: { id, fullName, interestProject, saleId }
    });
    wss.clients.forEach((client: any) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
  
  res.json({ id, message: 'Lead created successfully' });
});

router.get('/leads/:id/interactions', (req: AuthRequest, res) => {
  const interactions = db.prepare('SELECT * FROM crm_interactions WHERE leadId = ? ORDER BY interactedAt DESC').all(req.params.id);
  res.json(interactions);
});

router.post('/leads/interactions', (req: AuthRequest, res) => {
  const { leadId, type, content } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO crm_interactions (id, leadId, type, content)
    VALUES (?, ?, ?, ?)
  `).run(id, leadId, type, content);
  
  res.json({ id, message: 'Interaction logged' });
});

router.patch('/leads/:id/status', (req: AuthRequest, res) => {
  const { status } = req.body;
  db.prepare('UPDATE leads SET status = ? WHERE id = ? AND saleId = ?')
    .run(status, req.params.id, req.user?.id);
  res.json({ message: 'Lead status updated' });
});

// 3. Project Registrations
router.get('/projects', (req: AuthRequest, res) => {
  // Projects the sale is registered for
  const projects = db.prepare(`
    SELECT p.*, pr.status as registrationStatus
    FROM projects p
    JOIN project_registrations pr ON p.id = pr.projectId
    WHERE pr.registrantId = ?
  `).all(req.user?.id);
  res.json(projects);
});

router.post('/projects/:projectId/register', (req: AuthRequest, res) => {
  const { projectId } = req.params;
  const registrantId = req.user?.id;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO project_registrations (id, projectId, registrantId, registrantType, status)
    VALUES (?, ?, ?, 'SALE', 'PENDING')
  `).run(id, projectId, registrantId);
  
  res.json({ message: 'Registration submitted' });
});

// 4. Inventory Access
router.get('/projects/:projectId/inventory', (req: AuthRequest, res) => {
  // In a real app, this would query a units table
  const inventory = [
    { id: 'u1', unitNumber: 'A-101', floor: 1, type: '2BR', price: 3500000000, status: 'AVAILABLE' },
    { id: 'u2', unitNumber: 'A-102', floor: 1, type: '3BR', price: 4800000000, status: 'BOOKED' },
    { id: 'u3', unitNumber: 'B-205', floor: 2, type: '1BR', price: 2200000000, status: 'AVAILABLE' },
  ];
  res.json(inventory);
});

// 5. Bookings
router.get('/bookings', (req: AuthRequest, res) => {
  const bookings = db.prepare(`
    SELECT b.*, p.projectName, u.fullName as buyerName
    FROM bookings b
    JOIN projects p ON b.projectId = p.id
    JOIN users u ON b.buyerId = u.id
    WHERE b.agentId = ?
  `).all(req.user?.id);
  res.json(bookings);
});

export default router;
