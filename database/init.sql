-- Create tables for household ledger

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    type VARCHAR(10) NOT NULL,
    icon VARCHAR(50),
    color VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id SERIAL PRIMARY KEY,
    amount DECIMAL(12, 0) NOT NULL,
    description VARCHAR(255),
    date DATE NOT NULL,
    category_id INTEGER REFERENCES categories(id),
    user_id INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Incomes table
CREATE TABLE IF NOT EXISTS incomes (
    id SERIAL PRIMARY KEY,
    amount DECIMAL(12, 0) NOT NULL,
    description VARCHAR(255),
    date DATE NOT NULL,
    category_id INTEGER REFERENCES categories(id),
    user_id INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create test user (username: test, password: 1234)
INSERT INTO users (id, username, password, name, email, created_at, updated_at) VALUES
(1, 'test', '1234', '테스트 사용자', 'test@example.com', NOW(), NOW())
ON CONFLICT DO NOTHING;

-- Expense categories
INSERT INTO categories (name, type, icon, color, created_at, updated_at) VALUES
('교통비', 'expense', 'Car', '#3B82F6', NOW(), NOW()),
('식비', 'expense', 'UtensilsCrossed', '#EF4444', NOW(), NOW()),
('의료비', 'expense', 'HeartPulse', '#EC4899', NOW(), NOW()),
('주거비', 'expense', 'Home', '#8B5CF6', NOW(), NOW()),
('통신비', 'expense', 'Smartphone', '#06B6D4', NOW(), NOW()),
('문화/여가', 'expense', 'Ticket', '#F59E0B', NOW(), NOW()),
('쇼핑', 'expense', 'ShoppingBag', '#10B981', NOW(), NOW()),
('기타', 'expense', 'MoreHorizontal', '#6B7280', NOW(), NOW())
ON CONFLICT DO NOTHING;

-- Income categories
INSERT INTO categories (name, type, icon, color, created_at, updated_at) VALUES
('급여', 'income', 'Banknote', '#22C55E', NOW(), NOW()),
('부수입', 'income', 'TrendingUp', '#14B8A6', NOW(), NOW()),
('용돈', 'income', 'Gift', '#A855F7', NOW(), NOW()),
('기타', 'income', 'MoreHorizontal', '#6B7280', NOW(), NOW())
ON CONFLICT DO NOTHING;
