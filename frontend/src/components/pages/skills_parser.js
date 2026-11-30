/**
 * Civic Tech Saint John (CTSJ) - Unified Skills & Occupations Directory
 * Combines all technical programming languages, frameworks, developer tools,
 * data & AI stacks, alongside hundreds of career paths, skilled trades,
 * consulting, accounting, personal care, and community leadership roles.
 */

export const SKILL_CATEGORIES = [
  "Admin",
  "Agriculture",
  "Civic",
  "Cloud",
  "Comm",
  "Community",
  "Creative",
  "Customer Service",
  "Data",
  "Design",
  "Dev",
  "Education",
  "Engineering",
  "Finance",
  "Hardware",
  "Healthcare",
  "Hospitality",
  "Legal",
  "Management",
  "Marketing",
  "Ops",
  "Personal Care",
  "Public Safety",
  "Recreation",
  "Science",
  "Tech",
  "Trades",
  "Transportation",
  "Universal"
];

export const SKILL_TAXONOMY = {
  "project_management": {
    "label": "Project Management",
    "category": "Management",
    "synonyms": [
      "scope management",
      "agile project management",
      "prince2",
      "deliverables",
      "project manager",
      "gantt",
      "project planning",
      "wbs",
      "roadmapping",
      "work breakdown structure",
      "pm",
      "capm",
      "project management",
      "pmp"
    ]
  },
  "agile_scrum": {
    "label": "Agile & Scrum Methodology",
    "category": "Management",
    "synonyms": [
      "agile",
      "scrum",
      "scrum master",
      "csm",
      "psm",
      "sprint planning",
      "retrospectives",
      "standups",
      "backlog grooming",
      "user stories",
      "velocity"
    ]
  },
  "product_management": {
    "label": "Product Management",
    "category": "Management",
    "synonyms": [
      "product strategy",
      "mvp",
      "product manager",
      "product management",
      "market fit",
      "product roadmap",
      "pm",
      "product owner",
      "cpo",
      "feature prioritization"
    ]
  },
  "program_management": {
    "label": "Program Management",
    "category": "Management",
    "synonyms": [
      "cross functional leadership",
      "pgmp",
      "program management",
      "program manager",
      "portfolio management"
    ]
  },
  "business_analysis": {
    "label": "Business Analysis (BA)",
    "category": "Management",
    "synonyms": [
      "business analyst",
      "functional specifications",
      "ba",
      "business analysis",
      "cbap",
      "feasibility study",
      "gap analysis",
      "requirements analysis",
      "requirements gathering"
    ]
  },
  "process_mapping": {
    "label": "Process Mapping & Optimization",
    "category": "Management",
    "synonyms": [
      "process mapping",
      "process optimization",
      "workflow design",
      "bpmn",
      "lean",
      "six sigma",
      "continuous improvement",
      "standard operating procedures",
      "sop"
    ]
  },
  "change_management": {
    "label": "Change Management",
    "category": "Management",
    "synonyms": [
      "prosci",
      "adoption strategy",
      "adkar",
      "organizational transformation",
      "change management"
    ]
  },
  "risk_management": {
    "label": "Risk Management",
    "category": "Management",
    "synonyms": [
      "compliance risk",
      "hazard identification",
      "risk mitigation",
      "risk management",
      "risk assessment"
    ]
  },
  "stakeholder_management": {
    "label": "Stakeholder Management",
    "category": "Management",
    "synonyms": [
      "stakeholder management",
      "stakeholder engagement",
      "client relations",
      "partner management",
      "relationship building"
    ]
  },
  "okrs_kpis": {
    "label": "OKRs & KPI Management",
    "category": "Management",
    "synonyms": [
      "okr",
      "okrs",
      "kpi",
      "kpis",
      "performance metrics",
      "goal setting",
      "scorecards"
    ]
  },
  "jira_confluence": {
    "label": "Jira & Confluence",
    "category": "Management",
    "synonyms": [
      "jira",
      "confluence",
      "atlassian",
      "issue tracking",
      "agile boards",
      "bug tracking"
    ]
  },
  "asana_trello_monday": {
    "label": "Asana / Trello / Monday.com",
    "category": "Management",
    "synonyms": [
      "asana",
      "trello",
      "monday.com",
      "clickup",
      "notion",
      "airtable",
      "basecamp",
      "wrike"
    ]
  },
  "strategic_planning": {
    "label": "Strategic Planning",
    "category": "Management",
    "synonyms": [
      "strategic planning",
      "strategy",
      "swot analysis",
      "business planning",
      "executive advisory"
    ]
  },
  "react": {
    "label": "React",
    "category": "Dev",
    "synonyms": [
      "react",
      "react.js",
      "reactjs",
      "jsx",
      "tsx",
      "redux",
      "zustand",
      "react hooks",
      "frontend dev"
    ]
  },
  "nextjs": {
    "label": "Next.js",
    "category": "Dev",
    "synonyms": [
      "next.js",
      "nextjs",
      "ssr",
      "server components",
      "fullstack react"
    ]
  },
  "javascript": {
    "label": "JavaScript",
    "category": "Dev",
    "synonyms": [
      "javascript",
      "js",
      "ecmascript",
      "es6",
      "vanilla js"
    ]
  },
  "typescript": {
    "label": "TypeScript",
    "category": "Dev",
    "synonyms": [
      "typescript",
      "ts",
      "type-safe"
    ]
  },
  "html_css": {
    "label": "HTML5 & CSS3",
    "category": "Dev",
    "synonyms": [
      "html",
      "html5",
      "css",
      "css3",
      "sass",
      "scss",
      "flexbox",
      "css grid",
      "responsive design"
    ]
  },
  "tailwind_css": {
    "label": "Tailwind CSS",
    "category": "Dev",
    "synonyms": [
      "tailwind",
      "tailwindcss",
      "utility css"
    ]
  },
  "vue": {
    "label": "Vue.js",
    "category": "Dev",
    "synonyms": [
      "vue",
      "vue.js",
      "vuejs",
      "vue3",
      "nuxt",
      "nuxtjs",
      "pinia"
    ]
  },
  "angular": {
    "label": "Angular",
    "category": "Dev",
    "synonyms": [
      "angular",
      "angularjs",
      "rxjs",
      "ngrx"
    ]
  },
  "svelte": {
    "label": "Svelte / SvelteKit",
    "category": "Dev",
    "synonyms": [
      "svelte",
      "sveltekit",
      "svelte.js"
    ]
  },
  "nodejs": {
    "label": "Node.js & Express",
    "category": "Dev",
    "synonyms": [
      "node",
      "nodejs",
      "node.js",
      "express",
      "express.js",
      "nestjs",
      "fastify",
      "koa"
    ]
  },
  "python": {
    "label": "Python",
    "category": "Dev",
    "synonyms": [
      "python",
      "python3",
      "py"
    ]
  },
  "python_web": {
    "label": "Django & FastAPI & Flask",
    "category": "Dev",
    "synonyms": [
      "django",
      "fastapi",
      "flask",
      "pydantic",
      "sqlalchemy",
      "celery"
    ]
  },
  "php": {
    "label": "PHP & Laravel",
    "category": "Dev",
    "synonyms": [
      "php",
      "laravel",
      "symfony",
      "codeigniter"
    ]
  },
  "wordpress": {
    "label": "WordPress & CMS",
    "category": "Dev",
    "synonyms": [
      "wordpress",
      "wp",
      "woocommerce",
      "drupal",
      "joomla",
      "cms",
      "ghost",
      "strapi"
    ]
  },
  "csharp_dotnet": {
    "label": "C# / .NET",
    "category": "Dev",
    "synonyms": [
      "c#",
      "csharp",
      ".net",
      "dotnet",
      "asp.net",
      ".net core",
      "entity framework"
    ]
  },
  "java_spring": {
    "label": "Java & Spring Boot",
    "category": "Dev",
    "synonyms": [
      "java",
      "spring",
      "spring boot",
      "hibernate",
      "maven",
      "gradle",
      "jvm"
    ]
  },
  "golang": {
    "label": "Go (Golang)",
    "category": "Dev",
    "synonyms": [
      "go",
      "golang",
      "goroutines"
    ]
  },
  "rust": {
    "label": "Rust",
    "category": "Dev",
    "synonyms": [
      "rust",
      "cargo",
      "wasm",
      "webassembly"
    ]
  },
  "c_cpp": {
    "label": "C & C++",
    "category": "Dev",
    "synonyms": [
      "c",
      "c++",
      "cpp",
      "systems programming",
      "embedded c"
    ]
  },
  "ruby_rails": {
    "label": "Ruby on Rails",
    "category": "Dev",
    "synonyms": [
      "ruby",
      "rails",
      "ror"
    ]
  },
  "rest_api": {
    "label": "RESTful API Design",
    "category": "Dev",
    "synonyms": [
      "rest",
      "rest api",
      "apis",
      "json api",
      "swagger",
      "openapi",
      "postman"
    ]
  },
  "graphql": {
    "label": "GraphQL",
    "category": "Dev",
    "synonyms": [
      "graphql",
      "apollo",
      "relay",
      "schema design"
    ]
  },
  "microservices": {
    "label": "Microservices Architecture",
    "category": "Dev",
    "synonyms": [
      "microservices",
      "event driven",
      "service mesh",
      "message broker",
      "rabbitmq",
      "kafka"
    ]
  },
  "web_accessibility": {
    "label": "Web Accessibility (WCAG / a11y)",
    "category": "Dev",
    "synonyms": [
      "accessibility",
      "a11y",
      "wcag",
      "screen readers",
      "inclusive design",
      "aria",
      "section 508"
    ]
  },
  "software_testing_qa": {
    "label": "Software Testing & QA",
    "category": "Dev",
    "synonyms": [
      "qa",
      "testing",
      "quality assurance",
      "unit testing",
      "jest",
      "cypress",
      "playwright",
      "selenium",
      "integration testing",
      "e2e"
    ]
  },
  "mobile_react_native": {
    "label": "React Native & Expo",
    "category": "Dev",
    "synonyms": [
      "react native",
      "react-native",
      "expo",
      "cross-platform mobile"
    ]
  },
  "mobile_flutter": {
    "label": "Flutter & Dart",
    "category": "Dev",
    "synonyms": [
      "flutter",
      "dart",
      "cross-platform mobile"
    ]
  },
  "mobile_ios": {
    "label": "iOS Development (Swift)",
    "category": "Dev",
    "synonyms": [
      "ios",
      "swift",
      "swiftui",
      "xcode",
      "apple dev",
      "uikit",
      "cocoapods"
    ]
  },
  "mobile_android": {
    "label": "Android Development (Kotlin)",
    "category": "Dev",
    "synonyms": [
      "android",
      "kotlin",
      "android studio",
      "jetpack compose",
      "gradle"
    ]
  },
  "sql_databases": {
    "label": "SQL & Relational Databases",
    "category": "Data",
    "synonyms": [
      "sql",
      "relational database",
      "rdbms",
      "database design",
      "normalization",
      "stored procedures"
    ]
  },
  "postgresql": {
    "label": "PostgreSQL",
    "category": "Data",
    "synonyms": [
      "postgresql",
      "postgres",
      "psql",
      "postgis",
      "pgadmin"
    ]
  },
  "mysql": {
    "label": "MySQL & MariaDB",
    "category": "Data",
    "synonyms": [
      "mysql",
      "mariadb",
      "innodb"
    ]
  },
  "mongodb_nosql": {
    "label": "MongoDB & NoSQL",
    "category": "Data",
    "synonyms": [
      "mongodb",
      "nosql",
      "document database",
      "mongoose",
      "dynamodb",
      "couchdb"
    ]
  },
  "firebase_firestore": {
    "label": "Firebase & Cloud Firestore",
    "category": "Data",
    "synonyms": [
      "firebase",
      "firestore",
      "cloud firestore",
      "firebase auth",
      "firebase rules",
      "cloud storage"
    ]
  },
  "redis_caching": {
    "label": "Redis & Caching",
    "category": "Data",
    "synonyms": [
      "redis",
      "memcached",
      "in-memory database",
      "pub/sub"
    ]
  },
  "data_engineering_etl": {
    "label": "Data Engineering & ETL",
    "category": "Data",
    "synonyms": [
      "data engineering",
      "etl",
      "data pipelines",
      "airflow",
      "dbt",
      "luigi",
      "data ingestion"
    ]
  },
  "data_warehousing": {
    "label": "Data Warehousing & BigQuery",
    "category": "Data",
    "synonyms": [
      "data warehouse",
      "bigquery",
      "snowflake",
      "redshift",
      "data lake",
      "synapse"
    ]
  },
  "spark_databricks": {
    "label": "Apache Spark & Databricks",
    "category": "Data",
    "synonyms": [
      "spark",
      "pyspark",
      "databricks",
      "hadoop",
      "big data",
      "distributed computing"
    ]
  },
  "data_analysis": {
    "label": "Data Analysis & Statistics",
    "category": "Data",
    "synonyms": [
      "analytics",
      "data cleaning",
      "statistics",
      "data analysis",
      "correlation",
      "business analyst data",
      "statistical modeling",
      "regression",
      "data insights",
      "data analyst",
      "hypothesis testing"
    ]
  },
  "pandas_numpy": {
    "label": "Python Data Science (Pandas / NumPy)",
    "category": "Data",
    "synonyms": [
      "pandas",
      "numpy",
      "scipy",
      "jupyter",
      "jupyter notebook",
      "matplotlib",
      "seaborn"
    ]
  },
  "ai_machine_learning": {
    "label": "Artificial Intelligence (AI) & ML",
    "category": "Data",
    "synonyms": [
      "ai",
      "machine learning",
      "ml",
      "supervised learning",
      "unsupervised learning",
      "predictive modeling",
      "random forest",
      "xgboost"
    ]
  },
  "deep_learning": {
    "label": "Deep Learning & Neural Networks",
    "category": "Data",
    "synonyms": [
      "deep learning",
      "neural networks",
      "pytorch",
      "tensorflow",
      "keras",
      "cnn",
      "rnn",
      "transformers"
    ]
  },
  "genai_llms": {
    "label": "Generative AI & LLMs",
    "category": "Data",
    "synonyms": [
      "llm",
      "large language models",
      "generative ai",
      "chatgpt",
      "openai",
      "gemini",
      "langchain",
      "rag",
      "retrieval augmented generation",
      "prompt engineering",
      "anthropic",
      "claude",
      "hugging face",
      "vector db",
      "pinecone",
      "chroma"
    ]
  },
  "nlp": {
    "label": "Natural Language Processing (NLP)",
    "category": "Data",
    "synonyms": [
      "nlp",
      "natural language processing",
      "text mining",
      "sentiment analysis",
      "spacy",
      "nltk",
      "bert",
      "tokenization"
    ]
  },
  "computer_vision": {
    "label": "Computer Vision",
    "category": "Data",
    "synonyms": [
      "ocr",
      "opencv",
      "image recognition",
      "object detection",
      "computer vision",
      "yolo"
    ]
  },
  "open_data_scraping": {
    "label": "Open Data & Web Scraping",
    "category": "Data",
    "synonyms": [
      "open data",
      "web scraping",
      "scraping",
      "civic data",
      "beautifulsoup",
      "selenium",
      "puppeteer",
      "census data",
      "statcan",
      "statistics canada"
    ]
  },
  "r_programming": {
    "label": "R Programming & Econometrics",
    "category": "Data",
    "synonyms": [
      "r",
      "rstudio",
      "ggplot2",
      "tidyverse",
      "econometrics",
      "biostatistics"
    ]
  },
  "gis_mapping": {
    "label": "GIS & Digital Mapping",
    "category": "Data",
    "synonyms": [
      "gis",
      "qgis",
      "arcgis",
      "mapping",
      "spatial",
      "geospatial",
      "cartography",
      "shapefiles",
      "geojson",
      "esri",
      "geopandas"
    ]
  },
  "interactive_maps": {
    "label": "Web Mapping (Leaflet / Mapbox)",
    "category": "Data",
    "synonyms": [
      "leaflet",
      "mapbox",
      "openlayers",
      "google maps api",
      "openstreetmap",
      "osm",
      "turf.js",
      "web maps"
    ]
  },
  "remote_sensing": {
    "label": "Remote Sensing & Satellite Imagery",
    "category": "Data",
    "synonyms": [
      "remote sensing",
      "satellite imagery",
      "lidar",
      "aerial photography",
      "sentinel",
      "landsat"
    ]
  },
  "bi_powerbi_tableau": {
    "label": "Business Intelligence (Power BI / Tableau)",
    "category": "Data",
    "synonyms": [
      "powerbi",
      "power bi",
      "tableau",
      "looker",
      "metabase",
      "dax",
      "power query",
      "kpi dashboards"
    ]
  },
  "data_visualization": {
    "label": "Data Visualization & Infographics",
    "category": "Data",
    "synonyms": [
      "data visualization",
      "dataviz",
      "d3.js",
      "chart.js",
      "infographics",
      "visual storytelling"
    ]
  },
  "excel_sheets": {
    "label": "Advanced Excel & Google Sheets",
    "category": "Data",
    "synonyms": [
      "excel",
      "google sheets",
      "spreadsheets",
      "pivot tables",
      "vlookup",
      "xlookup",
      "macros",
      "vba",
      "google apps script"
    ]
  },
  "cloud_aws": {
    "label": "Amazon Web Services (AWS)",
    "category": "Cloud",
    "synonyms": [
      "aws",
      "amazon web services",
      "ec2",
      "s3",
      "lambda",
      "rds",
      "cloudformation",
      "iam"
    ]
  },
  "cloud_gcp": {
    "label": "Google Cloud Platform (GCP)",
    "category": "Cloud",
    "synonyms": [
      "gcp",
      "google cloud",
      "google cloud platform",
      "cloud run",
      "app engine",
      "compute engine",
      "vertex ai"
    ]
  },
  "cloud_azure": {
    "label": "Microsoft Azure",
    "category": "Cloud",
    "synonyms": [
      "azure",
      "microsoft azure",
      "azure devops",
      "azure functions",
      "blob storage"
    ]
  },
  "docker_containers": {
    "label": "Docker & Containerization",
    "category": "Cloud",
    "synonyms": [
      "docker",
      "dockerfile",
      "docker compose",
      "containers",
      "containerization"
    ]
  },
  "kubernetes": {
    "label": "Kubernetes (K8s)",
    "category": "Cloud",
    "synonyms": [
      "kubernetes",
      "k8s",
      "helm",
      "pods",
      "ingress",
      "container orchestration"
    ]
  },
  "cicd_github_actions": {
    "label": "CI/CD & GitHub Actions",
    "category": "Cloud",
    "synonyms": [
      "ci/cd",
      "ci-cd",
      "github actions",
      "gitlab ci",
      "jenkins",
      "build pipelines",
      "deployment automation"
    ]
  },
  "git_github": {
    "label": "Git & Version Control",
    "category": "Cloud",
    "synonyms": [
      "git",
      "github",
      "gitlab",
      "bitbucket",
      "branching",
      "pull requests",
      "merge requests"
    ]
  },
  "terraform_iac": {
    "label": "Terraform & IaC",
    "category": "Cloud",
    "synonyms": [
      "terraform",
      "iac",
      "infrastructure as code",
      "ansible",
      "pulumi"
    ]
  },
  "linux_sysadmin": {
    "label": "Linux & System Administration",
    "category": "Cloud",
    "synonyms": [
      "linux",
      "ubuntu",
      "debian",
      "redhat",
      "centos",
      "unix",
      "sysadmin",
      "system administration",
      "bash",
      "shell scripting",
      "cron"
    ]
  },
  "cybersecurity": {
    "label": "Cybersecurity & InfoSec",
    "category": "Cloud",
    "synonyms": [
      "cybersecurity",
      "infosec",
      "information security",
      "penetration testing",
      "ethical hacking",
      "vulnerability assessment",
      "owasp",
      "network security",
      "firewalls",
      "zero trust"
    ]
  },
  "privacy_compliance": {
    "label": "Privacy, PIPEDA & CASL Compliance",
    "category": "Cloud",
    "synonyms": [
      "privacy",
      "pipeda",
      "casl",
      "gdpr",
      "data privacy",
      "consent management",
      "data governance",
      "hipaa"
    ]
  },
  "ui_ux_design": {
    "label": "UI / UX Design",
    "category": "Design",
    "synonyms": [
      "ui design",
      "user interface",
      "ui",
      "figma",
      "wireframes",
      "design thinking",
      "user journeys",
      "user experience",
      "ux design",
      "ui/ux",
      "ux",
      "product designer",
      "product design"
    ]
  },
  "figma": {
    "label": "Figma & FigJam",
    "category": "Design",
    "synonyms": [
      "figma",
      "figjam",
      "design systems",
      "auto-layout",
      "component libraries",
      "interactive prototypes"
    ]
  },
  "user_research": {
    "label": "User Research & Usability Testing",
    "category": "Design",
    "synonyms": [
      "user research",
      "usability testing",
      "user interviews",
      "personas",
      "user testing",
      "heuristics",
      "survey design"
    ]
  },
  "wireframing_prototyping": {
    "label": "Wireframing & Prototyping",
    "category": "Design",
    "synonyms": [
      "wireframing",
      "prototyping",
      "mockups",
      "balsamiq",
      "sketch",
      "invision",
      "adobe xd"
    ]
  },
  "graphic_design": {
    "label": "Graphic Design & Branding",
    "category": "Design",
    "synonyms": [
      "visual design",
      "graphic design",
      "branding",
      "logo",
      "typography",
      "photoshop",
      "illustrator",
      "vector art",
      "logo design",
      "graphic designer",
      "color theory",
      "brand identity"
    ]
  },
  "canva": {
    "label": "Canva",
    "category": "Design",
    "synonyms": [
      "canva",
      "social graphics",
      "posters",
      "flyers",
      "presentations"
    ]
  },
  "adobe_photoshop_illustrator": {
    "label": "Adobe Photoshop & Illustrator",
    "category": "Design",
    "synonyms": [
      "photoshop",
      "illustrator",
      "indesign",
      "adobe creative cloud",
      "adobe cc",
      "photo editing",
      "vector graphics"
    ]
  },
  "video_editing_production": {
    "label": "Video Production & Editing",
    "category": "Design",
    "synonyms": [
      "video editing",
      "premiere pro",
      "final cut",
      "davinci resolve",
      "videography",
      "video production",
      "youtube",
      "tiktok video",
      "reels"
    ]
  },
  "motion_graphics": {
    "label": "Motion Graphics & Animation",
    "category": "Design",
    "synonyms": [
      "motion graphics",
      "after effects",
      "animation",
      "lottie",
      "2d animation",
      "3d animation",
      "blender"
    ]
  },
  "photography": {
    "label": "Photography",
    "category": "Design",
    "synonyms": [
      "portraits",
      "lightroom",
      "headshots",
      "event photography",
      "photography",
      "photographer",
      "events photography",
      "photojournalism",
      "photo shooting"
    ]
  },
  "audio_podcasting": {
    "label": "Audio Engineering & Podcasting",
    "category": "Design",
    "synonyms": [
      "audio editing",
      "podcasting",
      "audacity",
      "pro tools",
      "sound design",
      "voiceover",
      "sound recording"
    ]
  },
  "civic_tech": {
    "label": "Civic Tech & Open Government",
    "category": "Civic",
    "synonyms": [
      "civic tech",
      "open government",
      "digital democracy",
      "civic innovation",
      "code for canada",
      "public interest tech",
      "smart cities"
    ]
  },
  "municipal_policy": {
    "label": "Public Policy & Municipal Affairs",
    "category": "Civic",
    "synonyms": [
      "public policy",
      "municipal affairs",
      "city hall",
      "city of saint john",
      "civic policy",
      "bylaws",
      "urban policy",
      "government relations"
    ]
  },
  "community_organizing": {
    "label": "Community Organizing & Advocacy",
    "category": "Civic",
    "synonyms": [
      "community organizing",
      "grassroots",
      "advocacy",
      "activism",
      "coalition building",
      "tenant rights",
      "community mobilization"
    ]
  },
  "urban_planning_transit": {
    "label": "Urban Planning & Transit",
    "category": "Civic",
    "synonyms": [
      "urban planning",
      "city planning",
      "transit",
      "public transit",
      "walkability",
      "bike infrastructure",
      "zoning",
      "active transportation"
    ]
  },
  "social_services_poverty": {
    "label": "Social Services & Poverty Reduction",
    "category": "Civic",
    "synonyms": [
      "social services",
      "social work",
      "human development council",
      "hdc",
      "poverty reduction",
      "living wage",
      "community support"
    ]
  },
  "housing_advocacy": {
    "label": "Affordable Housing & Homelessness",
    "category": "Civic",
    "synonyms": [
      "housing",
      "affordable housing",
      "homelessness",
      "shelters",
      "housing first",
      "tenant rights",
      "non-market housing"
    ]
  },
  "food_security": {
    "label": "Food Security & Community Food Hubs",
    "category": "Civic",
    "synonyms": [
      "food security",
      "food bank",
      "community food centres",
      "community gardens",
      "urban agriculture",
      "nutrition programs"
    ]
  },
  "environmental_climate": {
    "label": "Environmental Science & Climate Action",
    "category": "Civic",
    "synonyms": [
      "environmental",
      "sustainability",
      "climate change",
      "ecology",
      "waste reduction",
      "recycling",
      "green tech",
      "renewable energy",
      "coastal resilience",
      "bay of fundy"
    ]
  },
  "diversity_inclusion_dei": {
    "label": "Diversity, Equity & Inclusion (DEI)",
    "category": "Civic",
    "synonyms": [
      "dei",
      "diversity",
      "equity",
      "inclusion",
      "anti-racism",
      "2slgbtq+",
      "indigenous relations",
      "accessibility",
      "reconciliation"
    ]
  },
  "social_media_marketing": {
    "label": "Social Media & Digital Marketing",
    "category": "Comm",
    "synonyms": [
      "branding",
      "social media",
      "marketing",
      "tiktok",
      "newsletters",
      "instagram",
      "mailchimp",
      "seo",
      "content creation",
      "linkedin",
      "content creator",
      "facebook",
      "social media manager",
      "digital marketing"
    ]
  },
  "public_relations_media": {
    "label": "Public Relations (PR) & Media Relations",
    "category": "Comm",
    "synonyms": [
      "pr",
      "public relations",
      "media relations",
      "press release",
      "journalism",
      "communications",
      "spokesperson",
      "media kit"
    ]
  },
  "copywriting_content": {
    "label": "Copywriting & Content Strategy",
    "category": "Comm",
    "synonyms": [
      "copywriting",
      "content writing",
      "blogging",
      "editing",
      "proofreading",
      "content strategy",
      "brand voice",
      "creative writing"
    ]
  },
  "technical_writing": {
    "label": "Technical Writing & Documentation",
    "category": "Comm",
    "synonyms": [
      "developer documentation",
      "technical writing",
      "api docs",
      "markdown",
      "documentation",
      "manuals",
      "technical writer",
      "user guides",
      "readme"
    ]
  },
  "seo_sem": {
    "label": "SEO & Search Engine Marketing",
    "category": "Comm",
    "synonyms": [
      "seo",
      "sem",
      "search engine optimization",
      "google analytics",
      "ga4",
      "keyword research",
      "organic search"
    ]
  },
  "event_planning": {
    "label": "Event Planning & Logistics",
    "category": "Comm",
    "synonyms": [
      "event planning",
      "event coordination",
      "hackathons",
      "meetups",
      "conferences",
      "venue logistics",
      "catering",
      "hybrid events"
    ]
  },
  "grant_writing_fundraising": {
    "label": "Grant Writing & Fundraising",
    "category": "Ops",
    "synonyms": [
      "grant writing",
      "grants",
      "fundraising",
      "sponsorship",
      "donor relations",
      "proposals",
      "government funding",
      "community foundations",
      "capital campaigns"
    ]
  },
  "nonprofit_governance": {
    "label": "Nonprofit Governance & Board Leadership",
    "category": "Ops",
    "synonyms": [
      "governance",
      "board of directors",
      "nonprofit management",
      "bylaws",
      "board secretarial",
      "charity regulation",
      "cra charity"
    ]
  },
  "volunteer_management": {
    "label": "Volunteer Management & HR",
    "category": "Ops",
    "synonyms": [
      "volunteer management",
      "hr",
      "human resources",
      "recruitment",
      "onboarding",
      "member retention",
      "team building",
      "community engagement",
      "talent acquisition"
    ]
  },
  "accounting_budgeting": {
    "label": "Accounting & Bookkeeping",
    "category": "Ops",
    "synonyms": [
      "accounting",
      "bookkeeping",
      "finance",
      "budgeting",
      "financial reporting",
      "quickbooks",
      "financial planning",
      "invoicing",
      "cpa",
      "tax"
    ]
  },
  "legal_contracts": {
    "label": "Legal, Contracts & Licensing",
    "category": "Ops",
    "synonyms": [
      "legal",
      "law",
      "contracts",
      "terms of service",
      "intellectual property",
      "open source licensing",
      "mit license",
      "gpl",
      "nda",
      "compliance"
    ]
  },
  "workshop_facilitation": {
    "label": "Workshop Facilitation & Training",
    "category": "Ops",
    "synonyms": [
      "facilitation",
      "workshop facilitation",
      "training",
      "teaching",
      "mentoring",
      "digital literacy",
      "adult education",
      "webinars"
    ]
  },
  "public_speaking": {
    "label": "Public Speaking & Pitching",
    "category": "Ops",
    "synonyms": [
      "public speaking",
      "presentation",
      "presenting",
      "pitching",
      "keynote",
      "toastmasters",
      "storytelling"
    ]
  },
  "hardware_iot": {
    "label": "Hardware Prototyping & IoT",
    "category": "Hardware",
    "synonyms": [
      "hardware",
      "iot",
      "internet of things",
      "sensors",
      "embedded systems",
      "microcontrollers",
      "firmware"
    ]
  },
  "arduino_raspberry_pi": {
    "label": "Arduino & Raspberry Pi",
    "category": "Hardware",
    "synonyms": [
      "arduino",
      "raspberry pi",
      "esp32",
      "microbit",
      "single-board computers"
    ]
  },
  "three_d_printing_cad": {
    "label": "3D Printing & CAD Modeling",
    "category": "Hardware",
    "synonyms": [
      "3d printing",
      "cad",
      "computer aided design",
      "fusion 360",
      "solidworks",
      "blender 3d",
      "rapid prototyping"
    ]
  },
  "electronics_soldering": {
    "label": "Electronics & Soldering",
    "category": "Hardware",
    "synonyms": [
      "electronics",
      "soldering",
      "pcb design",
      "circuit design",
      "breadboard",
      "multimeter"
    ]
  },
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
