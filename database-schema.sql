-- Washington Mine ERP Database Schema
-- Comprehensive schema for enterprise resource management system

-- ============================================================================
-- CORE SYSTEM TABLES
-- ============================================================================

-- Users and Authentication
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    employee_id VARCHAR(20) UNIQUE,
    phone VARCHAR(20),
    role VARCHAR(50) NOT NULL,
    department VARCHAR(100) NOT NULL,
    permissions TEXT[], -- Array of permission strings
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Departments and Organizational Structure
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    description TEXT,
    manager_id UUID REFERENCES users(id),
    parent_department_id UUID REFERENCES departments(id),
    budget DECIMAL(15,2),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- PRODUCTION MANAGEMENT
-- ============================================================================

-- Production Areas (Mining Shafts, Processing Areas)
CREATE TABLE production_areas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    area_type VARCHAR(50) NOT NULL, -- 'shaft', 'processing', 'storage', etc.
    location VARCHAR(255),
    capacity DECIMAL(10,2),
    status VARCHAR(20) DEFAULT 'active', -- 'active', 'maintenance', 'inactive'
    supervisor_id UUID REFERENCES users(id),
    safety_rating VARCHAR(10),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Production Shifts
CREATE TABLE production_shifts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) NOT NULL, -- 'Morning', 'Afternoon', 'Night'
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    shift_date DATE NOT NULL,
    production_area_id UUID REFERENCES production_areas(id),
    supervisor_id UUID REFERENCES users(id),
    crew_size INTEGER,
    target_production DECIMAL(10,2),
    actual_production DECIMAL(10,2),
    efficiency_percentage DECIMAL(5,2),
    status VARCHAR(20) DEFAULT 'scheduled', -- 'scheduled', 'active', 'completed', 'cancelled'
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Production Targets
CREATE TABLE production_targets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    production_area_id UUID REFERENCES production_areas(id),
    target_date DATE NOT NULL,
    target_type VARCHAR(50) NOT NULL, -- 'daily', 'weekly', 'monthly'
    target_quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) NOT NULL, -- 'tons', 'cubic_meters', etc.
    actual_quantity DECIMAL(10,2),
    variance_percentage DECIMAL(5,2),
    status VARCHAR(20) DEFAULT 'active',
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Work Instructions and Tasks
CREATE TABLE work_instructions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    instruction_type VARCHAR(50) NOT NULL, -- 'maintenance', 'production', 'safety', 'quality'
    priority VARCHAR(20) DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
    assigned_to UUID REFERENCES users(id),
    production_area_id UUID REFERENCES production_areas(id),
    shift_id UUID REFERENCES production_shifts(id),
    due_date TIMESTAMP WITH TIME ZONE,
    estimated_duration INTEGER, -- in minutes
    actual_duration INTEGER,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'cancelled'
    completion_notes TEXT,
    created_by UUID REFERENCES users(id),
    completed_by UUID REFERENCES users(id),
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- ASSET AND EQUIPMENT MANAGEMENT
-- ============================================================================

-- Equipment and Assets
CREATE TABLE equipment (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    equipment_code VARCHAR(50) UNIQUE NOT NULL,
    equipment_type VARCHAR(100) NOT NULL, -- 'excavator', 'truck', 'drill', 'conveyor', etc.
    manufacturer VARCHAR(100),
    model VARCHAR(100),
    serial_number VARCHAR(100),
    purchase_date DATE,
    purchase_cost DECIMAL(15,2),
    current_value DECIMAL(15,2),
    production_area_id UUID REFERENCES production_areas(id),
    status VARCHAR(20) DEFAULT 'operational', -- 'operational', 'maintenance', 'repair', 'retired'
    condition_rating INTEGER CHECK (condition_rating >= 1 AND condition_rating <= 10),
    last_maintenance_date DATE,
    next_maintenance_date DATE,
    operating_hours DECIMAL(10,2),
    fuel_consumption DECIMAL(8,2),
    efficiency_rating DECIMAL(5,2),
    operator_id UUID REFERENCES users(id),
    location VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Maintenance Schedules
CREATE TABLE maintenance_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    equipment_id UUID REFERENCES equipment(id),
    maintenance_type VARCHAR(50) NOT NULL, -- 'preventive', 'corrective', 'emergency'
    title VARCHAR(255) NOT NULL,
    description TEXT,
    scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
    estimated_duration INTEGER, -- in minutes
    assigned_technician_id UUID REFERENCES users(id),
    priority VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(20) DEFAULT 'scheduled', -- 'scheduled', 'in_progress', 'completed', 'cancelled'
    actual_start_time TIMESTAMP WITH TIME ZONE,
    actual_end_time TIMESTAMP WITH TIME ZONE,
    completion_notes TEXT,
    cost DECIMAL(10,2),
    parts_used TEXT,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- INVENTORY MANAGEMENT
-- ============================================================================

-- Inventory Categories
CREATE TABLE inventory_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    description TEXT,
    parent_category_id UUID REFERENCES inventory_categories(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Inventory Items
CREATE TABLE inventory_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    item_code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    category_id UUID REFERENCES inventory_categories(id),
    unit_of_measure VARCHAR(20) NOT NULL, -- 'kg', 'liters', 'pieces', etc.
    unit_cost DECIMAL(10,2),
    current_stock DECIMAL(10,2) DEFAULT 0,
    minimum_stock DECIMAL(10,2) DEFAULT 0,
    maximum_stock DECIMAL(10,2),
    reorder_point DECIMAL(10,2),
    reorder_quantity DECIMAL(10,2),
    storage_location VARCHAR(100),
    supplier_id UUID, -- Will reference suppliers table
    is_critical BOOLEAN DEFAULT false,
    is_hazardous BOOLEAN DEFAULT false,
    expiry_tracking BOOLEAN DEFAULT false,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Inventory Transactions
CREATE TABLE inventory_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id UUID REFERENCES inventory_items(id),
    transaction_type VARCHAR(20) NOT NULL, -- 'in', 'out', 'adjustment', 'transfer'
    quantity DECIMAL(10,2) NOT NULL,
    unit_cost DECIMAL(10,2),
    total_cost DECIMAL(12,2),
    reference_number VARCHAR(100), -- PO number, work order, etc.
    from_location VARCHAR(100),
    to_location VARCHAR(100),
    reason VARCHAR(255),
    performed_by UUID REFERENCES users(id),
    approved_by UUID REFERENCES users(id),
    transaction_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- SUPPLY CHAIN MANAGEMENT
-- ============================================================================

-- Suppliers
CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    supplier_code VARCHAR(50) UNIQUE NOT NULL,
    contact_person VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    tax_id VARCHAR(50),
    payment_terms VARCHAR(100),
    credit_limit DECIMAL(15,2),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    is_approved BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key to inventory_items
ALTER TABLE inventory_items ADD CONSTRAINT fk_inventory_supplier 
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id);

-- Purchase Orders
CREATE TABLE purchase_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    po_number VARCHAR(50) UNIQUE NOT NULL,
    supplier_id UUID REFERENCES suppliers(id),
    order_date DATE NOT NULL,
    expected_delivery_date DATE,
    actual_delivery_date DATE,
    status VARCHAR(20) DEFAULT 'draft', -- 'draft', 'sent', 'confirmed', 'partial', 'delivered', 'cancelled'
    subtotal DECIMAL(15,2),
    tax_amount DECIMAL(15,2),
    total_amount DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'USD',
    payment_terms VARCHAR(100),
    delivery_address TEXT,
    special_instructions TEXT,
    created_by UUID REFERENCES users(id),
    approved_by UUID REFERENCES users(id),
    approved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Purchase Order Items
CREATE TABLE purchase_order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    purchase_order_id UUID REFERENCES purchase_orders(id),
    inventory_item_id UUID REFERENCES inventory_items(id),
    quantity DECIMAL(10,2) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(12,2) NOT NULL,
    received_quantity DECIMAL(10,2) DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Deliveries
CREATE TABLE deliveries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    delivery_number VARCHAR(50) UNIQUE NOT NULL,
    purchase_order_id UUID REFERENCES purchase_orders(id),
    supplier_id UUID REFERENCES suppliers(id),
    scheduled_date TIMESTAMP WITH TIME ZONE,
    actual_arrival_date TIMESTAMP WITH TIME ZONE,
    driver_name VARCHAR(100),
    vehicle_number VARCHAR(50),
    delivery_status VARCHAR(20) DEFAULT 'scheduled', -- 'scheduled', 'in_transit', 'arrived', 'unloaded', 'completed'
    received_by UUID REFERENCES users(id),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- SAFETY AND COMPLIANCE
-- ============================================================================

-- Safety Incidents
CREATE TABLE safety_incidents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    incident_number VARCHAR(50) UNIQUE NOT NULL,
    incident_type VARCHAR(50) NOT NULL, -- 'injury', 'near_miss', 'property_damage', 'environmental'
    severity VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high', 'critical'
    incident_date TIMESTAMP WITH TIME ZONE NOT NULL,
    location VARCHAR(255),
    production_area_id UUID REFERENCES production_areas(id),
    equipment_id UUID REFERENCES equipment(id),
    reported_by UUID REFERENCES users(id),
    persons_involved TEXT,
    description TEXT NOT NULL,
    immediate_actions TEXT,
    root_cause TEXT,
    corrective_actions TEXT,
    status VARCHAR(20) DEFAULT 'reported', -- 'reported', 'investigating', 'resolved', 'closed'
    investigation_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Risk Assessments
CREATE TABLE risk_assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_title VARCHAR(255) NOT NULL,
    assessment_type VARCHAR(50) NOT NULL, -- 'job_safety', 'environmental', 'operational'
    production_area_id UUID REFERENCES production_areas(id),
    equipment_id UUID REFERENCES equipment(id),
    assessed_by UUID REFERENCES users(id),
    assessment_date DATE NOT NULL,
    risk_level VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high', 'critical'
    likelihood INTEGER CHECK (likelihood >= 1 AND likelihood <= 5),
    consequence INTEGER CHECK (consequence >= 1 AND consequence <= 5),
    risk_score INTEGER, -- likelihood * consequence
    mitigation_measures TEXT,
    review_date DATE,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- WORKFLOW AND DOCUMENT MANAGEMENT
-- ============================================================================

-- Workflows
CREATE TABLE workflows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    workflow_type VARCHAR(50) NOT NULL, -- 'approval', 'process', 'maintenance', etc.
    status VARCHAR(20) DEFAULT 'active',
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Workflow Instances
CREATE TABLE workflow_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workflow_id UUID REFERENCES workflows(id),
    reference_id UUID, -- ID of the related record (PO, work order, etc.)
    reference_type VARCHAR(50), -- 'purchase_order', 'work_instruction', etc.
    current_step INTEGER DEFAULT 1,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'in_progress', 'completed', 'cancelled'
    initiated_by UUID REFERENCES users(id),
    initiated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- FINANCIAL TRACKING
-- ============================================================================

-- Cost Centers
CREATE TABLE cost_centers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    description TEXT,
    department_id UUID REFERENCES departments(id),
    budget DECIMAL(15,2),
    actual_spend DECIMAL(15,2) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Expenses
CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expense_number VARCHAR(50) UNIQUE NOT NULL,
    cost_center_id UUID REFERENCES cost_centers(id),
    category VARCHAR(100) NOT NULL,
    description TEXT,
    amount DECIMAL(12,2) NOT NULL,
    expense_date DATE NOT NULL,
    vendor VARCHAR(255),
    reference_number VARCHAR(100),
    approved_by UUID REFERENCES users(id),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- User indexes
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_employee_id ON users(employee_id);
CREATE INDEX idx_users_department ON users(department);

-- Production indexes
CREATE INDEX idx_production_shifts_date ON production_shifts(shift_date);
CREATE INDEX idx_production_shifts_area ON production_shifts(production_area_id);
CREATE INDEX idx_work_instructions_assigned ON work_instructions(assigned_to);
CREATE INDEX idx_work_instructions_status ON work_instructions(status);

-- Equipment indexes
CREATE INDEX idx_equipment_area ON equipment(production_area_id);
CREATE INDEX idx_equipment_status ON equipment(status);
CREATE INDEX idx_maintenance_schedules_equipment ON maintenance_schedules(equipment_id);
CREATE INDEX idx_maintenance_schedules_date ON maintenance_schedules(scheduled_date);

-- Inventory indexes
CREATE INDEX idx_inventory_items_category ON inventory_items(category_id);
CREATE INDEX idx_inventory_items_code ON inventory_items(item_code);
CREATE INDEX idx_inventory_transactions_item ON inventory_transactions(item_id);
CREATE INDEX idx_inventory_transactions_date ON inventory_transactions(transaction_date);

-- Supply chain indexes
CREATE INDEX idx_purchase_orders_supplier ON purchase_orders(supplier_id);
CREATE INDEX idx_purchase_orders_status ON purchase_orders(status);
CREATE INDEX idx_purchase_orders_date ON purchase_orders(order_date);
CREATE INDEX idx_deliveries_po ON deliveries(purchase_order_id);

-- Safety indexes
CREATE INDEX idx_safety_incidents_date ON safety_incidents(incident_date);
CREATE INDEX idx_safety_incidents_area ON safety_incidents(production_area_id);
CREATE INDEX idx_risk_assessments_area ON risk_assessments(production_area_id);

-- ============================================================================
-- TRIGGERS FOR AUTOMATIC UPDATES
-- ============================================================================

-- Update timestamps trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply update triggers to relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_production_areas_updated_at BEFORE UPDATE ON production_areas FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_production_shifts_updated_at BEFORE UPDATE ON production_shifts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_equipment_updated_at BEFORE UPDATE ON equipment FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_inventory_items_updated_at BEFORE UPDATE ON inventory_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_purchase_orders_updated_at BEFORE UPDATE ON purchase_orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- VIEWS FOR COMMON QUERIES
-- ============================================================================

-- Production efficiency view
CREATE VIEW production_efficiency_view AS
SELECT 
    pa.name as area_name,
    ps.shift_date,
    ps.name as shift_name,
    ps.target_production,
    ps.actual_production,
    ps.efficiency_percentage,
    u.first_name || ' ' || u.last_name as supervisor_name
FROM production_shifts ps
JOIN production_areas pa ON ps.production_area_id = pa.id
LEFT JOIN users u ON ps.supervisor_id = u.id
WHERE ps.status = 'completed';

-- Low stock items view
CREATE VIEW low_stock_items_view AS
SELECT 
    ii.name,
    ii.item_code,
    ii.current_stock,
    ii.minimum_stock,
    ii.reorder_point,
    ic.name as category_name,
    s.name as supplier_name
FROM inventory_items ii
JOIN inventory_categories ic ON ii.category_id = ic.id
LEFT JOIN suppliers s ON ii.supplier_id = s.id
WHERE ii.current_stock <= ii.reorder_point
AND ii.status = 'active';

-- Equipment maintenance due view
CREATE VIEW equipment_maintenance_due_view AS
SELECT 
    e.name,
    e.equipment_code,
    e.next_maintenance_date,
    e.status,
    pa.name as location,
    CASE 
        WHEN e.next_maintenance_date < CURRENT_DATE THEN 'Overdue'
        WHEN e.next_maintenance_date <= CURRENT_DATE + INTERVAL '7 days' THEN 'Due Soon'
        ELSE 'Scheduled'
    END as maintenance_status
FROM equipment e
LEFT JOIN production_areas pa ON e.production_area_id = pa.id
WHERE e.status IN ('operational', 'maintenance')
AND e.next_maintenance_date IS NOT NULL;
