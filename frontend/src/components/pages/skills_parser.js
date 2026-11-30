/**
 * Civic Tech Saint John (CTSJ) - Massive Skills & Job Titles Directory
 * Contains hundreds of curated professions, trades, and skills across business, consulting,
 * healthcare, personal care (hairdressing, barbering), coding, finance, operations, and civic impact,
 * plus custom user-entry support so *any* skill in the world can be added on the fly.
 */

export const SKILL_CATEGORIES = [
  "Management",
  "Finance",
  "Personal Care",
  "Tech",
  "Data",
  "Trades",
  "Healthcare",
  "Education",
  "Customer Service",
  "Hospitality",
  "Admin",
  "Legal",
  "Creative",
  "Marketing",
  "Transportation",
  "Community",
  "Public Safety",
  "Recreation",
  "Engineering",
  "Science",
  "Universal"
];

export const SKILL_TAXONOMY = {
  "consulting": {
    "label": "Consulting",
    "category": "Management",
    "synonyms": [
      "consulting",
      "consultant",
      "strategy consulting",
      "management consulting",
      "business consulting",
      "advisory",
      "strategic advisor"
    ]
  },
  "management_consulting": {
    "label": "Management Consulting",
    "category": "Management",
    "synonyms": [
      "management consultant",
      "strategy consultant",
      "mckinsey",
      "bain",
      "bcg",
      "organizational design"
    ]
  },
  "business_consulting": {
    "label": "Business Consulting",
    "category": "Management",
    "synonyms": [
      "business consultant",
      "commercial advisory",
      "business planning",
      "growth strategy"
    ]
  },
  "project_management": {
    "label": "Project Management",
    "category": "Management",
    "synonyms": [
      "project management",
      "project manager",
      "pm",
      "pmp",
      "project planning",
      "agile project management",
      "gantt"
    ]
  },
  "product_management": {
    "label": "Product Management",
    "category": "Management",
    "synonyms": [
      "product management",
      "product manager",
      "product owner",
      "cpo",
      "product roadmap"
    ]
  },
  "program_management": {
    "label": "Program Management",
    "category": "Management",
    "synonyms": [
      "program management",
      "program manager",
      "pgmp",
      "portfolio management"
    ]
  },
  "agile_and_scrum": {
    "label": "Agile & Scrum",
    "category": "Management",
    "synonyms": [
      "agile",
      "scrum",
      "scrum master",
      "csm",
      "psm",
      "kanban",
      "sprints"
    ]
  },
  "business_analysis": {
    "label": "Business Analysis",
    "category": "Management",
    "synonyms": [
      "business analysis",
      "business analyst",
      "ba",
      "cbap",
      "requirements analysis",
      "gap analysis"
    ]
  },
  "operations_management": {
    "label": "Operations Management",
    "category": "Management",
    "synonyms": [
      "operations management",
      "operations manager",
      "coo",
      "process improvement",
      "operational excellence"
    ]
  },
  "change_management": {
    "label": "Change Management",
    "category": "Management",
    "synonyms": [
      "change management",
      "prosci",
      "adkar",
      "organizational transformation"
    ]
  },
  "risk_management": {
    "label": "Risk Management",
    "category": "Management",
    "synonyms": [
      "risk management",
      "risk mitigation",
      "compliance risk",
      "risk assessment"
    ]
  },
  "executive_leadership": {
    "label": "Executive Leadership",
    "category": "Management",
    "synonyms": [
      "executive leadership",
      "ceo",
      "executive director",
      "general manager",
      "board member"
    ]
  },
  "supply_chain_and_logistics": {
    "label": "Supply Chain & Logistics",
    "category": "Management",
    "synonyms": [
      "supply chain",
      "logistics",
      "procurement",
      "sourcing",
      "vendor management"
    ]
  },
  "human_resources": {
    "label": "Human Resources (HR)",
    "category": "Management",
    "synonyms": [
      "human resources",
      "hr",
      "hr generalist",
      "hr manager",
      "talent acquisition",
      "recruiting",
      "employee relations"
    ]
  },
  "accounting": {
    "label": "Accounting",
    "category": "Finance",
    "synonyms": [
      "accounting",
      "accountant",
      "cpa",
      "financial accounting",
      "general ledger",
      "reconciliation"
    ]
  },
  "bookkeeping": {
    "label": "Bookkeeping",
    "category": "Finance",
    "synonyms": [
      "bookkeeping",
      "bookkeeper",
      "quickbooks",
      "xero",
      "accounts payable",
      "accounts receivable",
      "invoicing"
    ]
  },
  "financial_analysis": {
    "label": "Financial Analysis",
    "category": "Finance",
    "synonyms": [
      "financial analysis",
      "financial analyst",
      "financial modeling",
      "forecasting",
      "budgeting"
    ]
  },
  "finance_and_investment": {
    "label": "Finance & Investment",
    "category": "Finance",
    "synonyms": [
      "finance",
      "financial advisor",
      "wealth management",
      "investments",
      "portfolio manager",
      "investment banking"
    ]
  },
  "auditing_and_assurance": {
    "label": "Auditing & Assurance",
    "category": "Finance",
    "synonyms": [
      "auditing",
      "auditor",
      "internal audit",
      "financial audit",
      "compliance audit"
    ]
  },
  "tax_preparation": {
    "label": "Tax Preparation",
    "category": "Finance",
    "synonyms": [
      "tax preparation",
      "tax accountant",
      "income tax",
      "corporate tax",
      "cra",
      "tax returns"
    ]
  },
  "payroll_administration": {
    "label": "Payroll Administration",
    "category": "Finance",
    "synonyms": [
      "payroll",
      "payroll specialist",
      "adp",
      "payroll deductions",
      "remittances"
    ]
  },
  "banking_and_credit": {
    "label": "Banking & Credit",
    "category": "Finance",
    "synonyms": [
      "banking",
      "bank teller",
      "loan officer",
      "credit analyst",
      "mortgage broker",
      "underwriting"
    ]
  },
  "billing_and_invoicing": {
    "label": "Billing & Invoicing",
    "category": "Finance",
    "synonyms": [
      "billing",
      "billing clerk",
      "invoicing",
      "accounts clerk"
    ]
  },
  "hairdressing_and_hairstyling": {
    "label": "Hairdressing & Hairstyling",
    "category": "Personal Care",
    "synonyms": [
      "hairdressing",
      "hairdresser",
      "hairstylist",
      "hair stylist",
      "hair salon",
      "hair cutting",
      "hair coloring",
      "blowout"
    ]
  },
  "barbering": {
    "label": "Barbering",
    "category": "Personal Care",
    "synonyms": [
      "barber",
      "barbering",
      "shaving",
      "beard grooming",
      "fade haircut",
      "barbershop"
    ]
  },
  "cosmetology_and_esthetics": {
    "label": "Cosmetology & Esthetics",
    "category": "Personal Care",
    "synonyms": [
      "cosmetology",
      "cosmetologist",
      "esthetician",
      "esthetics",
      "facials",
      "skincare",
      "waxing",
      "beauty therapist"
    ]
  },
  "nail_technician": {
    "label": "Nail Technician",
    "category": "Personal Care",
    "synonyms": [
      "nail technician",
      "nail tech",
      "manicure",
      "pedicure",
      "gel nails",
      "nail art"
    ]
  },
  "massage_therapy": {
    "label": "Massage Therapy (RMT)",
    "category": "Personal Care",
    "synonyms": [
      "massage therapy",
      "massage therapist",
      "rmt",
      "registered massage therapist",
      "deep tissue",
      "relaxation massage"
    ]
  },
  "makeup_artistry": {
    "label": "Makeup Artistry",
    "category": "Personal Care",
    "synonyms": [
      "makeup artist",
      "makeup artistry",
      "mua",
      "bridal makeup",
      "cosmetics"
    ]
  },
  "spa_and_wellness_therapy": {
    "label": "Spa & Wellness Therapy",
    "category": "Personal Care",
    "synonyms": [
      "spa therapy",
      "hydrotherapy",
      "aromatherapy",
      "body treatments",
      "wellness"
    ]
  },
  "coding_and_computer_programming": {
    "label": "Coding & Computer Programming",
    "category": "Tech",
    "synonyms": [
      "coding",
      "computer programming",
      "coder",
      "programmer",
      "software development",
      "programming languages"
    ]
  },
  "software_engineering": {
    "label": "Software Engineering",
    "category": "Tech",
    "synonyms": [
      "software engineer",
      "software engineering",
      "swe",
      "software developer",
      "full stack developer"
    ]
  },
  "web_development": {
    "label": "Web Development",
    "category": "Tech",
    "synonyms": [
      "web development",
      "web developer",
      "website developer",
      "frontend web",
      "backend web"
    ]
  },
  "frontend_web_development": {
    "label": "Frontend Web Development",
    "category": "Tech",
    "synonyms": [
      "frontend",
      "front-end",
      "html",
      "css",
      "javascript",
      "react",
      "vue",
      "angular",
      "tailwind"
    ]
  },
  "backend_web_development": {
    "label": "Backend Web Development",
    "category": "Tech",
    "synonyms": [
      "backend",
      "back-end",
      "node.js",
      "python",
      "django",
      "fastapi",
      "express",
      "apis"
    ]
  },
  "mobile_app_development": {
    "label": "Mobile App Development",
    "category": "Tech",
    "synonyms": [
      "mobile app",
      "mobile developer",
      "ios",
      "android",
      "flutter",
      "react native",
      "swift",
      "kotlin"
    ]
  },
  "devops_and_cloud_engineering": {
    "label": "DevOps & Cloud Engineering",
    "category": "Tech",
    "synonyms": [
      "devops",
      "cloud engineer",
      "aws",
      "gcp",
      "azure",
      "docker",
      "kubernetes",
      "ci/cd",
      "terraform"
    ]
  },
  "system_and_network_administration": {
    "label": "System & Network Administration",
    "category": "Tech",
    "synonyms": [
      "sysadmin",
      "system administrator",
      "network administrator",
      "linux",
      "active directory",
      "routers"
    ]
  },
  "cybersecurity_and_infosec": {
    "label": "Cybersecurity & InfoSec",
    "category": "Tech",
    "synonyms": [
      "cybersecurity",
      "information security",
      "security analyst",
      "ethical hacking",
      "penetration testing",
      "firewalls"
    ]
  },
  "database_administration": {
    "label": "Database Administration (DBA)",
    "category": "Tech",
    "synonyms": [
      "dba",
      "database administrator",
      "sql",
      "postgresql",
      "mysql",
      "mongodb",
      "database design"
    ]
  },
  "it_support_and_help_desk": {
    "label": "IT Support & Help Desk",
    "category": "Tech",
    "synonyms": [
      "it support",
      "help desk",
      "desktop support",
      "technical support",
      "troubleshooting"
    ]
  },
  "quality_assurance_and_testing": {
    "label": "Quality Assurance (QA) & Testing",
    "category": "Tech",
    "synonyms": [
      "qa",
      "quality assurance",
      "software testing",
      "test automation",
      "unit testing",
      "cypress",
      "selenium"
    ]
  },
  "game_development": {
    "label": "Game Development",
    "category": "Tech",
    "synonyms": [
      "game development",
      "game developer",
      "unity",
      "unreal engine",
      "game design"
    ]
  },
  "data_engineering": {
    "label": "Data Engineering",
    "category": "Tech",
    "synonyms": [
      "data engineering",
      "data engineer",
      "etl",
      "data pipelines",
      "airflow",
      "snowflake",
      "bigquery",
      "spark"
    ]
  },
  "data_analysis": {
    "label": "Data Analysis",
    "category": "Data",
    "synonyms": [
      "data analysis",
      "data analyst",
      "analytics",
      "data insights",
      "business analyst data"
    ]
  },
  "data_science": {
    "label": "Data Science",
    "category": "Data",
    "synonyms": [
      "data science",
      "data scientist",
      "predictive modeling",
      "statistical analysis",
      "pandas",
      "numpy"
    ]
  },
  "artificial_intelligence_and_machine_learning": {
    "label": "Artificial Intelligence (AI) & Machine Learning",
    "category": "Data",
    "synonyms": [
      "artificial intelligence",
      "ai",
      "machine learning",
      "ml",
      "deep learning",
      "neural networks",
      "pytorch",
      "tensorflow"
    ]
  },
  "generative_ai_and_llms": {
    "label": "Generative AI & LLMs",
    "category": "Data",
    "synonyms": [
      "generative ai",
      "llm",
      "large language models",
      "chatgpt",
      "openai",
      "claude",
      "prompt engineering",
      "langchain"
    ]
  },
  "natural_language_processing": {
    "label": "Natural Language Processing (NLP)",
    "category": "Data",
    "synonyms": [
      "natural language processing",
      "nlp",
      "text analytics",
      "sentiment analysis"
    ]
  },
  "computer_vision": {
    "label": "Computer Vision",
    "category": "Data",
    "synonyms": [
      "computer vision",
      "image recognition",
      "object detection",
      "opencv"
    ]
  },
  "business_intelligence_and_tableau_power_bi": {
    "label": "Business Intelligence (BI) & Tableau/Power BI",
    "category": "Data",
    "synonyms": [
      "business intelligence",
      "bi",
      "power bi",
      "tableau",
      "looker",
      "dashboards"
    ]
  },
  "advanced_excel_and_spreadsheets": {
    "label": "Advanced Excel & Spreadsheets",
    "category": "Data",
    "synonyms": [
      "excel",
      "google sheets",
      "spreadsheets",
      "pivot tables",
      "vlookup",
      "spreadsheet formulas"
    ]
  },
  "gis_and_mapping": {
    "label": "GIS & Mapping",
    "category": "Data",
    "synonyms": [
      "gis",
      "qgis",
      "arcgis",
      "mapping",
      "geospatial",
      "cartography",
      "spatial analysis",
      "map design"
    ]
  },
  "carpentry_and_framing": {
    "label": "Carpentry & Framing",
    "category": "Trades",
    "synonyms": [
      "carpenter",
      "carpentry",
      "woodworking",
      "framing",
      "cabinet making",
      "finish carpentry"
    ]
  },
  "electrical_work": {
    "label": "Electrical Work",
    "category": "Trades",
    "synonyms": [
      "electrician",
      "electrical",
      "wiring",
      "circuits",
      "lighting installation",
      "breaker panels"
    ]
  },
  "plumbing_and_piping": {
    "label": "Plumbing & Piping",
    "category": "Trades",
    "synonyms": [
      "plumber",
      "plumbing",
      "pipefitting",
      "drainage",
      "water line",
      "plumbing fixture"
    ]
  },
  "hvac_and_refrigeration": {
    "label": "HVAC & Refrigeration",
    "category": "Trades",
    "synonyms": [
      "hvac",
      "heating",
      "ventilation",
      "air conditioning",
      "refrigeration",
      "heat pump",
      "furnace"
    ]
  },
  "welding_and_metalwork": {
    "label": "Welding & Metalwork",
    "category": "Trades",
    "synonyms": [
      "welder",
      "welding",
      "metal fabrication",
      "mig",
      "tig",
      "stick welding",
      "torch cutting"
    ]
  },
  "automotive_mechanics": {
    "label": "Automotive Mechanics",
    "category": "Trades",
    "synonyms": [
      "mechanic",
      "auto mechanic",
      "automotive technician",
      "car repair",
      "engine repair",
      "brake service"
    ]
  },
  "heavy_equipment_operation": {
    "label": "Heavy Equipment Operation",
    "category": "Trades",
    "synonyms": [
      "heavy equipment",
      "equipment operator",
      "excavator",
      "bulldozer",
      "crane operator",
      "forklift"
    ]
  },
  "construction_and_general_labor": {
    "label": "Construction & General Labor",
    "category": "Trades",
    "synonyms": [
      "construction",
      "general contractor",
      "site supervisor",
      "general laborer",
      "demolition"
    ]
  },
  "roofing": {
    "label": "Roofing",
    "category": "Trades",
    "synonyms": [
      "roofer",
      "roofing",
      "shingles",
      "roof installation",
      "flashing"
    ]
  },
  "painting_and_drywall": {
    "label": "Painting & Drywall",
    "category": "Trades",
    "synonyms": [
      "painter",
      "painting",
      "drywall",
      "mudding",
      "taping",
      "interior painting",
      "exterior painting"
    ]
  },
  "masonry_and_bricklaying": {
    "label": "Masonry & Bricklaying",
    "category": "Trades",
    "synonyms": [
      "mason",
      "masonry",
      "bricklayer",
      "bricklaying",
      "stonework",
      "concrete"
    ]
  },
  "machining_and_tool_and_die": {
    "label": "Machining & Tool & Die",
    "category": "Trades",
    "synonyms": [
      "machinist",
      "cnc",
      "tool and die",
      "milling",
      "lathe",
      "metal turning"
    ]
  },
  "landscaping_and_gardening": {
    "label": "Landscaping & Gardening",
    "category": "Trades",
    "synonyms": [
      "landscaping",
      "landscaper",
      "gardener",
      "lawn care",
      "hardscaping",
      "groundskeeping"
    ]
  },
  "locksmithing": {
    "label": "Locksmithing",
    "category": "Trades",
    "synonyms": [
      "locksmith",
      "locksmithing",
      "keys",
      "door locks",
      "security hardware"
    ]
  },
  "nursing": {
    "label": "Nursing (RN / LPN)",
    "category": "Healthcare",
    "synonyms": [
      "nurse",
      "nursing",
      "registered nurse",
      "rn",
      "lpn",
      "licensed practical nurse",
      "patient care"
    ]
  },
  "physician_and_medical_doctor": {
    "label": "Physician & Medical Doctor",
    "category": "Healthcare",
    "synonyms": [
      "physician",
      "doctor",
      "medical doctor",
      "md",
      "family doctor",
      "general practitioner",
      "clinic"
    ]
  },
  "pharmacy_and_pharmacist": {
    "label": "Pharmacy & Pharmacist",
    "category": "Healthcare",
    "synonyms": [
      "pharmacist",
      "pharmacy",
      "pharmacy technician",
      "prescriptions",
      "dispensing"
    ]
  },
  "dental_care_and_hygiene": {
    "label": "Dental Care & Hygiene",
    "category": "Healthcare",
    "synonyms": [
      "dentist",
      "dental hygienist",
      "dental hygiene",
      "dental assistant",
      "teeth cleaning",
      "oral health"
    ]
  },
  "mental_health_counseling": {
    "label": "Mental Health Counseling",
    "category": "Healthcare",
    "synonyms": [
      "counseling",
      "counselor",
      "therapist",
      "psychotherapy",
      "mental health",
      "crisis intervention",
      "addiction"
    ]
  },
  "psychology_and_psychiatry": {
    "label": "Psychology & Psychiatry",
    "category": "Healthcare",
    "synonyms": [
      "psychologist",
      "psychiatrist",
      "psychology",
      "mental wellness",
      "behavioral health"
    ]
  },
  "social_work": {
    "label": "Social Work",
    "category": "Healthcare",
    "synonyms": [
      "social worker",
      "social work",
      "case worker",
      "child protection",
      "family services",
      "community social work"
    ]
  },
  "physiotherapy_and_physical_therapy": {
    "label": "Physiotherapy & Physical Therapy",
    "category": "Healthcare",
    "synonyms": [
      "physiotherapy",
      "physical therapy",
      "physiotherapist",
      "rehab",
      "exercise rehabilitation"
    ]
  },
  "occupational_therapy": {
    "label": "Occupational Therapy",
    "category": "Healthcare",
    "synonyms": [
      "occupational therapy",
      "occupational therapist",
      "ot",
      "adaptive equipment",
      "ergonomics"
    ]
  },
  "paramedic_and_ems": {
    "label": "Paramedic & EMS",
    "category": "Healthcare",
    "synonyms": [
      "paramedic",
      "emt",
      "emergency medical services",
      "first responder",
      "ambulance",
      "emergency rescue"
    ]
  },
  "caregiving_and_personal_support": {
    "label": "Caregiving & Personal Support (PSW)",
    "category": "Healthcare",
    "synonyms": [
      "caregiver",
      "caregiving",
      "psw",
      "personal support worker",
      "elderly care",
      "home support"
    ]
  },
  "medical_laboratory_and_phlebotomy": {
    "label": "Medical Laboratory & Phlebotomy",
    "category": "Healthcare",
    "synonyms": [
      "medical lab",
      "lab technician",
      "phlebotomist",
      "phlebotomy",
      "blood work",
      "specimen analysis"
    ]
  },
  "dietetics_and_nutrition": {
    "label": "Dietetics & Nutrition",
    "category": "Healthcare",
    "synonyms": [
      "dietitian",
      "nutritionist",
      "nutrition",
      "dietary planning",
      "healthy eating"
    ]
  },
  "optometry_and_optical_care": {
    "label": "Optometry & Optical Care",
    "category": "Healthcare",
    "synonyms": [
      "optometrist",
      "optician",
      "eye exam",
      "glasses",
      "contact lenses"
    ]
  },
  "veterinary_medicine_and_animal_care": {
    "label": "Veterinary Medicine & Animal Care",
    "category": "Healthcare",
    "synonyms": [
      "veterinarian",
      "vet",
      "vet tech",
      "veterinary technician",
      "animal clinic",
      "veterinary medicine"
    ]
  },
  "teaching_and_education": {
    "label": "Teaching & Education",
    "category": "Education",
    "synonyms": [
      "teacher",
      "teaching",
      "school teacher",
      "educator",
      "classroom management",
      "pedagogy"
    ]
  },
  "early_childhood_education": {
    "label": "Early Childhood Education (ECE)",
    "category": "Education",
    "synonyms": [
      "early childhood educator",
      "ece",
      "daycare",
      "preschool",
      "infant care",
      "kindergarten"
    ]
  },
  "special_education": {
    "label": "Special Education",
    "category": "Education",
    "synonyms": [
      "special education",
      "resource teacher",
      "learning support",
      "iep",
      "autism support"
    ]
  },
  "professor_and_academic_lecturer": {
    "label": "Professor & Academic Lecturer",
    "category": "Education",
    "synonyms": [
      "professor",
      "lecturer",
      "academic",
      "university instructor",
      "college faculty"
    ]
  },
  "tutoring_and_academic_coaching": {
    "label": "Tutoring & Academic Coaching",
    "category": "Education",
    "synonyms": [
      "tutor",
      "tutoring",
      "academic tutor",
      "homework help",
      "math tutoring",
      "reading tutor"
    ]
  },
  "esl_and_language_teaching": {
    "label": "ESL & Language Teaching",
    "category": "Education",
    "synonyms": [
      "esl",
      "english language teaching",
      "french teacher",
      "tesol",
      "tefl",
      "second language"
    ]
  },
  "childcare_and_babysitting": {
    "label": "Childcare & Babysitting",
    "category": "Education",
    "synonyms": [
      "childcare",
      "babysitter",
      "nanny",
      "au pair",
      "after school care",
      "child supervision"
    ]
  },
  "curriculum_development": {
    "label": "Curriculum Development",
    "category": "Education",
    "synonyms": [
      "curriculum development",
      "instructional design",
      "course development",
      "educational content"
    ]
  },
  "customer_service_and_client_care": {
    "label": "Customer Service & Client Care",
    "category": "Customer Service",
    "synonyms": [
      "customer service",
      "customer support",
      "client services",
      "customer care",
      "help desk support"
    ]
  },
  "retail_sales_and_cashier": {
    "label": "Retail Sales & Cashier",
    "category": "Customer Service",
    "synonyms": [
      "retail",
      "retail sales",
      "cashier",
      "store clerk",
      "sales associate",
      "checkout"
    ]
  },
  "retail_management": {
    "label": "Retail Management",
    "category": "Customer Service",
    "synonyms": [
      "store manager",
      "retail manager",
      "assistant store manager",
      "shift supervisor"
    ]
  },
  "sales_and_business_development": {
    "label": "Sales & Business Development",
    "category": "Customer Service",
    "synonyms": [
      "sales",
      "sales representative",
      "account executive",
      "b2b sales",
      "business development",
      "lead generation"
    ]
  },
  "real_estate_sales_and_realtor": {
    "label": "Real Estate Sales & Realtor",
    "category": "Customer Service",
    "synonyms": [
      "real estate",
      "realtor",
      "real estate agent",
      "property sales",
      "home buying"
    ]
  },
  "call_center_representative": {
    "label": "Call Center Representative",
    "category": "Customer Service",
    "synonyms": [
      "call center",
      "contact center",
      "customer support agent",
      "inbound support",
      "phone support"
    ]
  },
  "cooking_and_culinary_arts": {
    "label": "Cooking & Culinary Arts",
    "category": "Hospitality",
    "synonyms": [
      "cooking",
      "cook",
      "chef",
      "culinary",
      "line cook",
      "prep cook",
      "kitchen",
      "food preparation"
    ]
  },
  "baking_and_pastry_arts": {
    "label": "Baking & Pastry Arts",
    "category": "Hospitality",
    "synonyms": [
      "baker",
      "baking",
      "pastry chef",
      "bread baking",
      "cake decorator",
      "bakery"
    ]
  },
  "bartending_and_mixology": {
    "label": "Bartending & Mixology",
    "category": "Hospitality",
    "synonyms": [
      "bartender",
      "bartending",
      "mixologist",
      "cocktails",
      "bar service",
      "pub"
    ]
  },
  "barista_and_coffee_craft": {
    "label": "Barista & Coffee Craft",
    "category": "Hospitality",
    "synonyms": [
      "barista",
      "coffee",
      "espresso",
      "latte art",
      "cafe"
    ]
  },
  "food_serving_and_waitstaff": {
    "label": "Food Serving & Waitstaff",
    "category": "Hospitality",
    "synonyms": [
      "server",
      "waiter",
      "waitress",
      "food server",
      "waitstaff",
      "restaurant server",
      "busser"
    ]
  },
  "restaurant_and_food_service_management": {
    "label": "Restaurant & Food Service Management",
    "category": "Hospitality",
    "synonyms": [
      "restaurant manager",
      "kitchen manager",
      "food service manager",
      "maitre d"
    ]
  },
  "hotel_and_concierge_services": {
    "label": "Hotel & Concierge Services",
    "category": "Hospitality",
    "synonyms": [
      "hotel",
      "hotel front desk",
      "concierge",
      "guest services",
      "hotel reception"
    ]
  },
  "catering_and_event_dining": {
    "label": "Catering & Event Dining",
    "category": "Hospitality",
    "synonyms": [
      "catering",
      "caterer",
      "banquet",
      "event catering",
      "buffet service"
    ]
  },
  "office_administration": {
    "label": "Office Administration",
    "category": "Admin",
    "synonyms": [
      "office admin",
      "office administrator",
      "office manager",
      "administrative coordinator"
    ]
  },
  "executive_and_personal_assistance": {
    "label": "Executive & Personal Assistance",
    "category": "Admin",
    "synonyms": [
      "executive assistant",
      "ea",
      "personal assistant",
      "calendar scheduling",
      "executive support"
    ]
  },
  "administrative_support": {
    "label": "Administrative Support",
    "category": "Admin",
    "synonyms": [
      "administrative assistant",
      "admin assistant",
      "clerical",
      "office clerk",
      "admin support"
    ]
  },
  "reception_and_front_desk": {
    "label": "Reception & Front Desk",
    "category": "Admin",
    "synonyms": [
      "receptionist",
      "front desk",
      "visitor management",
      "switchboard",
      "phone answering"
    ]
  },
  "data_entry_and_transcription": {
    "label": "Data Entry & Transcription",
    "category": "Admin",
    "synonyms": [
      "data entry",
      "data clerk",
      "typing",
      "transcription",
      "record keeping",
      "indexing"
    ]
  },
  "virtual_assistance": {
    "label": "Virtual Assistance",
    "category": "Admin",
    "synonyms": [
      "virtual assistant",
      "va",
      "remote assistant",
      "online admin"
    ]
  },
  "medical_office_administration": {
    "label": "Medical Office Administration",
    "category": "Admin",
    "synonyms": [
      "medical receptionist",
      "medical secretary",
      "moa",
      "medical billing",
      "patient intake"
    ]
  },
  "law_and_legal_practice": {
    "label": "Law & Legal Practice (Lawyer)",
    "category": "Legal",
    "synonyms": [
      "lawyer",
      "attorney",
      "counsel",
      "barrister",
      "solicitor",
      "legal advice",
      "litigation"
    ]
  },
  "paralegal_services": {
    "label": "Paralegal Services",
    "category": "Legal",
    "synonyms": [
      "paralegal",
      "legal researcher",
      "case files",
      "legal documentation",
      "court filings"
    ]
  },
  "compliance_and_regulatory_affairs": {
    "label": "Compliance & Regulatory Affairs",
    "category": "Legal",
    "synonyms": [
      "compliance",
      "regulatory compliance",
      "compliance manager",
      "ethics",
      "governance"
    ]
  },
  "contract_negotiation_and_review": {
    "label": "Contract Negotiation & Review",
    "category": "Legal",
    "synonyms": [
      "contract law",
      "contracts",
      "commercial agreements",
      "nda",
      "terms of service"
    ]
  },
  "public_policy_and_civic_affairs": {
    "label": "Public Policy & Civic Affairs",
    "category": "Legal",
    "synonyms": [
      "public policy",
      "policy analyst",
      "civic policy",
      "municipal government",
      "bylaws"
    ]
  },
  "graphic_design": {
    "label": "Graphic Design",
    "category": "Creative",
    "synonyms": [
      "graphic design",
      "graphic designer",
      "branding",
      "logo",
      "visual design",
      "photoshop",
      "illustrator"
    ]
  },
  "ui_ux_design": {
    "label": "UI / UX Design",
    "category": "Creative",
    "synonyms": [
      "ui design",
      "ux design",
      "user interface",
      "user experience",
      "product designer",
      "figma",
      "wireframes"
    ]
  },
  "photography": {
    "label": "Photography",
    "category": "Creative",
    "synonyms": [
      "photography",
      "photographer",
      "photo shooting",
      "portraits",
      "events photography",
      "lightroom"
    ]
  },
  "videography_and_filming": {
    "label": "Videography & Filming",
    "category": "Creative",
    "synonyms": [
      "videography",
      "videographer",
      "cameraman",
      "filming",
      "video shooting",
      "cinematography"
    ]
  },
  "video_editing": {
    "label": "Video Editing",
    "category": "Creative",
    "synonyms": [
      "video editing",
      "video editor",
      "premiere pro",
      "final cut",
      "davinci resolve",
      "video post production"
    ]
  },
  "animation_and_motion_graphics": {
    "label": "Animation & Motion Graphics",
    "category": "Creative",
    "synonyms": [
      "animator",
      "animation",
      "motion graphics",
      "after effects",
      "3d animation",
      "blender"
    ]
  },
  "audio_production_and_sound_engineering": {
    "label": "Audio Production & Sound Engineering",
    "category": "Creative",
    "synonyms": [
      "audio engineering",
      "sound engineer",
      "music producer",
      "sound recording",
      "audio editing"
    ]
  },
  "interior_design_and_decorating": {
    "label": "Interior Design & Decorating",
    "category": "Creative",
    "synonyms": [
      "interior design",
      "interior designer",
      "home staging",
      "decorating",
      "floor planning"
    ]
  },
  "writing_and_authoring": {
    "label": "Writing & Authoring",
    "category": "Creative",
    "synonyms": [
      "writing",
      "writer",
      "author",
      "creative writing",
      "storytelling",
      "novelist",
      "scriptwriting"
    ]
  },
  "social_media_marketing": {
    "label": "Social Media Marketing",
    "category": "Marketing",
    "synonyms": [
      "social media",
      "social media manager",
      "content creator",
      "instagram",
      "tiktok",
      "facebook",
      "linkedin"
    ]
  },
  "public_relations": {
    "label": "Public Relations (PR)",
    "category": "Marketing",
    "synonyms": [
      "public relations",
      "pr",
      "media relations",
      "press release",
      "spokesperson",
      "publicity"
    ]
  },
  "copywriting_and_content_creation": {
    "label": "Copywriting & Content Creation",
    "category": "Marketing",
    "synonyms": [
      "copywriting",
      "copywriter",
      "content writing",
      "blogging",
      "article writing"
    ]
  },
  "technical_writing": {
    "label": "Technical Writing",
    "category": "Marketing",
    "synonyms": [
      "technical writing",
      "technical writer",
      "manuals",
      "documentation",
      "api docs",
      "user guides"
    ]
  },
  "search_engine_optimization": {
    "label": "Search Engine Optimization (SEO)",
    "category": "Marketing",
    "synonyms": [
      "seo",
      "sem",
      "search engine optimization",
      "google rankings",
      "organic search"
    ]
  },
  "email_marketing": {
    "label": "Email Marketing",
    "category": "Marketing",
    "synonyms": [
      "email marketing",
      "mailchimp",
      "newsletters",
      "email campaigns",
      "subscriber lists"
    ]
  },
  "journalism_and_news_reporting": {
    "label": "Journalism & News Reporting",
    "category": "Marketing",
    "synonyms": [
      "journalism",
      "journalist",
      "reporter",
      "news reporting",
      "investigative reporting"
    ]
  },
  "event_planning_and_coordination": {
    "label": "Event Planning & Coordination",
    "category": "Marketing",
    "synonyms": [
      "event planning",
      "event coordinator",
      "event planner",
      "conference planner",
      "meetup organizer"
    ]
  },
  "commercial_truck_driving_class": {
    "label": "Commercial Truck Driving (CDL / Class 1)",
    "category": "Transportation",
    "synonyms": [
      "truck driver",
      "cdl",
      "class 1",
      "trucking",
      "long haul driver",
      "freight"
    ]
  },
  "delivery_and_courier_driving": {
    "label": "Delivery & Courier Driving",
    "category": "Transportation",
    "synonyms": [
      "delivery driver",
      "courier",
      "package delivery",
      "parcel delivery",
      "route driver"
    ]
  },
  "public_transit_and_bus_driving": {
    "label": "Public Transit & Bus Driving",
    "category": "Transportation",
    "synonyms": [
      "transit driver",
      "bus driver",
      "public transit",
      "school bus driver",
      "city bus"
    ]
  },
  "warehouse_operations_and_forklift": {
    "label": "Warehouse Operations & Forklift",
    "category": "Transportation",
    "synonyms": [
      "warehouse",
      "forklift",
      "forklift operator",
      "picker",
      "packer",
      "pallet jack"
    ]
  },
  "shipping_and_receiving": {
    "label": "Shipping & Receiving",
    "category": "Transportation",
    "synonyms": [
      "shipping and receiving",
      "shipping clerk",
      "receiving clerk",
      "logistics clerk"
    ]
  },
  "dispatching_and_fleet_coordination": {
    "label": "Dispatching & Fleet Coordination",
    "category": "Transportation",
    "synonyms": [
      "dispatcher",
      "dispatching",
      "fleet coordinator",
      "freight dispatcher"
    ]
  },
  "community_outreach": {
    "label": "Community Outreach",
    "category": "Community",
    "synonyms": [
      "community outreach",
      "outreach",
      "community engagement",
      "neighborhood liaison",
      "public consultation"
    ]
  },
  "community_organizing_and_advocacy": {
    "label": "Community Organizing & Advocacy",
    "category": "Community",
    "synonyms": [
      "community organizing",
      "grassroots organizing",
      "advocacy",
      "activism",
      "community activist"
    ]
  },
  "volunteer_coordination": {
    "label": "Volunteer Coordination",
    "category": "Community",
    "synonyms": [
      "volunteer coordinator",
      "volunteer management",
      "volunteer recruiter",
      "volunteer supervisor"
    ]
  },
  "grant_writing_and_fundraising": {
    "label": "Grant Writing & Fundraising",
    "category": "Community",
    "synonyms": [
      "grant writing",
      "grant writer",
      "fundraising",
      "fundraiser",
      "donor relations",
      "capital campaigns"
    ]
  },
  "nonprofit_governance_and_leadership": {
    "label": "Nonprofit Governance & Leadership",
    "category": "Community",
    "synonyms": [
      "nonprofit",
      "board member",
      "board of directors",
      "charity management",
      "nonprofit leadership"
    ]
  },
  "poverty_reduction_and_housing_support": {
    "label": "Poverty Reduction & Housing Support",
    "category": "Community",
    "synonyms": [
      "poverty reduction",
      "housing support",
      "homeless shelter",
      "housing first",
      "tenant rights"
    ]
  },
  "food_security_and_food_bank_support": {
    "label": "Food Security & Food Bank Support",
    "category": "Community",
    "synonyms": [
      "food security",
      "food bank",
      "soup kitchen",
      "community meals",
      "community garden"
    ]
  },
  "youth_mentorship_and_programming": {
    "label": "Youth Mentorship & Programming",
    "category": "Community",
    "synonyms": [
      "youth mentor",
      "youth worker",
      "after school program",
      "boys and girls club",
      "teen mentorship"
    ]
  },
  "environmental_and_climate_action": {
    "label": "Environmental & Climate Action",
    "category": "Community",
    "synonyms": [
      "environmental action",
      "climate change",
      "sustainability",
      "conservation",
      "clean energy",
      "bay of fundy"
    ]
  },
  "equity_and_inclusion": {
    "label": "Diversity, Equity & Inclusion (DEI)",
    "category": "Community",
    "synonyms": [
      "dei",
      "diversity equity inclusion",
      "cultural competency",
      "anti-racism",
      "accessibility"
    ]
  },
  "digital_literacy_tutoring": {
    "label": "Digital Literacy Tutoring",
    "category": "Community",
    "synonyms": [
      "digital literacy",
      "computer tutor",
      "teaching computers",
      "tech training seniors"
    ]
  },
  "security_guarding_and_protection": {
    "label": "Security Guarding & Protection",
    "category": "Public Safety",
    "synonyms": [
      "security guard",
      "security officer",
      "loss prevention",
      "patrol",
      "building security"
    ]
  },
  "firefighting_and_fire_safety": {
    "label": "Firefighting & Fire Safety",
    "category": "Public Safety",
    "synonyms": [
      "firefighter",
      "fire service",
      "fire prevention",
      "fire safety",
      "rescue"
    ]
  },
  "policing_and_law_enforcement": {
    "label": "Policing & Law Enforcement",
    "category": "Public Safety",
    "synonyms": [
      "police",
      "police officer",
      "law enforcement",
      "constable",
      "patrol officer"
    ]
  },
  "emergency_dispatch": {
    "label": "Emergency Dispatch (911)",
    "category": "Public Safety",
    "synonyms": [
      "911 dispatcher",
      "emergency dispatcher",
      "call taker",
      "first responder dispatch"
    ]
  },
  "workplace_health_and_safety": {
    "label": "Workplace Health & Safety (OHS)",
    "category": "Public Safety",
    "synonyms": [
      "health and safety",
      "ohs",
      "whmis",
      "safety officer",
      "safety inspection"
    ]
  },
  "personal_training_and_fitness": {
    "label": "Personal Training & Fitness",
    "category": "Recreation",
    "synonyms": [
      "personal trainer",
      "fitness instructor",
      "fitness coach",
      "gym trainer",
      "weightlifting"
    ]
  },
  "yoga_and_mindfulness_instruction": {
    "label": "Yoga & Mindfulness Instruction",
    "category": "Recreation",
    "synonyms": [
      "yoga",
      "yoga teacher",
      "yoga instructor",
      "mindfulness",
      "pilates",
      "meditation"
    ]
  },
  "sports_coaching": {
    "label": "Sports Coaching",
    "category": "Recreation",
    "synonyms": [
      "sports coach",
      "coach",
      "soccer coach",
      "hockey coach",
      "basketball coach",
      "athletic trainer"
    ]
  },
  "lifeguarding_and_swim_instruction": {
    "label": "Lifeguarding & Swim Instruction",
    "category": "Recreation",
    "synonyms": [
      "lifeguard",
      "swim instructor",
      "swimming lessons",
      "water safety",
      "pool guard"
    ]
  },
  "camp_and_recreation_coordination": {
    "label": "Camp & Recreation Coordination",
    "category": "Recreation",
    "synonyms": [
      "camp counselor",
      "recreation coordinator",
      "activity coordinator",
      "community recreation"
    ]
  },
  "civil_and_structural_engineering": {
    "label": "Civil & Structural Engineering",
    "category": "Engineering",
    "synonyms": [
      "civil engineer",
      "civil engineering",
      "structural engineer",
      "infrastructure design",
      "roads",
      "bridges"
    ]
  },
  "mechanical_engineering": {
    "label": "Mechanical Engineering",
    "category": "Engineering",
    "synonyms": [
      "mechanical engineer",
      "mechanical engineering",
      "cad design",
      "hvac engineering",
      "machinery"
    ]
  },
  "electrical_engineering": {
    "label": "Electrical Engineering",
    "category": "Engineering",
    "synonyms": [
      "electrical engineer",
      "electrical engineering",
      "circuit design",
      "power systems",
      "electronics engineering"
    ]
  },
  "architecture_and_building_design": {
    "label": "Architecture & Building Design",
    "category": "Engineering",
    "synonyms": [
      "architect",
      "architecture",
      "building designer",
      "revit",
      "blueprints",
      "drafting"
    ]
  },
  "biology_and_environmental_science": {
    "label": "Biology & Environmental Science",
    "category": "Science",
    "synonyms": [
      "biologist",
      "biology",
      "environmental science",
      "ecology",
      "wildlife",
      "marine biology"
    ]
  },
  "chemistry_and_lab_science": {
    "label": "Chemistry & Lab Science",
    "category": "Science",
    "synonyms": [
      "chemist",
      "chemistry",
      "chemical analysis",
      "lab tech",
      "materials testing"
    ]
  },
  "agriculture_and_farming": {
    "label": "Agriculture & Farming",
    "category": "Agriculture",
    "synonyms": [
      "farming",
      "farmer",
      "agriculture",
      "crop production",
      "livestock",
      "farm work"
    ]
  },
  "forestry_and_arboriculture": {
    "label": "Forestry & Arboriculture",
    "category": "Agriculture",
    "synonyms": [
      "forestry",
      "forester",
      "arborist",
      "tree care",
      "timber",
      "woodlands"
    ]
  },
  "communication": {
    "label": "Communication",
    "category": "Universal",
    "synonyms": [
      "communication",
      "effective communication",
      "public speaking",
      "written communication",
      "interpersonal"
    ]
  },
  "problem_solving": {
    "label": "Problem Solving",
    "category": "Universal",
    "synonyms": [
      "problem solving",
      "troubleshooting",
      "critical thinking",
      "analytical thinking",
      "decision making"
    ]
  },
  "team_collaboration": {
    "label": "Team Collaboration",
    "category": "Universal",
    "synonyms": [
      "team collaboration",
      "teamwork",
      "team player",
      "collaborative",
      "group facilitation"
    ]
  },
  "customer_empathy_and_care": {
    "label": "Customer Empathy & Care",
    "category": "Universal",
    "synonyms": [
      "customer empathy",
      "empathy",
      "compassion",
      "active listening",
      "people skills"
    ]
  },
  "time_management_and_organization": {
    "label": "Time Management & Organization",
    "category": "Universal",
    "synonyms": [
      "time management",
      "organization",
      "multitasking",
      "prioritization",
      "detail-oriented"
    ]
  },
  "adaptability_and_flexibility": {
    "label": "Adaptability & Flexibility",
    "category": "Universal",
    "synonyms": [
      "adaptability",
      "flexibility",
      "quick learner",
      "resilience",
      "open mindedness"
    ]
  }
};

/**
 * Parses free text (bio, resume) and returns matched skill labels.
 */
export function parseSkillsFromText(text) {
  if (!text || typeof text !== "string") return [];

  const cleanText = " " + text.toLowerCase().replace(/[^a-z0-9+#_]/g, " ") + " ";
  const matched = new Set();

  for (const [key, item] of Object.entries(SKILL_TAXONOMY)) {
    const keyClean = " " + key.replace(/_/g, " ") + " ";
    const labelClean = " " + item.label.toLowerCase() + " ";

    if (cleanText.includes(keyClean) || cleanText.includes(labelClean)) {
      matched.add(item.label);
      continue;
    }

    for (const syn of item.synonyms) {
      if (cleanText.includes(" " + syn.toLowerCase() + " ")) {
        matched.add(item.label);
        break;
      }
    }
  }

  return Array.from(matched);
}

/**
 * Searches the skill taxonomy by query.
 * Matches on label, category, and all synonyms with smart prefix scoring.
 */
export function searchSkills(query) {
  if (!query || query.trim() === "") return [];
  const q = query.toLowerCase().trim();

  const results = [];
  const seen = new Set();

  for (const [key, item] of Object.entries(SKILL_TAXONOMY)) {
    const matchesLabel = item.label.toLowerCase().includes(q);
    const matchesCategory = item.category.toLowerCase().includes(q);
    const matchesSynonym = item.synonyms.some((s) => s.toLowerCase().includes(q));

    if (matchesLabel || matchesCategory || matchesSynonym) {
      if (!seen.has(item.label)) {
        seen.add(item.label);
        results.push({
          id: key,
          label: item.label,
          category: item.category,
        });
      }
    }
  }

  // Sort: direct label startsWith first, then alphabetical
  results.sort((a, b) => {
    const aStarts = a.label.toLowerCase().startsWith(q) ? 0 : 1;
    const bStarts = b.label.toLowerCase().startsWith(q) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;
    return a.label.localeCompare(b.label);
  });

  return results;
}
