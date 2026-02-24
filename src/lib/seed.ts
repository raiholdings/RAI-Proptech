import db from './db';

export function seedDb() {
  // Seed Users
  const insertUser = db.prepare('INSERT OR IGNORE INTO users (id, email, password, fullName, role) VALUES (?, ?, ?, ?, ?)');
  insertUser.run('dev-1', 'dev@rai.vn', 'password123', 'Chủ Đầu Tư Alpha', 'DEVELOPER');
  insertUser.run('buyer-1', 'buyer@rai.vn', 'password123', 'Nguyễn Người Mua', 'BUYER');
  insertUser.run('sale-1', 'sale@rai.vn', 'password123', 'Trần Chuyên Viên', 'SALE');
  insertUser.run('agency-1', 'cenland@rai.vn', 'password123', 'CenLand', 'AGENCY');
  insertUser.run('finance-1', 'finance@rai.vn', 'password123', 'Đối Tác Tài Chính', 'FINANCE');

  const userCount = db.prepare('SELECT count(*) as count FROM users').get() as any;
  // If we already have projects, we assume it's fully seeded
  const projectCount = db.prepare('SELECT count(*) as count FROM projects').get() as any;
  if (projectCount.count > 0) return;

  // Seed Market Data
  db.prepare('INSERT INTO market_regions (city, district, averagePrice, absorptionRate, demandScore) VALUES (?, ?, ?, ?, ?)').run(
    'Hồ Chí Minh', 'Quận 9', 45000000, 0.75, 85
  );
  db.prepare('INSERT INTO market_regions (city, district, averagePrice, absorptionRate, demandScore) VALUES (?, ?, ?, ?, ?)').run(
    'Hồ Chí Minh', 'Quận 2', 85000000, 0.60, 92
  );

  db.prepare('INSERT INTO market_trends (propertyType, buyerAgeGroup, avgBudget, searchVolume, trendDirection) VALUES (?, ?, ?, ?, ?)').run(
    'Căn hộ chung cư', '25-35', 3000000000, 15000, 'UP'
  );

  // Seed Projects
  db.prepare('INSERT INTO projects (id, developerId, projectName, location, propertyType, totalUnits, status) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    'proj-1', 'dev-1', 'Vinhomes Grand Park', 'Quận 9, HCM', 'Apartment', 1000, 'ACTIVE'
  );

  db.prepare('INSERT INTO project_opening_requirements (projectId, legalDocumentsUploaded, bankGuarantee, pricingTableUploaded, salesPolicyUploaded, paymentScheduleUploaded, unitInventoryUploaded) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    'proj-1', 1, 1, 1, 1, 1, 1
  );

  // Seed Bookings
  db.prepare('INSERT INTO bookings (id, projectId, unitId, buyerId, agentId, bookingStatus, bookingAmount) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    'book-1', 'proj-1', 'A1-101', 'buyer-1', 'sale-1', 'CONFIRMED', 50000000
  );

  // Seed Leads
  db.prepare(`
    INSERT INTO leads (id, saleId, fullName, email, phone, status, interestProject)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('lead-1', 'sale-1', 'Nguyễn Văn Khách', 'khach@example.com', '0901234567', 'NEW', 'Vinhomes Grand Park');
  db.prepare(`
    INSERT INTO leads (id, saleId, fullName, email, phone, status, interestProject)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('lead-2', 'sale-1', 'Lê Thị Hồng', 'hong@example.com', '0912345678', 'CONTACTED', 'Vinhomes Grand Park');
  db.prepare(`
    INSERT INTO leads (id, saleId, fullName, email, phone, status, interestProject)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('lead-3', 'sale-1', 'Phạm Minh Tuấn', 'tuan@example.com', '0987654321', 'COMPLETED', 'Vinhomes Grand Park');

  // Seed Project Registrations for sale-1
  db.prepare("INSERT OR IGNORE INTO project_registrations (id, projectId, registrantId, registrantType, status) VALUES ('reg-s1', 'proj-1', 'sale-1', 'SALE', 'APPROVED')").run();

  // Seed CRM Interactions
  db.prepare(`
    INSERT INTO crm_interactions (id, leadId, type, content)
    VALUES (?, ?, ?, ?)
  `).run('it-1', 'lead-1', 'CALL', 'Khách hàng quan tâm đến tiến độ xây dựng, đã hẹn đi xem nhà mẫu vào cuối tuần.');

  // Seed Agencies & Brokers
  db.prepare("INSERT OR IGNORE INTO agency_profiles (id, name, rating, totalDeals, activeAgents, specialization) VALUES ('agency-1', 'CenLand', 4.8, 1200, 450, 'Căn hộ cao cấp, Nghỉ dưỡng')").run();

  db.prepare("INSERT OR IGNORE INTO users (id, email, password, fullName, role) VALUES ('sale-2', 'hoang@rai.vn', 'password123', 'Hoàng Môi Giới', 'SALE')").run();
  db.prepare("INSERT OR IGNORE INTO broker_profiles (id, fullName, agencyId, rating, totalDeals, experienceYears, specialization) VALUES ('sale-2', 'Hoàng Môi Giới', 'agency-1', 4.5, 45, 5, 'Quận 9, Quận 2')").run();

  // Seed Project Registrations
  db.prepare("INSERT OR IGNORE INTO project_registrations (id, projectId, registrantId, registrantType, status) VALUES ('reg-1', 'proj-1', 'agency-1', 'AGENCY', 'APPROVED')").run();
  db.prepare("INSERT OR IGNORE INTO project_registrations (id, projectId, registrantId, registrantType, status) VALUES ('reg-2', 'proj-1', 'sale-2', 'SALE', 'PENDING')").run();

  // Seed Buyer Preferences
  db.prepare(`
    INSERT OR IGNORE INTO user_preferences (userId, preferredLocation, budgetMin, budgetMax, propertyType)
    VALUES (?, ?, ?, ?, ?)
  `).run('buyer-1', 'Hồ Chí Minh', 2000000000, 5000000000, 'Apartment');

  // Seed Buyer Loans
  db.prepare(`
    INSERT OR IGNORE INTO loan_applications (id, buyerId, bankId, amount, status)
    VALUES (?, ?, ?, ?, ?)
  `).run('loan-b1', 'buyer-1', 'Vietcombank', 2500000000, 'APPROVED');

  // Seed Buyer Legal Vault (Docs for proj-1)
  db.prepare(`
    INSERT OR IGNORE INTO legal_documents (id, projectId, documentName, documentType, fileUrl)
    VALUES (?, ?, ?, ?, ?)
  `).run('doc-b1', 'proj-1', 'Giấy phép xây dựng', 'CONSTRUCTION_PERMIT', '#');
  db.prepare(`
    INSERT OR IGNORE INTO legal_documents (id, projectId, documentName, documentType, fileUrl)
    VALUES (?, ?, ?, ?, ?)
  `).run('doc-b2', 'proj-1', 'Quyết định 1/500', 'PLANNING_1_500', '#');

  console.log('Database seeded');
}
