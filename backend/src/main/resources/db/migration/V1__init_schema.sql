-- 1. Users Table
CREATE TABLE users (
                       user_id BIGSERIAL PRIMARY KEY,
                       full_name VARCHAR(120) NOT NULL,
                       email VARCHAR(150) UNIQUE NOT NULL,
                       phone VARCHAR(20),
                       password_hash VARCHAR(255) NOT NULL,
                       role VARCHAR(20) NOT NULL DEFAULT 'STUDENT',
                       is_active BOOLEAN DEFAULT TRUE,
                       created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Items Table
CREATE TABLE items (
                       item_id BIGSERIAL PRIMARY KEY,
                       user_id BIGINT REFERENCES users(user_id) ON DELETE CASCADE,
                       type VARCHAR(10) NOT NULL CHECK (type IN ('LOST', 'FOUND')),
                       name VARCHAR(150) NOT NULL,
                       category VARCHAR(50) NOT NULL,
                       description TEXT,
                       brand VARCHAR(80),
                       color VARCHAR(50),
                       item_date DATE NOT NULL,
                       location VARCHAR(150) NOT NULL,
                       image_url VARCHAR(255),
                       status VARCHAR(20) DEFAULT 'ACTIVE',
                       created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Claims Table
CREATE TABLE claims (
                        claim_id BIGSERIAL PRIMARY KEY,
                        item_id BIGINT REFERENCES items(item_id) ON DELETE CASCADE,
                        claimant_id BIGINT REFERENCES users(user_id),
                        explanation TEXT NOT NULL,
                        identifying_details TEXT,
                        status VARCHAR(20) DEFAULT 'PENDING',
                        reviewed_by BIGINT REFERENCES users(user_id),
                        created_at TIMESTAMP DEFAULT NOW()
);