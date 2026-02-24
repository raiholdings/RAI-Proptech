# Database Schema (PostgreSQL)

## Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(50) NOT NULL, -- 'BUYER', 'SALE', 'AGENCY', 'DEVELOPER', 'FINANCE'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## Buyer Profiles
```sql
CREATE TABLE buyer_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    monthly_income DECIMAL(15, 2),
    planned_purchase_time VARCHAR(50),
    interested_city VARCHAR(100)
);
```

## Sale Profiles
```sql
CREATE TABLE sale_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    company_name VARCHAR(255),
    experience_years INTEGER,
    license_number VARCHAR(100)
);
```

## Agency Profiles
```sql
CREATE TABLE agency_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    company_name VARCHAR(255),
    business_license VARCHAR(100),
    sale_count INTEGER
);
```

## Developer Profiles
```sql
CREATE TABLE developer_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    company_name VARCHAR(255),
    project_list TEXT, -- JSON or comma-separated
    operating_regions TEXT
);
```

## Finance Profiles
```sql
CREATE TABLE finance_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    bank_name VARCHAR(255),
    loan_products TEXT
);
```
