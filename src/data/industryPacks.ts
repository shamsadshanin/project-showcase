import { IndustryPack, AppDefinition } from '../types/os';

export const CORE_APPS: AppDefinition[] = [
  {
    id: 'app-marketplace',
    name: 'Marketplace',
    icon: 'ShoppingBag',
    category: 'Core',
    description: 'Browse, install, and configure Industry Packs to transform your OS.',
    componentKey: 'MarketplaceApp',
    defaultWidth: 1080,
    defaultHeight: 720,
  },
  {
    id: 'app-copilot',
    name: 'Synex Intelligence AI',
    icon: 'Sparkles',
    category: 'Core',
    description: 'Global AI Copilot for cross-module analytics, natural language SQL, and report generation.',
    componentKey: 'AICopilotApp',
    defaultWidth: 960,
    defaultHeight: 680,
  },
  {
    id: 'app-automation',
    name: 'Automation Center',
    icon: 'GitFork',
    category: 'Core',
    description: 'Visual low-code workflow engine to build automated triggers and multi-step actions.',
    componentKey: 'AutomationBuilderApp',
    defaultWidth: 1120,
    defaultHeight: 740,
  },
  {
    id: 'app-file-explorer',
    name: 'File Explorer',
    icon: 'FolderKanban',
    category: 'Core',
    description: 'OS file manager with workspace storage, previews, and recycle bin.',
    componentKey: 'FileExplorerApp',
    defaultWidth: 920,
    defaultHeight: 620,
  },
  {
    id: 'app-db-manager',
    name: 'Database Inspector',
    icon: 'Database',
    category: 'Development',
    description: 'Dynamic schema view, table inspector, and live SQL execution engine.',
    componentKey: 'DatabaseManagerApp',
    defaultWidth: 1040,
    defaultHeight: 680,
  },
  {
    id: 'app-terminal',
    name: 'Terminal',
    icon: 'Terminal',
    category: 'Development',
    description: 'Developer console for CLI commands, system diagnostics, and shell scripts.',
    componentKey: 'TerminalApp',
    defaultWidth: 840,
    defaultHeight: 520,
  },
  {
    id: 'app-settings',
    name: 'System Settings',
    icon: 'Settings',
    category: 'Core',
    description: 'Customize themes, wallpapers, RBAC permissions, and organization profiles.',
    componentKey: 'SystemSettingsApp',
    defaultWidth: 900,
    defaultHeight: 640,
  },
  {
    id: 'app-dev-docs',
    name: 'Dev Center',
    icon: 'FileCode',
    category: 'Development',
    description: 'SynexOS SDK documentation: Build your own Industry Packs and Marketplace extensions.',
    componentKey: 'DevCenterApp',
    defaultWidth: 1000,
    defaultHeight: 700,
  },
  {
    id: 'app-activity-monitor',
    name: 'Activity Monitor',
    icon: 'Activity',
    category: 'Utilities',
    description: 'Real-time CPU, RAM, process manager, and system audit log monitor.',
    componentKey: 'ActivityMonitorApp',
    defaultWidth: 880,
    defaultHeight: 580,
  },
  {
    id: 'app-reports',
    name: 'Report Center',
    icon: 'BarChart3',
    category: 'Analytics',
    description: 'Exportable multi-industry PDF/Excel reports, charts, and executive insights.',
    componentKey: 'ReportCenterApp',
    defaultWidth: 980,
    defaultHeight: 660,
  },
];

export const INITIAL_INDUSTRY_PACKS: IndustryPack[] = [
  {
    id: 'pack-healthcare',
    name: 'Healthcare Pack',
    tagline: 'Complete Hospital & Clinical Management ERP',
    icon: 'HeartPulse',
    category: 'Healthcare',
    description: 'A professional-grade Hospital Management System (HMS) with multi-role portals for Admin, Doctors, Patients, Nurses, Accountants, and Diagnostics. Includes EHR, Bed Management, Lab LIMS, and Rural Health Networking.',
    version: '4.0.0',
    author: 'SynexOS Health Labs',
    installed: true,
    installedAt: '2026-07-22',
    features: [
      'Multi-Role Portals (Admin, Doctor, Patient)',
      'Pathology & Radiology LIMS',
      'Rural Health & Polli-Doctor Network',
      'Medical Billing & Insurance Reconciliation',
      'ICU & Ward Bed Management',
      'Electronic Health Records (EHR)'
    ],
    metrics: [
      { label: 'Active Inpatients', value: '142 / 160', change: '+8% occupancy' },
      { label: 'Today OPD Consults', value: '328 Patients', change: '+14% vs yesterday' },
      { label: 'Tele-Clinics', value: '12 Active', change: 'Rural Network' },
    ],
    sampleDataSummary: 'Preloaded with 1,240 Patient EHRs, 32 Doctors across 6 Specializations, and Live ICU Bed Monitor.',
    apps: [
      {
        id: 'app-healthcare-main',
        name: 'Hospital Command',
        icon: 'Stethoscope',
        category: 'Industry',
        description: 'Hospital patient admissions, doctor schedules, OPD queue, and medical billing.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-healthcare',
        defaultWidth: 1100,
        defaultHeight: 720,
      }
    ],
    tables: [
      {
        tableName: 'healthcare_patients',
        description: 'Registered hospital patients, triage history, and blood type.',
        packId: 'pack-healthcare',
        columns: [
          { name: 'patient_id', type: 'string', primaryKey: true },
          { name: 'name', type: 'string' },
          { name: 'age', type: 'number' },
          { name: 'gender', type: 'string' },
          { name: 'blood_type', type: 'badge' },
          { name: 'triage_status', type: 'badge' },
          { name: 'primary_physician', type: 'string' },
          { name: 'room_bed', type: 'string' },
        ],
        rows: [
          { patient_id: 'PAT-8091', name: 'Eleanor Vance', age: 42, gender: 'Female', blood_type: 'O+', triage_status: 'Critical', primary_physician: 'Dr. Sarah Jenkins', room_bed: 'ICU-B04' },
          { patient_id: 'PAT-8092', name: 'Marcus Sterling', age: 58, gender: 'Male', blood_type: 'A-', triage_status: 'Stable', primary_physician: 'Dr. Aris Thorne', room_bed: 'Ward-202' },
          { patient_id: 'PAT-8093', name: 'Amara Okafor', age: 29, gender: 'Female', blood_type: 'B+', triage_status: 'Observation', primary_physician: 'Dr. Sarah Jenkins', room_bed: 'OPD-03' },
          { patient_id: 'PAT-8094', name: 'David Chen', age: 65, gender: 'Male', blood_type: 'AB+', triage_status: 'Discharged', primary_physician: 'Dr. Robert Vance', room_bed: 'Home' },
        ]
      }
    ],
    workflows: [
      {
        id: 'wf-patient-triage',
        name: 'Emergency Triage Alert',
        packId: 'pack-healthcare',
        active: true,
        executionCount: 84,
        nodes: [
          { id: '1', type: 'trigger', title: 'Patient Triage Set Critical', description: 'Triggers when a new patient is tagged as Critical', icon: 'AlertCircle', config: {}, position: { x: 50, y: 100 } },
          { id: '2', type: 'action', title: 'Auto-Assign Emergency Doctor', description: 'Assigns available Duty Physician', icon: 'UserCheck', config: {}, position: { x: 300, y: 100 } },
          { id: '3', type: 'ai', title: 'AI Clinical Summary', description: 'Summarize past EHR and drug allergies', icon: 'Sparkles', config: {}, position: { x: 550, y: 100 } },
          { id: '4', type: 'notification', title: 'Notify ICU Station', description: 'Send push notification to ICU head nurse', icon: 'Bell', config: {}, position: { x: 800, y: 100 } },
        ],
        edges: [
          { id: 'e1-2', source: '1', target: '2' },
          { id: 'e2-3', source: '2', target: '3' },
          { id: 'e3-4', source: '3', target: '4' },
        ]
      }
    ]
  },
  {
    id: 'pack-education',
    name: 'Education Pack',
    tagline: 'School Management & Student Information System',
    icon: 'GraduationCap',
    category: 'Education',
    description: 'Complete K-12 and High School Operating System featuring Attendance tracking, Digital Gradebooks, Parent Portals, Tuition Fee Manager, and Timetable Generators.',
    version: '2.1.0',
    author: 'SynexOS EduSuite',
    installed: true,
    installedAt: '2026-07-22',
    features: ['Student Directory', 'Digital Attendance', 'Automated Gradebooks', 'Fee Invoice Generator', 'Parent SMS Portal'],
    metrics: [
      { label: 'Total Enrolled', value: '1,850 Students', change: '98.4% attendance today' },
      { label: 'Active Classes', value: '48 Sections', change: 'Grade K-12' },
      { label: 'Fee Collection', value: '$428,500', change: '92% quarterly collected' },
    ],
    sampleDataSummary: 'Includes 1,850 Student Profiles, 72 Teacher accounts, 12 Grade levels, and Automated Marksheets.',
    apps: [
      {
        id: 'app-education-main',
        name: 'School Campus Portal',
        icon: 'School',
        category: 'Industry',
        description: 'Student records, attendance, exam schedules, and fee ledgers.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-education',
        defaultWidth: 1080,
        defaultHeight: 700,
      }
    ],
    tables: [
      {
        tableName: 'edu_students',
        description: 'Enrolled students, grade level, attendance rate, and fee status.',
        packId: 'pack-education',
        columns: [
          { name: 'student_id', type: 'string', primaryKey: true },
          { name: 'full_name', type: 'string' },
          { name: 'grade_level', type: 'string' },
          { name: 'gpa', type: 'number' },
          { name: 'attendance_pct', type: 'string' },
          { name: 'tuition_status', type: 'badge' },
          { name: 'parent_contact', type: 'string' },
        ],
        rows: [
          { student_id: 'STU-1021', full_name: 'Liam Hemsworth', grade_level: 'Grade 11-A', gpa: 3.85, attendance_pct: '97.5%', tuition_status: 'Paid', parent_contact: '+1 (555) 019-2831' },
          { student_id: 'STU-1022', full_name: 'Sophia Martinez', grade_level: 'Grade 10-C', gpa: 3.92, attendance_pct: '99.0%', tuition_status: 'Paid', parent_contact: '+1 (555) 018-9922' },
          { student_id: 'STU-1023', full_name: 'Ethan Hunt', grade_level: 'Grade 12-B', gpa: 3.40, attendance_pct: '91.2%', tuition_status: 'Pending', parent_contact: '+1 (555) 017-3341' },
          { student_id: 'STU-1024', full_name: 'Olivia Rodrigo', grade_level: 'Grade 11-A', gpa: 3.78, attendance_pct: '95.8%', tuition_status: 'Overdue', parent_contact: '+1 (555) 016-8812' },
        ]
      }
    ],
    workflows: [
      {
        id: 'wf-fee-reminder',
        name: 'Automated Tuition Overdue Alert',
        packId: 'pack-education',
        active: true,
        executionCount: 142,
        nodes: [
          { id: '1', type: 'trigger', title: 'Tuition Due Date + 3 Days', description: 'Triggers when student tuition is overdue', icon: 'Clock', config: {}, position: { x: 50, y: 100 } },
          { id: '2', type: 'filter', title: 'Check Pending Balance', description: 'Filter students owing > $500', icon: 'Filter', config: {}, position: { x: 300, y: 100 } },
          { id: '3', type: 'notification', title: 'Send SMS to Parent', description: 'Dispatches instant payment link via SMS', icon: 'MessageSquare', config: {}, position: { x: 550, y: 100 } },
        ],
        edges: [
          { id: 'e1-2', source: '1', target: '2' },
          { id: 'e2-3', source: '2', target: '3' },
        ]
      }
    ]
  },
  {
    id: 'pack-restaurant',
    name: 'Restaurant & POS Pack',
    tagline: 'Modern Hospitality POS & Kitchen Display System',
    icon: 'Utensils',
    category: 'Commerce',
    description: 'High-speed Restaurant POS with interactive Floor Table Maps, Kitchen Display Systems (KDS), Recipe Ingredient Stocking, and Real-time Order Tracking.',
    version: '4.0.2',
    author: 'SynexOS FoodTech',
    installed: false,
    features: ['Visual Floor Plan', 'Touchscreen POS Interface', 'Kitchen KDS Screen', 'Recipe Costing', 'Split Billing & Tips'],
    metrics: [
      { label: 'Daily Sales', value: '$8,420.50', change: '+18% vs last Friday' },
      { label: 'Avg Table Turnover', value: '38 Minutes', change: '-4 mins faster' },
      { label: 'Open Tables', value: '18 / 24 Occupied', change: '75% capacity' },
    ],
    sampleDataSummary: 'Includes 24 Table Layouts, 85 Menu Items with Modifier Groups, and Realtime KDS integration.',
    apps: [
      {
        id: 'app-restaurant-main',
        name: 'Restaurant POS & KDS',
        icon: 'ChefHat',
        category: 'Industry',
        description: 'Table reservations, order firing to kitchen, split payments, and menu pricing.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-restaurant',
        defaultWidth: 1050,
        defaultHeight: 690,
      }
    ],
    tables: [
      {
        tableName: 'restaurant_orders',
        description: 'Live table orders, kitchen ticket status, and bill amounts.',
        packId: 'pack-restaurant',
        columns: [
          { name: 'order_id', type: 'string', primaryKey: true },
          { name: 'table_no', type: 'string' },
          { name: 'items', type: 'string' },
          { name: 'amount', type: 'number' },
          { name: 'status', type: 'badge' },
          { name: 'server_name', type: 'string' },
        ],
        rows: [
          { order_id: 'ORD-501', table_no: 'Table 04', items: '2x Truffle Pasta, 1x Wagyu Ribeye, 2x Pinot Noir', amount: 184.50, status: 'Kitchen Preparing', server_name: 'Marco Rossi' },
          { order_id: 'ORD-502', table_no: 'Table 09', items: '4x Artisanal Burger, 4x Craft IPA', amount: 112.00, status: 'Served', server_name: 'Elena Rostova' },
          { order_id: 'ORD-503', table_no: 'Bar 02', items: '2x Espresso Martini, 1x Cheese Board', amount: 48.00, status: 'Paid', server_name: 'Marco Rossi' },
        ]
      }
    ],
    workflows: []
  },
  {
    id: 'pack-retail',
    name: 'Retail & Commerce Pack',
    tagline: 'Multi-store Retail POS & Inventory Sync',
    icon: 'Store',
    category: 'Commerce',
    description: 'Enterprise Retail Management system supporting Barcode Scanners, Multi-branch Stock Control, Customer Loyalty Points, and Daily Sales Registers.',
    version: '3.1.0',
    author: 'SynexOS Commerce',
    installed: false,
    features: ['Barcode Scanner POS', 'Multi-Store Inventory', 'Customer Loyalty Points', 'Supplier Purchase Orders', 'Daily Cash Drawer Reconcile'],
    metrics: [
      { label: 'Today Revenue', value: '$14,920', change: '312 transactions' },
      { label: 'Stock Value', value: '$480,000', change: '4,200 SKUs' },
      { label: 'Loyalty Members', value: '12,450', change: '+45 new today' },
    ],
    sampleDataSummary: 'Preloaded with 4,200 Retail SKUs, Barcode support, 3 Branch Stores, and Loyalty Club.',
    apps: [
      {
        id: 'app-retail-main',
        name: 'Retail POS & Store Manager',
        icon: 'ShoppingCart',
        category: 'Industry',
        description: 'Multi-channel POS checkout, barcode scanning, loyalty program, and store transfers.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-retail',
        defaultWidth: 1060,
        defaultHeight: 680,
      }
    ],
    tables: [
      {
        tableName: 'retail_inventory',
        description: 'Retail products, barcode SKUs, stock levels, and retail price.',
        packId: 'pack-retail',
        columns: [
          { name: 'sku', type: 'string', primaryKey: true },
          { name: 'product_name', type: 'string' },
          { name: 'category', type: 'string' },
          { name: 'stock_qty', type: 'number' },
          { name: 'price', type: 'number' },
          { name: 'status', type: 'badge' },
        ],
        rows: [
          { sku: 'SKU-88219', product_name: 'Ultra Wireless Noise-Canceling Headphones', category: 'Electronics', stock_qty: 48, price: 299.99, status: 'In Stock' },
          { sku: 'SKU-88220', product_name: 'Ergonomic Mesh Executive Chair', category: 'Furniture', stock_qty: 12, price: 449.00, status: 'Low Stock' },
          { sku: 'SKU-88221', product_name: 'Smart OLED 4K Monitor 32"', category: 'Electronics', stock_qty: 0, price: 899.50, status: 'Out of Stock' },
        ]
      }
    ],
    workflows: []
  },
  {
    id: 'pack-crm',
    name: 'CRM & Sales Pack',
    tagline: 'Enterprise Customer Relationship Management',
    icon: 'Users',
    category: 'Services',
    description: 'Unified CRM with Visual Kanban Sales Funnel, Lead Scoring, Customer Interaction History, Automated Email Campaigns, and Deal Forecasting.',
    version: '2.8.0',
    author: 'SynexOS CRM Team',
    installed: true,
    installedAt: '2026-07-22',
    features: ['Kanban Deal Pipeline', 'Lead Auto-Scoring', 'Email & Call Logging', 'Commission Calculator', 'Revenue Forecast Model'],
    metrics: [
      { label: 'Pipeline Value', value: '$1.42 M', change: '34 Active Deals' },
      { label: 'Win Rate', value: '42.5%', change: '+5.2% vs Q2' },
      { label: 'Avg Deal Cycle', value: '22 Days', change: '3 days faster' },
    ],
    sampleDataSummary: 'Preloaded with 34 Active Deals ($1.42M pipeline), 480 Contact Leads, and AI Deal Predictor.',
    apps: [
      {
        id: 'app-crm-main',
        name: 'CRM Sales Command',
        icon: 'TrendingUp',
        category: 'Industry',
        description: 'Manage sales pipelines, leads, customer accounts, and revenue forecasting.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-crm',
        defaultWidth: 1100,
        defaultHeight: 700,
      }
    ],
    tables: [
      {
        tableName: 'crm_deals',
        description: 'Sales deals, company accounts, deal stage, and expected revenue.',
        packId: 'pack-crm',
        columns: [
          { name: 'deal_id', type: 'string', primaryKey: true },
          { name: 'company', type: 'string' },
          { name: 'contact_person', type: 'string' },
          { name: 'deal_value', type: 'number' },
          { name: 'stage', type: 'badge' },
          { name: 'owner', type: 'string' },
        ],
        rows: [
          { deal_id: 'DEAL-301', company: 'Apex Global Logistics', contact_person: 'Jonathan Hayes', deal_value: 250000, stage: 'Negotiation', owner: 'Sarah Connor' },
          { deal_id: 'DEAL-302', company: 'Vanguard Cybernetics', contact_person: 'Elena Vance', deal_value: 120000, stage: 'Proposal Sent', owner: 'Alex Rivera' },
          { deal_id: 'DEAL-303', company: 'BioHealth Corp', contact_person: 'Dr. Neil Tyson', deal_value: 450000, stage: 'Closed Won', owner: 'Sarah Connor' },
          { deal_id: 'DEAL-304', company: 'Quantum Mobility', contact_person: 'Claire Underwood', deal_value: 80000, stage: 'Qualified Lead', owner: 'Alex Rivera' },
        ]
      }
    ],
    workflows: []
  },
  {
    id: 'pack-hr',
    name: 'HR & Payroll Pack',
    tagline: 'Global Human Capital & Automated Payroll ERP',
    icon: 'UserCheck',
    category: 'Services',
    description: 'Comprehensive Human Resource Information System (HRIS) featuring Automated Monthly Payroll, Employee Self-Service, Attendance, Performance Reviews, and Recruitment Pipeline.',
    version: '3.0.0',
    author: 'SynexOS HR Tech',
    installed: true,
    installedAt: '2026-07-22',
    features: ['Employee Directory', 'Automated Payslip Generator', 'Leave Request Workflow', 'KRA/KPI Reviews', 'Applicant Tracking System (ATS)'],
    metrics: [
      { label: 'Total Headcount', value: '284 Employees', change: '96% retention' },
      { label: 'Monthly Payroll', value: '$1,240,000', change: 'Processed 28th' },
      { label: 'Open Requisitions', value: '14 Roles', change: '42 applicants' },
    ],
    sampleDataSummary: 'Preloaded with 284 Employee Profiles, Tax Calculations, Payslip Engine, and Time-off Calendars.',
    apps: [
      {
        id: 'app-hr-main',
        name: 'HR & People Operations',
        icon: 'Briefcase',
        category: 'Industry',
        description: 'Employee lifecycle, payroll processing, leave management, and organizational charts.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-hr',
        defaultWidth: 1080,
        defaultHeight: 690,
      }
    ],
    tables: [
      {
        tableName: 'hr_employees',
        description: 'Corporate employees, department, designation, and salary structure.',
        packId: 'pack-hr',
        columns: [
          { name: 'emp_id', type: 'string', primaryKey: true },
          { name: 'full_name', type: 'string' },
          { name: 'department', type: 'string' },
          { name: 'designation', type: 'string' },
          { name: 'salary', type: 'number' },
          { name: 'status', type: 'badge' },
        ],
        rows: [
          { emp_id: 'EMP-001', full_name: 'Alexander Pierce', department: 'Engineering', designation: 'Principal Architect', salary: 165000, status: 'Active' },
          { emp_id: 'EMP-002', full_name: 'Samantha Carter', department: 'Product', designation: 'VP of Product', salary: 180000, status: 'Active' },
          { emp_id: 'EMP-003', full_name: 'David Banner', department: 'Research', designation: 'Lead Data Scientist', salary: 155000, status: 'On Leave' },
        ]
      }
    ],
    workflows: []
  },
  {
    id: 'pack-accounting',
    name: 'Accounting & Finance Pack',
    tagline: 'General Ledger, Invoicing & Tax Compliance',
    icon: 'DollarSign',
    category: 'Operations',
    description: 'Double-entry Accounting ERP with Automated Accounts Payable/Receivable, Multi-currency Ledger, Expense Approval, Tax Filings, and P&L Financial Statements.',
    version: '4.2.0',
    author: 'SynexOS Finance Labs',
    installed: true,
    installedAt: '2026-07-22',
    features: ['Double-Entry Ledger', 'Automated Invoicing', 'Bank Reconciliation', 'Multi-Currency Support', 'P&L & Balance Sheet Reports'],
    metrics: [
      { label: 'YTD Revenue', value: '$4.82 M', change: '+24% YoY' },
      { label: 'Accounts Receivable', value: '$184,200', change: '14 Days avg DSO' },
      { label: 'Net Profit Margin', value: '28.4%', change: '+3.1% YoY' },
    ],
    sampleDataSummary: 'Includes Full Chart of Accounts, Invoices, Expenses, Tax Returns, and Live Bank Feeds.',
    apps: [
      {
        id: 'app-accounting-main',
        name: 'Finance & Ledger OS',
        icon: 'Receipt',
        category: 'Industry',
        description: 'Financial ledger, invoicing, expense audits, tax filings, and profit & loss analytics.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-accounting',
        defaultWidth: 1080,
        defaultHeight: 700,
      }
    ],
    tables: [
      {
        tableName: 'fin_invoices',
        description: 'Customer invoices, due dates, tax amounts, and payment status.',
        packId: 'pack-accounting',
        columns: [
          { name: 'inv_id', type: 'string', primaryKey: true },
          { name: 'client', type: 'string' },
          { name: 'amount', type: 'number' },
          { name: 'tax_amount', type: 'number' },
          { name: 'issue_date', type: 'string' },
          { name: 'status', type: 'badge' },
        ],
        rows: [
          { inv_id: 'INV-2026-001', client: 'Stark Industries', amount: 48500.00, tax_amount: 4850.00, issue_date: '2026-07-15', status: 'Paid' },
          { inv_id: 'INV-2026-002', client: 'Wayne Enterprises', amount: 124000.00, tax_amount: 12400.00, issue_date: '2026-07-18', status: 'Pending' },
          { inv_id: 'INV-2026-003', client: 'Oscorp Technologies', amount: 28900.00, tax_amount: 2890.00, issue_date: '2026-06-30', status: 'Overdue' },
        ]
      }
    ],
    workflows: []
  },
  {
    id: 'pack-inventory',
    name: 'Inventory & Warehouse Pack',
    tagline: 'Multi-Warehouse Stock Control & Supply Chain',
    icon: 'Boxes',
    category: 'Operations',
    description: 'Enterprise Warehouse Management System (WMS) with Bin Locations, Stock Movement Logs, Automatic Reorder Alerts, Batch Expiry Tracking, and Pallet Scanners.',
    version: '3.5.0',
    author: 'SynexOS Logistics',
    installed: false,
    features: ['Multi-Warehouse Bin Mapping', 'Batch & Serial Tracking', 'Auto Reorder Triggers', 'Stock Transfer Manifests', 'Valuation Reports (FIFO/LIFO)'],
    metrics: [
      { label: 'Total Valuation', value: '$3.28 M', change: '8 Warehouses' },
      { label: 'Inventory Turn Rate', value: '8.4x / Year', change: 'Optimal' },
      { label: 'Low Stock SKU Alerts', value: '14 SKUs', change: 'Action Required' },
    ],
    sampleDataSummary: 'Includes 8 Warehouses, 14,000 SKUs, Batch Expiry Monitors, and Barcode Scanners.',
    apps: [
      {
        id: 'app-inventory-main',
        name: 'Warehouse & Stock Control',
        icon: 'PackageCheck',
        category: 'Industry',
        description: 'Stock levels, bin allocations, transfer manifests, and inventory valuation.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-inventory',
        defaultWidth: 1080,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-university',
    name: 'University & Campus ERP',
    tagline: 'Higher Education, Faculties & Research Papers',
    icon: 'Landmark',
    category: 'Education',
    description: 'Comprehensive University Operating System handling Multi-faculty Departments, Course Enrollment, Research Paper Repositories, Semester Credits, and Campus Housing.',
    version: '2.0.0',
    author: 'SynexOS EduSuite',
    installed: false,
    features: ['Faculty & Department Portal', 'Course Credit Registrar', 'Research Publication Index', 'Dormitory Housing Allocator', 'Convocation & Degree Generator'],
    metrics: [
      { label: 'Active Students', value: '12,400 Students', change: '8 Faculties' },
      { label: 'Research Papers', value: '420 Published', change: 'This Year' },
      { label: 'Campus Housing', value: '94% Occupied', change: '3,800 Beds' },
    ],
    sampleDataSummary: 'Includes 12,400 Students, 8 Faculties, 450 Courses, and Academic Credit Registrars.',
    apps: [
      {
        id: 'app-university-main',
        name: 'University Campus OS',
        icon: 'BookOpen',
        category: 'Industry',
        description: 'Faculty portal, semester course registrations, GPA calculations, and research papers.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-university',
        defaultWidth: 1100,
        defaultHeight: 700,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-pharmacy',
    name: 'Pharmacy & Drug ERP',
    tagline: 'Medicine Catalog, Rx Prescriptions & Batch Expiry',
    icon: 'Pill',
    category: 'Healthcare',
    description: 'FDA-compliant Pharmacy Management OS with Controlled Substance Register, Prescription Verification, Batch Expiry Alerting, and Wholesale Supplier Reordering.',
    version: '3.1.0',
    author: 'SynexOS Health Labs',
    installed: false,
    features: ['Prescription Rx Verification', 'Controlled Drug Registry', 'Batch Expiry Auto-Alerts', 'Wholesale Supplier EDI', 'Generic Drug Substitute Finder'],
    metrics: [
      { label: 'Today Rx Filled', value: '412 Prescriptions', change: '100% verified' },
      { label: 'Expiring in 30 Days', value: '18 Batches', change: 'Quarantine ready' },
      { label: 'Inventory Items', value: '3,850 Medicines', change: 'FDA Compliant' },
    ],
    sampleDataSummary: 'Preloaded with 3,850 Pharmaceuticals, Batch Expiry Tracking, and Doctor Rx Verifiers.',
    apps: [
      {
        id: 'app-pharmacy-main',
        name: 'Pharmacy & Drug Register',
        icon: 'FlaskConical',
        category: 'Industry',
        description: 'Prescription filling, controlled drug logs, expiry alerts, and inventory reorders.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-pharmacy',
        defaultWidth: 1060,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-hotel',
    name: 'Hotel & Resort ERP',
    tagline: 'Property Management System (PMS) & Guest Concierge',
    icon: 'Building2',
    category: 'Commerce',
    description: 'Full-featured Property Management System (PMS) with Interactive Room Grid, Online Booking Engine, Housekeeping Status, Guest Billing, and Keycard Integration.',
    version: '2.5.0',
    author: 'SynexOS Hospitality',
    installed: false,
    features: ['Visual Room Matrix Grid', 'Instant Check-In / Check-Out', 'Housekeeping Roster', 'Guest Concierge Portal', 'Folio Billing & City Ledger'],
    metrics: [
      { label: 'Occupancy Rate', value: '88.5%', change: '142 / 160 Rooms' },
      { label: 'RevPAR', value: '$185.00', change: '+12% MoM' },
      { label: 'Guest Satisfaction', value: '4.8 / 5.0', change: '340 reviews' },
    ],
    sampleDataSummary: 'Preloaded with 160 Rooms, Guest Reservation Grid, Housekeeping Tasks, and Room Service POS.',
    apps: [
      {
        id: 'app-hotel-main',
        name: 'Hotel Property Manager',
        icon: 'KeyRound',
        category: 'Industry',
        description: 'Room reservations grid, guest folios, housekeeping status, and concierge requests.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-hotel',
        defaultWidth: 1080,
        defaultHeight: 700,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-construction',
    name: 'Construction & Project ERP',
    tagline: 'Site Engineering, Equipment BOQ & Bill Audits',
    icon: 'HardHat',
    category: 'Operations',
    description: 'Heavy Engineering Construction Operating System featuring Bill of Quantities (BOQ), Subcontractor Claims, Heavy Equipment Logs, Site Safety Audits, and Milestone Gantt Charts.',
    version: '2.2.0',
    author: 'SynexOS BuildTech',
    installed: false,
    features: ['BOQ Bill Generator', 'Subcontractor Valuation Claims', 'Equipment Fleet Tracker', 'Site Safety Log', 'Project Gantt Progress'],
    metrics: [
      { label: 'Active Projects', value: '12 Sites', change: '$42M combined budget' },
      { label: 'BOQ Compliance', value: '96.2%', change: 'On budget' },
      { label: 'Safety Record', value: '420 Days', change: 'Zero incidents' },
    ],
    sampleDataSummary: 'Includes 12 Construction Sites, BOQ Line Items, Equipment Rental Fleet, and Site Photos.',
    apps: [
      {
        id: 'app-construction-main',
        name: 'Construction Site Command',
        icon: 'Hammer',
        category: 'Industry',
        description: 'BOQ line items, subcontractor claims, machinery fleet logs, and site progress.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-construction',
        defaultWidth: 1080,
        defaultHeight: 690,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-manufacturing',
    name: 'Manufacturing & MRP Pack',
    tagline: 'Bills of Material (BOM), Work Orders & Quality QC',
    icon: 'Factory',
    category: 'Operations',
    description: 'Production Planning & Material Requirements Planning (MRP) ERP featuring Multi-level BOM, Work Order Scheduling, Shop Floor Tracking, Machine Downtime Diagnostics, and Quality Control (QC).',
    version: '3.0.0',
    author: 'SynexOS Industrial',
    installed: false,
    features: ['Multi-Level BOM Manager', 'Work Order Scheduler', 'Shop Floor Kiosk', 'Machine OEE Diagnostics', 'QC Inspection Criteria'],
    metrics: [
      { label: 'Overall OEE', value: '84.2%', change: '+3.5% efficiency' },
      { label: 'Active Work Orders', value: '28 Orders', change: 'On schedule' },
      { label: 'Scrap Rate', value: '0.8%', change: 'Industry benchmark' },
    ],
    sampleDataSummary: 'Includes 45 Multi-level BOMs, Work Order Routing, Machinery Sensors, and Quality Audits.',
    apps: [
      {
        id: 'app-manufacturing-main',
        name: 'Manufacturing MRP OS',
        icon: 'Cog',
        category: 'Industry',
        description: 'Multi-level BOMs, production routing, work order dispatching, and quality metrics.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-manufacturing',
        defaultWidth: 1080,
        defaultHeight: 700,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-courier',
    name: 'Courier & Fleet Logistics Pack',
    tagline: 'Parcel Tracking, Driver Dispatch & Delivery Manifests',
    icon: 'Truck',
    category: 'Operations',
    description: 'Last-mile logistics & courier management system with GPS Package Tracking, Automated Dispatch Route Optimization, Driver Mobile Manifests, and Proof of Delivery (POD).',
    version: '2.4.0',
    author: 'SynexOS Express',
    installed: false,
    features: ['Real-time Package Tracking', 'Automated Driver Dispatch', 'Digital Proof of Delivery (POD)', 'Hub Manifest Reconciliation', 'Customer SMS Tracking Links'],
    metrics: [
      { label: 'Today Parcels', value: '3,840 Packages', change: '94.2% delivered' },
      { label: 'Active Drivers', value: '48 On Road', change: 'Optimal route' },
      { label: 'Avg Delivery Time', value: '24 Mins', change: '-3 mins faster' },
    ],
    sampleDataSummary: 'Includes 3,840 Parcel Manifests, 48 Fleet Drivers, and Proof-of-Delivery signatures.',
    apps: [
      {
        id: 'app-courier-main',
        name: 'Courier & Fleet Command',
        icon: 'Package',
        category: 'Industry',
        description: 'Parcel manifests, driver dispatch, route mapping, and proof-of-delivery receipts.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-courier',
        defaultWidth: 1080,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-laboratory',
    name: 'Diagnostic Laboratory Pack',
    tagline: 'Specimen Tracking, LIMS & Automated Lab Reports',
    icon: 'Microscope',
    category: 'Healthcare',
    description: 'Laboratory Information Management System (LIMS) with Barcoded Specimen Tracking, Automated Analyzer Machine Sync, Patient Report PDF Generation, and QC Calibration.',
    version: '2.2.0',
    author: 'SynexOS Health Labs',
    installed: false,
    features: ['Barcoded Specimen Tracking', 'Automated Analyzer Sync', 'PDF Lab Result Generator', 'Critical Value Alerts', 'Lab QC Calibration Log'],
    metrics: [
      { label: 'Today Tests', value: '850 Samples', change: '98% completed' },
      { label: 'Avg Turnaround', value: '45 Mins', change: 'STAT priority' },
      { label: 'Critical Alerts', value: '3 Flagged', change: 'Notified doctor' },
    ],
    sampleDataSummary: 'Includes 850 Daily Lab Tests, Analyzer Machine Integration, and Patient Result Verification.',
    apps: [
      {
        id: 'app-laboratory-main',
        name: 'LIMS Diagnostic Command',
        icon: 'TestTube',
        category: 'Industry',
        description: 'Specimen intake, analyzer result validation, critical flags, and PDF lab report dispatches.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-laboratory',
        defaultWidth: 1060,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-gym',
    name: 'Gym & Fitness Center Pack',
    tagline: 'Member Subscriptions, Turnstiles & Trainer Classes',
    icon: 'Dumbbell',
    category: 'Services',
    description: 'Fitness Center & Gym OS featuring RFID Turnstile Access Control, Recurring Subscription Billing, Personal Trainer Booking, Class Attendance, and Member Progress Logs.',
    version: '2.0.0',
    author: 'SynexOS FitTech',
    installed: false,
    features: ['RFID Gate Access Control', 'Automated Recurring Billing', 'Trainer Class Scheduler', 'Body Composition Tracker', 'Locker Assignment System'],
    metrics: [
      { label: 'Active Members', value: '1,420 Active', change: '92% retention' },
      { label: 'Today Check-ins', value: '380 Members', change: 'Peak at 6 PM' },
      { label: 'MRR Revenue', value: '$84,000 / mo', change: '+14% growth' },
    ],
    sampleDataSummary: 'Preloaded with 1,420 Active Gym Members, Class Rosters, and Automated Turnstile Gate Logs.',
    apps: [
      {
        id: 'app-gym-main',
        name: 'Fitness Club Manager',
        icon: 'Trophy',
        category: 'Industry',
        description: 'Member check-in gate, class schedules, subscription billing, and trainer rosters.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-gym',
        defaultWidth: 1060,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-ngo',
    name: 'NGO & Non-Profit ERP',
    tagline: 'Donor Relations, Grants & Relief Mission Tracking',
    icon: 'HandHeart',
    category: 'Public Sector',
    description: 'Non-Profit Management ERP with Donor Tax Receipt Generator, Grant Expenditure Audit, Volunteer Roster, Relief Distribution Logistics, and Impact Reports.',
    version: '2.1.0',
    author: 'SynexOS Impact',
    installed: false,
    features: ['Donor CRM & Tax Receipts', 'Grant Budget Audit', 'Volunteer Roster & Hours', 'Relief Mission Logistics', 'SDF/ESG Impact Scorecard'],
    metrics: [
      { label: 'YTD Donations', value: '$2.84 M', change: '1,200 Donors' },
      { label: 'Active Grants', value: '18 Grants', change: '100% compliant' },
      { label: 'Volunteers', value: '640 Active', change: '12,400 Hours' },
    ],
    sampleDataSummary: 'Preloaded with 1,200 Donor Accounts, Grant Ledger, and Field Mission Tracking.',
    apps: [
      {
        id: 'app-ngo-main',
        name: 'NGO Impact Command',
        icon: 'Globe',
        category: 'Industry',
        description: 'Donor contributions, grant budgets, volunteer rosters, and field relief campaigns.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-ngo',
        defaultWidth: 1080,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-government',
    name: 'Government & Civic ERP',
    tagline: 'Citizen Services, Municipal Permits & Public Audits',
    icon: 'Building',
    category: 'Public Sector',
    description: 'Civic Operating System for Municipalities featuring Digital Permit Applications, Citizen Portal, Tax Billing, Inter-Departmental Clearances, and Public Transparency Dashboards.',
    version: '3.0.0',
    author: 'SynexOS GovTech',
    installed: false,
    features: ['Online Citizen Portal', 'Digital Building & Business Permits', 'Municipal Property Tax', 'Civic Grievance Desk', 'Inter-Dept Clearances'],
    metrics: [
      { label: 'Permits Processed', value: '1,240 Permits', change: '8.2 Days avg speed' },
      { label: 'Tax Collections', value: '$18.4 M', change: 'Municipal' },
      { label: 'Grievance Resolution', value: '94.8%', change: 'Resolved in 48h' },
    ],
    sampleDataSummary: 'Preloaded with Municipal Permits, Property Tax Records, and Citizen Service Logs.',
    apps: [
      {
        id: 'app-government-main',
        name: 'Government Civic Portal',
        icon: 'Shield',
        category: 'Industry',
        description: 'Citizen requests, permit approvals, municipal tax ledgers, and grievance tracking.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-government',
        defaultWidth: 1100,
        defaultHeight: 700,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-clinic',
    name: 'Outpatient Clinic Pack',
    tagline: 'OPD Appointments, Doctor Vitals & Direct Billing',
    icon: 'Stethoscope',
    category: 'Healthcare',
    description: 'Lightweight Clinic Management system tailored for Polyclinics & Private Practice Doctors with Smart Queue Display, Instant Rx, and Cash Billing.',
    version: '2.0.0',
    author: 'SynexOS Health Labs',
    installed: false,
    features: ['OPD Token Queue', 'Doctor Vitals Chart', 'Quick Rx Generator', 'Cash/Card POS Billing', 'WhatsApp Appointment Reminders'],
    metrics: [
      { label: 'Today OPD Patients', value: '84 Consults', change: 'Avg 12 mins/pt' },
      { label: 'Queue Status', value: '6 In Waiting', change: 'Token #42 in consultation' },
    ],
    sampleDataSummary: 'Includes Doctor Tokens, Vitals Charting, and OPD Billing.',
    apps: [
      {
        id: 'app-clinic-main',
        name: 'Polyclinic OPD Manager',
        icon: 'Activity',
        category: 'Industry',
        description: 'OPD queues, doctor consultation notes, vitals tracker, and quick billing.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-clinic',
        defaultWidth: 1040,
        defaultHeight: 660,
      }
    ],
    tables: [],
    workflows: []
  },
  {
    id: 'pack-dental',
    name: 'Dental Practice Pack',
    tagline: 'Interactive Tooth Charting & Dental Procedures',
    icon: 'Smile',
    category: 'Healthcare',
    description: 'Specialized Dental ERP with 3D Visual Tooth Charting, Orthodontic Treatment Plans, Dental X-Ray File Attachments, and Lab Fabrication Orders.',
    version: '1.8.0',
    author: 'SynexOS Health Labs',
    installed: false,
    features: ['Interactive Tooth Charting', 'Orthodontic Plan History', 'Dental Lab Order Tracker', 'X-Ray & Intraoral Image Vault', 'Procedural Cost Estimator'],
    metrics: [
      { label: 'Today Appointments', value: '22 Procedures', change: '4 Crowns, 8 Cleanings' },
      { label: 'Lab Orders Pending', value: '6 Prosthetics', change: 'On schedule' },
    ],
    sampleDataSummary: 'Includes Tooth Map Diagrams, Dental Procedure Codes, and Lab Orders.',
    apps: [
      {
        id: 'app-dental-main',
        name: 'Dental Practice OS',
        icon: 'Sparkle',
        category: 'Industry',
        description: 'Interactive tooth diagrams, treatment plans, dental lab orders, and procedure estimates.',
        componentKey: 'IndustryAppHost',
        packId: 'pack-dental',
        defaultWidth: 1060,
        defaultHeight: 680,
      }
    ],
    tables: [],
    workflows: []
  }
];
