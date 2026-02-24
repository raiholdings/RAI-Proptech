import { Router } from 'express';
import db from '../lib/db';
import { AuthRequest, authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// 1. Get/Update Preferences
router.get('/preferences', (req: AuthRequest, res) => {
  const prefs = db.prepare('SELECT * FROM user_preferences WHERE userId = ?').get(req.user?.id);
  res.json(prefs || {});
});

router.post('/preferences', (req: AuthRequest, res) => {
  const { preferredLocation, budgetMin, budgetMax, propertyType } = req.body;
  const userId = req.user?.id;
  
  const exists = db.prepare('SELECT 1 FROM user_preferences WHERE userId = ?').get(userId);
  
  if (exists) {
    db.prepare(`
      UPDATE user_preferences 
      SET preferredLocation = ?, budgetMin = ?, budgetMax = ?, propertyType = ?
      WHERE userId = ?
    `).run(preferredLocation, budgetMin, budgetMax, propertyType, userId);
  } else {
    db.prepare(`
      INSERT INTO user_preferences (userId, preferredLocation, budgetMin, budgetMax, propertyType)
      VALUES (?, ?, ?, ?, ?)
    `).run(userId, preferredLocation, budgetMin, budgetMax, propertyType);
  }
  
  res.json({ message: 'Preferences updated' });
});

// 2. AI Recommendations
router.get('/recommendations', (req: AuthRequest, res) => {
  const prefs: any = db.prepare('SELECT * FROM user_preferences WHERE userId = ?').get(req.user?.id);
  
  let query = "SELECT * FROM projects WHERE status = 'ACTIVE'";
  const params: any[] = [];

  if (prefs) {
    // Simple matching logic for demo
    if (prefs.propertyType) {
      query += " AND propertyType = ?";
      params.push(prefs.propertyType);
    }
    // In a real app, we'd do location matching and budget filtering
  }

  const projects = db.prepare(query).all(...params);
  res.json(projects);
});

// 3. Loans
router.get('/loans', (req: AuthRequest, res) => {
  const loans = db.prepare('SELECT * FROM loan_applications WHERE buyerId = ?').all(req.user?.id);
  res.json(loans);
});

router.post('/loans', (req: AuthRequest, res) => {
  const { bankId, amount } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO loan_applications (id, buyerId, bankId, amount, status)
    VALUES (?, ?, ?, ?, 'PENDING')
  `).run(id, req.user?.id, bankId, amount);
  
  res.json({ id, message: 'Loan application submitted' });
});

// 4. My Bookings & Payments
router.get('/bookings', (req: AuthRequest, res) => {
  const bookings = db.prepare(`
    SELECT b.*, p.projectName, p.location
    FROM bookings b
    JOIN projects p ON b.projectId = p.id
    WHERE b.buyerId = ?
  `).all(req.user?.id);
  res.json(bookings);
});

router.post('/bookings', (req: AuthRequest, res) => {
  const { projectId, unitId, bookingAmount } = req.body;
  const id = Math.random().toString(36).substr(2, 9);
  
  db.prepare(`
    INSERT INTO bookings (id, projectId, unitId, buyerId, bookingStatus, bookingAmount)
    VALUES (?, ?, ?, ?, 'PENDING', ?)
  `).run(id, projectId, unitId, req.user?.id, bookingAmount);
  
  res.json({ id, message: 'Booking successful' });
});

// 5. Financial Analysis
router.get('/analysis/:projectId', (req: AuthRequest, res) => {
  const project: any = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.projectId);
  if (!project) return res.status(404).json({ error: 'Project not found' });

  // Mock financial analysis logic
  const avgPrice = 4000000000; // 4 Billion
  const downPayment = avgPrice * 0.3;
  const loanAmount = avgPrice * 0.7;
  const monthlyPayment = (loanAmount * 0.08) / 12 + (loanAmount / (25 * 12)); // Simple interest + principal

  res.json({
    projectId: project.id,
    projectName: project.projectName,
    estimatedPrice: avgPrice,
    downPayment,
    loanAmount,
    monthlyPayment,
    readinessScore: 85,
    advice: "Dựa trên thu nhập của bạn, dự án này rất phù hợp. Bạn nên chuẩn bị khoảng 1.2 Tỷ tiền mặt."
  });
});

// 6. Legal Documents (for projects they have booked or are interested in)
router.get('/legal-vault', (req: AuthRequest, res) => {
  // For simplicity, show legal docs for projects they have bookings in
  const docs = db.prepare(`
    SELECT ld.*, p.projectName
    FROM legal_documents ld
    JOIN projects p ON ld.projectId = p.id
    JOIN bookings b ON b.projectId = p.id
    WHERE b.buyerId = ?
  `).all(req.user?.id);
  res.json(docs);
});

export default router;
