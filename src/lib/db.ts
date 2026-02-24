import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('rai.db');

export function initDb() {
  // Users & Roles
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      fullName TEXT NOT NULL,
      role TEXT NOT NULL,
      parentId TEXT, -- For sub-accounts (e.g., Developer's staff)
      department TEXT, -- Sales, Legal, Finance, Marketing
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(parentId) REFERENCES users(id)
    )
  `);

  // 10. Legal Documents
  db.exec(`
    CREATE TABLE IF NOT EXISTS legal_documents (
      id TEXT PRIMARY KEY,
      projectId TEXT NOT NULL,
      documentName TEXT NOT NULL,
      documentType TEXT NOT NULL, -- LAND, CONSTRUCTION, SALES, OTHER
      status TEXT DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
      fileUrl TEXT,
      uploadedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(projectId) REFERENCES projects(id)
    )
  `);

  // 11. CRM Interactions
  db.exec(`
    CREATE TABLE IF NOT EXISTS crm_interactions (
      id TEXT PRIMARY KEY,
      leadId TEXT NOT NULL,
      type TEXT NOT NULL, -- CALL, EMAIL, MEETING, NOTE
      content TEXT,
      interactedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(leadId) REFERENCES leads(id)
    )
  `);

  // 12. Distribution & Profiles
  db.exec(`
    CREATE TABLE IF NOT EXISTS agency_profiles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      rating REAL DEFAULT 0,
      totalDeals INTEGER DEFAULT 0,
      activeAgents INTEGER DEFAULT 0,
      specialization TEXT,
      bio TEXT,
      FOREIGN KEY(id) REFERENCES users(id)
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS broker_profiles (
      id TEXT PRIMARY KEY,
      fullName TEXT NOT NULL,
      agencyId TEXT,
      rating REAL DEFAULT 0,
      totalDeals INTEGER DEFAULT 0,
      experienceYears INTEGER DEFAULT 0,
      specialization TEXT,
      bio TEXT,
      FOREIGN KEY(id) REFERENCES users(id),
      FOREIGN KEY(agencyId) REFERENCES users(id)
    )
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS project_registrations (
      id TEXT PRIMARY KEY,
      projectId TEXT NOT NULL,
      registrantId TEXT NOT NULL, -- Agency or Broker ID
      registrantType TEXT NOT NULL, -- AGENCY, SALE
      status TEXT DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
      registeredAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(projectId) REFERENCES projects(id),
      FOREIGN KEY(registrantId) REFERENCES users(id)
    )
  `);

  // Market Research
  db.exec(`
    CREATE TABLE IF NOT EXISTS market_regions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city TEXT NOT NULL,
      district TEXT NOT NULL,
      averagePrice REAL,
      absorptionRate REAL,
      demandScore INTEGER,
      lastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS market_trends (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      propertyType TEXT,
      buyerAgeGroup TEXT,
      avgBudget REAL,
      searchVolume INTEGER,
      trendDirection TEXT
    );
  `);

  // Projects
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      developerId TEXT NOT NULL,
      projectName TEXT NOT NULL,
      location TEXT NOT NULL,
      propertyType TEXT,
      totalUnits INTEGER,
      expectedLaunchDate TEXT,
      legalStatus TEXT,
      constructionStatus TEXT,
      status TEXT DEFAULT 'DRAFT', -- DRAFT, READY_FOR_SALE, ACTIVE
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(developerId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS project_opening_requirements (
      projectId TEXT PRIMARY KEY,
      legalDocumentsUploaded BOOLEAN DEFAULT 0,
      bankGuarantee BOOLEAN DEFAULT 0,
      pricingTableUploaded BOOLEAN DEFAULT 0,
      salesPolicyUploaded BOOLEAN DEFAULT 0,
      paymentScheduleUploaded BOOLEAN DEFAULT 0,
      unitInventoryUploaded BOOLEAN DEFAULT 0,
      FOREIGN KEY(projectId) REFERENCES projects(id)
    );
  `);

  // Distribution
  db.exec(`
    CREATE TABLE IF NOT EXISTS project_brokerages (
      brokerageId TEXT NOT NULL,
      projectId TEXT NOT NULL,
      approvalStatus TEXT DEFAULT 'PENDING',
      registeredAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY(brokerageId, projectId)
    );

    CREATE TABLE IF NOT EXISTS project_agents (
      agentId TEXT NOT NULL,
      projectId TEXT NOT NULL,
      brokerageId TEXT NOT NULL,
      PRIMARY KEY(agentId, projectId)
    );
  `);

  // Sales & Bookings
  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      saleId TEXT,
      fullName TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      status TEXT DEFAULT 'NEW', -- NEW, CONTACTED, COMPLETED
      interestProject TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(saleId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
      userId TEXT PRIMARY KEY,
      preferredLocation TEXT,
      budgetMin REAL,
      budgetMax REAL,
      propertyType TEXT,
      FOREIGN KEY(userId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS loan_applications (
      id TEXT PRIMARY KEY,
      buyerId TEXT NOT NULL,
      bankId TEXT NOT NULL,
      amount REAL NOT NULL,
      status TEXT DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(buyerId) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      projectId TEXT NOT NULL,
      unitId TEXT,
      buyerId TEXT,
      agentId TEXT,
      bookingStatus TEXT DEFAULT 'PENDING',
      bookingAmount REAL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS deposits (
      id TEXT PRIMARY KEY,
      bookingId TEXT NOT NULL,
      depositAmount REAL,
      paymentStatus TEXT DEFAULT 'PENDING',
      paymentDate DATETIME,
      FOREIGN KEY(bookingId) REFERENCES bookings(id)
    );
  `);

  console.log('Database initialized');
}

export default db;
