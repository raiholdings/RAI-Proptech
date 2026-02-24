import { Router } from 'express';
import db from '../lib/db';
import { AuthRequest, authenticate, authorize } from '../middleware/auth';

const router = Router();

// Apply Developer Authorization to all routes in this router
router.use(authenticate);
router.use(authorize(['DEVELOPER']));

// 1. Market Research
router.get('/market/regions', (req, res) => {
  const regions = db.prepare('SELECT * FROM market_regions').all();
  res.json(regions);
});

router.get('/market/trends', (req, res) => {
  const trends = db.prepare('SELECT * FROM market_trends').all();
  res.json(trends);
});

// 2. Project Management
router.get('/projects', (req: AuthRequest, res) => {
  const projects = db.prepare('SELECT * FROM projects WHERE developerId = ?').all(req.user?.id);
  res.json(projects);
});

router.post('/projects', (req: AuthRequest, res) => {
  const { projectName, location, propertyType, totalUnits, expectedLaunchDate } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO projects (id, developerId, projectName, location, propertyType, totalUnits, expectedLaunchDate)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(id, req.user?.id, projectName, location, propertyType, totalUnits, expectedLaunchDate);

  db.prepare('INSERT INTO project_opening_requirements (projectId) VALUES (?)').run(id);

  res.json({ id, message: 'Project created' });
});

// 3. Project Opening Registration & Requirements
router.get('/projects/:id/requirements', (req: AuthRequest, res) => {
  const requirements = db.prepare('SELECT * FROM project_opening_requirements WHERE projectId = ?').get(req.params.id);
  res.json(requirements);
});

router.patch('/projects/:id/requirements', (req: AuthRequest, res) => {
  const body = req.body;
  const projectId = req.params.id;
  
  // Build dynamic update query
  const fields = [
    'legalDocumentsUploaded',
    'bankGuarantee',
    'pricingTableUploaded',
    'salesPolicyUploaded',
    'paymentScheduleUploaded',
    'unitInventoryUploaded'
  ];

  const updates: string[] = [];
  const params: any[] = [];

  fields.forEach(field => {
    if (body[field] !== undefined) {
      updates.push(`${field} = ?`);
      params.push(body[field] ? 1 : 0);
    }
  });

  if (updates.length > 0) {
    params.push(projectId);
    db.prepare(`
      UPDATE project_opening_requirements 
      SET ${updates.join(', ')}
      WHERE projectId = ?
    `).run(...params);
  }

  // Check if 100% complete
  const reqs: any = db.prepare('SELECT * FROM project_opening_requirements WHERE projectId = ?').get(projectId);
  const isComplete = reqs.legalDocumentsUploaded && reqs.bankGuarantee && reqs.pricingTableUploaded && 
                     reqs.salesPolicyUploaded && reqs.paymentScheduleUploaded && reqs.unitInventoryUploaded;

  if (isComplete) {
    db.prepare("UPDATE projects SET status = 'READY_FOR_SALE' WHERE id = ?").run(projectId);
  } else {
    // If it was READY_FOR_SALE but now something is unchecked, maybe revert to DRAFT
    db.prepare("UPDATE projects SET status = 'DRAFT' WHERE id = ? AND status = 'READY_FOR_SALE'").run(projectId);
  }

  res.json({ message: 'Requirements updated', status: isComplete ? 'READY_FOR_SALE' : 'DRAFT' });
});

// 4. Distribution Analytics
router.get('/projects/:id/distribution', (req, res) => {
  const brokeragesCount = db.prepare('SELECT count(*) as count FROM project_brokerages WHERE projectId = ?').get(req.params.id) as any;
  const agentsCount = db.prepare('SELECT count(*) as count FROM project_agents WHERE projectId = ?').get(req.params.id) as any;
  
  res.json({
    brokerages: brokeragesCount.count,
    agents: agentsCount.count
  });
});

// 5 & 6. Sales & Analytics
router.get('/projects/:id/analytics', (req, res) => {
  const project: any = db.prepare('SELECT totalUnits FROM projects WHERE id = ?').get(req.params.id);
  const bookings: any = db.prepare("SELECT count(*) as count FROM bookings WHERE projectId = ? AND bookingStatus = 'CONFIRMED'").get(req.params.id);
  const deposits: any = db.prepare(`
    SELECT count(*) as count, SUM(depositAmount) as total 
    FROM deposits d 
    JOIN bookings b ON d.bookingId = b.id 
    WHERE b.projectId = ? AND d.paymentStatus = 'PAID'
  `).get(req.params.id);

  const bookedCount = bookings.count || 0;
  const depositedCount = deposits.count || 0;

  res.json({
    totalUnits: project.totalUnits,
    bookedUnits: bookedCount,
    depositedUnits: depositedCount,
    absorptionRate: project.totalUnits > 0 ? (bookedCount / project.totalUnits) * 100 : 0,
    totalDepositAmount: deposits.total || 0,
    dailySalesChartData: [
      { date: '2024-03-01', sales: 5 },
      { date: '2024-03-02', sales: 12 },
      { date: '2024-03-03', sales: 8 },
      { date: '2024-03-04', sales: 15 },
    ]
  });
});

// 8. Dashboard Aggregation
router.get('/dashboard', (req: AuthRequest, res) => {
  const devId = req.user?.id;
  const projects: any = db.prepare("SELECT count(*) as count FROM projects WHERE developerId = ? AND status = 'ACTIVE'").get(devId);
  const bookings: any = db.prepare(`
    SELECT count(*) as count 
    FROM bookings b 
    JOIN projects p ON b.projectId = p.id 
    WHERE p.developerId = ?
  `).get(devId);
  
  const deposits: any = db.prepare(`
    SELECT SUM(d.depositAmount) as total 
    FROM deposits d 
    JOIN bookings b ON d.bookingId = b.id 
    JOIN projects p ON b.projectId = p.id 
    WHERE p.developerId = ? AND d.paymentStatus = 'PAID'
  `).get(devId);

  res.json({
    projectsActive: projects.count,
    totalBookings: bookings.count,
    totalDeposits: deposits.total || 0,
    absorptionAverage: 65.5, // Mocked average
    demandTrendScore: 88,
    totalBrokerages: 15,
    totalAgents: 120
  });
});

// 9. Team Management
router.get('/team', (req: AuthRequest, res) => {
  const members = db.prepare('SELECT id, fullName, email, role, department FROM users WHERE parentId = ?').all(req.user?.id);
  res.json(members);
});

router.post('/team', (req: AuthRequest, res) => {
  const { fullName, email, password, department } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  try {
    db.prepare(`
      INSERT INTO users (id, fullName, email, password, role, parentId, department)
      VALUES (?, ?, ?, ?, 'DEVELOPER', ?, ?)
    `).run(id, fullName, email, password, req.user?.id, department);
    res.json({ id, message: 'Team member created' });
  } catch (err) {
    res.status(400).json({ error: 'Email already exists' });
  }
});

// 10. Legal Documents
router.get('/legal', (req: AuthRequest, res) => {
  const docs = db.prepare(`
    SELECT ld.*, p.projectName 
    FROM legal_documents ld
    JOIN projects p ON ld.projectId = p.id
    WHERE p.developerId = ?
  `).all(req.user?.id);
  res.json(docs);
});

router.post('/legal', (req: AuthRequest, res) => {
  const { projectId, documentName, documentType } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO legal_documents (id, projectId, documentName, documentType)
    VALUES (?, ?, ?, ?)
  `).run(id, projectId, documentName, documentType);
  
  res.json({ id, message: 'Document record created' });
});

// 11. CRM Module
router.get('/crm/leads', (req: AuthRequest, res) => {
  const leads = db.prepare(`
    SELECT l.*, p.projectName 
    FROM leads l
    JOIN projects p ON l.interestProject = p.projectName
    WHERE p.developerId = ?
  `).all(req.user?.id);
  res.json(leads);
});

router.get('/crm/leads/:id/interactions', (req: AuthRequest, res) => {
  const interactions = db.prepare('SELECT * FROM crm_interactions WHERE leadId = ? ORDER BY interactedAt DESC').all(req.params.id);
  res.json(interactions);
});

router.post('/crm/interactions', (req: AuthRequest, res) => {
  const { leadId, type, content } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO crm_interactions (id, leadId, type, content)
    VALUES (?, ?, ?, ?)
  `).run(id, leadId, type, content);
  
  res.json({ id, message: 'Interaction logged' });
});

router.patch('/crm/leads/:id/status', (req: AuthRequest, res) => {
  const { status } = req.body;
  db.prepare('UPDATE leads SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json({ message: 'Lead status updated' });
});

// 12. Distribution Module
router.get('/distribution/registrations', (req: AuthRequest, res) => {
  const devId = req.user?.id;
  const registrations = db.prepare(`
    SELECT pr.*, p.projectName, u.fullName as registrantName, u.email as registrantEmail
    FROM project_registrations pr
    JOIN projects p ON pr.projectId = p.id
    JOIN users u ON pr.registrantId = u.id
    WHERE p.developerId = ?
  `).all(devId);
  res.json(registrations);
});

router.get('/distribution/profile/:type/:id', (req: AuthRequest, res) => {
  const { type, id } = req.params;
  if (type === 'AGENCY') {
    const profile = db.prepare('SELECT * FROM agency_profiles WHERE id = ?').get(id);
    res.json(profile);
  } else {
    const profile = db.prepare(`
      SELECT bp.*, ap.name as agencyName 
      FROM broker_profiles bp
      LEFT JOIN agency_profiles ap ON bp.agencyId = ap.id
      WHERE bp.id = ?
    `).get(id);
    res.json(profile);
  }
});

router.patch('/distribution/registrations/:id/status', (req: AuthRequest, res) => {
  const { status } = req.body;
  db.prepare('UPDATE project_registrations SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json({ message: 'Registration status updated' });
});

router.get('/distribution/readiness/:projectId', (req: AuthRequest, res) => {
  // Calculate readiness score based on leads interested in this project vs total units
  const project: any = db.prepare('SELECT projectName, totalUnits FROM projects WHERE id = ?').get(req.params.projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });

  const leadsCount: any = db.prepare('SELECT count(*) as count FROM leads WHERE interestProject = ?').get(project.projectName);
  
  // Readiness is a mock calculation for now: (leads / units) * 100, capped at 100
  const ratio = Math.min(100, (leadsCount.count / project.totalUnits) * 100);
  
  res.json({
    projectId: req.params.projectId,
    projectName: project.projectName,
    leadsCount: leadsCount.count,
    totalUnits: project.totalUnits,
    readinessRatio: ratio,
    marketDemandScore: 85 // Mocked
  });
});

export default router;
