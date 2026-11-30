/**
 * Civic Tech Saint John (CTSJ) - Massive Skills & Domains Directory
 * Contains hundreds of curated skills across tech, data, design, management, operations, and civic impact,
 * plus custom user-entry support so *any* skill in the world can be added on the fly.
 */

export const SKILL_CATEGORIES = [
  "Management & Leadership",
  "Software & Web Dev",
  "Data & AI",
  "Design & Product",
  "Cloud & Security",
  "Community & Civic",
  "Communications & Media",
  "Operations & Finance",
  "Hardware & Makerspace",
];

export const SKILL_TAXONOMY = {
  // ==========================================
  // 1. PROJECT, PRODUCT & AGILE MANAGEMENT
  // ==========================================
  project_management: {
    label: "Project Management",
    category: "Management",
    synonyms: ["project management", "project manager", "pm", "pmp", "prince2", "capm", "roadmapping", "gantt", "wbs", "work breakdown structure", "deliverables", "project planning", "scope management"]
  },
  agile_scrum: {
    label: "Agile & Scrum Methodology",
    category: "Management",
    synonyms: ["agile", "scrum", "scrum master", "csm", "psm", "sprint planning", "retrospectives", "standups", "backlog grooming", "user stories", "velocity"]
  },
  product_management: {
    label: "Product Management",
    category: "Management",
    synonyms: ["product management", "product manager", "pm", "product owner", "cpo", "product strategy", "mvp", "product roadmap", "market fit", "feature prioritization"]
  },
  program_management: {
    label: "Program Management",
    category: "Management",
    synonyms: ["program management", "program manager", "pgmp", "cross functional leadership", "portfolio management"]
  },
  business_analysis: {
    label: "Business Analysis (BA)",
    category: "Management",
    synonyms: ["business analysis", "business analyst", "ba", "cbap", "requirements gathering", "functional specifications", "gap analysis", "feasibility study"]
  },
  process_mapping: {
    label: "Process Mapping & Optimization",
    category: "Management",
    synonyms: ["process mapping", "process optimization", "workflow design", "bpmn", "lean", "six sigma", "continuous improvement", "standard operating procedures", "sop"]
  },
  change_management: {
    label: "Change Management",
    category: "Management",
    synonyms: ["change management", "prosci", "adkar", "organizational transformation", "adoption strategy"]
  },
  risk_management: {
    label: "Risk Management",
    category: "Management",
    synonyms: ["risk management", "risk mitigation", "risk assessment", "compliance risk", "hazard identification"]
  },
  stakeholder_management: {
    label: "Stakeholder Management",
    category: "Management",
    synonyms: ["stakeholder management", "stakeholder engagement", "client relations", "partner management", "relationship building"]
  },
  okrs_kpis: {
    label: "OKRs & KPI Management",
    category: "Management",
    synonyms: ["okr", "okrs", "kpi", "kpis", "performance metrics", "goal setting", "scorecards"]
  },
  jira_confluence: {
    label: "Jira & Confluence",
    category: "Management",
    synonyms: ["jira", "confluence", "atlassian", "issue tracking", "agile boards", "bug tracking"]
  },
  asana_trello_monday: {
    label: "Asana / Trello / Monday.com",
    category: "Management",
    synonyms: ["asana", "trello", "monday.com", "clickup", "notion", "airtable", "basecamp", "wrike"]
  },
  strategic_planning: {
    label: "Strategic Planning",
    category: "Management",
    synonyms: ["strategic planning", "strategy", "swot analysis", "business planning", "executive advisory"]
  },

  // ==========================================
  // 2. SOFTWARE & WEB DEVELOPMENT
  // ==========================================
  react: {
    label: "React",
    category: "Dev",
    synonyms: ["react", "react.js", "reactjs", "jsx", "tsx", "redux", "zustand", "react hooks", "frontend dev"]
  },
  nextjs: {
    label: "Next.js",
    category: "Dev",
    synonyms: ["next.js", "nextjs", "ssr", "server components", "fullstack react"]
  },
  javascript: {
    label: "JavaScript",
    category: "Dev",
    synonyms: ["javascript", "js", "ecmascript", "es6", "vanilla js"]
  },
  typescript: {
    label: "TypeScript",
    category: "Dev",
    synonyms: ["typescript", "ts", "type-safe"]
  },
  html_css: {
    label: "HTML5 & CSS3",
    category: "Dev",
    synonyms: ["html", "html5", "css", "css3", "sass", "scss", "flexbox", "css grid", "responsive design"]
  },
  tailwind_css: {
    label: "Tailwind CSS",
    category: "Dev",
    synonyms: ["tailwind", "tailwindcss", "utility css"]
  },
  vue: {
    label: "Vue.js",
    category: "Dev",
    synonyms: ["vue", "vue.js", "vuejs", "vue3", "nuxt", "nuxtjs", "pinia"]
  },
  angular: {
    label: "Angular",
    category: "Dev",
    synonyms: ["angular", "angularjs", "rxjs", "ngrx"]
  },
  svelte: {
    label: "Svelte / SvelteKit",
    category: "Dev",
    synonyms: ["svelte", "sveltekit", "svelte.js"]
  },
  nodejs: {
    label: "Node.js & Express",
    category: "Dev",
    synonyms: ["node", "nodejs", "node.js", "express", "express.js", "nestjs", "fastify", "koa"]
  },
  python: {
    label: "Python",
    category: "Dev",
    synonyms: ["python", "python3", "py"]
  },
  python_web: {
    label: "Django & FastAPI & Flask",
    category: "Dev",
    synonyms: ["django", "fastapi", "flask", "pydantic", "sqlalchemy", "celery"]
  },
  php: {
    label: "PHP & Laravel",
    category: "Dev",
    synonyms: ["php", "laravel", "symfony", "codeigniter"]
  },
  wordpress: {
    label: "WordPress & CMS",
    category: "Dev",
    synonyms: ["wordpress", "wp", "woocommerce", "drupal", "joomla", "cms", "ghost", "strapi"]
  },
  csharp_dotnet: {
    label: "C# / .NET",
    category: "Dev",
    synonyms: ["c#", "csharp", ".net", "dotnet", "asp.net", ".net core", "entity framework"]
  },
  java_spring: {
    label: "Java & Spring Boot",
    category: "Dev",
    synonyms: ["java", "spring", "spring boot", "hibernate", "maven", "gradle", "jvm"]
  },
  golang: {
    label: "Go (Golang)",
    category: "Dev",
    synonyms: ["go", "golang", "goroutines"]
  },
  rust: {
    label: "Rust",
    category: "Dev",
    synonyms: ["rust", "cargo", "wasm", "webassembly"]
  },
  c_cpp: {
    label: "C & C++",
    category: "Dev",
    synonyms: ["c", "c++", "cpp", "systems programming", "embedded c"]
  },
  ruby_rails: {
    label: "Ruby on Rails",
    category: "Dev",
    synonyms: ["ruby", "rails", "ror"]
  },
  rest_api: {
    label: "RESTful API Design",
    category: "Dev",
    synonyms: ["rest", "rest api", "apis", "json api", "swagger", "openapi", "postman"]
  },
  graphql: {
    label: "GraphQL",
    category: "Dev",
    synonyms: ["graphql", "apollo", "relay", "schema design"]
  },
  microservices: {
    label: "Microservices Architecture",
    category: "Dev",
    synonyms: ["microservices", "event driven", "service mesh", "message broker", "rabbitmq", "kafka"]
  },
  web_accessibility: {
    label: "Web Accessibility (WCAG / a11y)",
    category: "Dev",
    synonyms: ["accessibility", "a11y", "wcag", "screen readers", "inclusive design", "aria", "section 508"]
  },
  software_testing_qa: {
    label: "Software Testing & QA",
    category: "Dev",
    synonyms: ["qa", "testing", "quality assurance", "unit testing", "jest", "cypress", "playwright", "selenium", "integration testing", "e2e"]
  },

  // ==========================================
  // 3. MOBILE DEVELOPMENT
  // ==========================================
  mobile_react_native: {
    label: "React Native & Expo",
    category: "Dev",
    synonyms: ["react native", "react-native", "expo", "cross-platform mobile"]
  },
  mobile_flutter: {
    label: "Flutter & Dart",
    category: "Dev",
    synonyms: ["flutter", "dart", "cross-platform mobile"]
  },
  mobile_ios: {
    label: "iOS Development (Swift)",
    category: "Dev",
    synonyms: ["ios", "swift", "swiftui", "xcode", "apple dev", "uikit", "cocoapods"]
  },
  mobile_android: {
    label: "Android Development (Kotlin)",
    category: "Dev",
    synonyms: ["android", "kotlin", "android studio", "jetpack compose", "gradle"]
  },

  // ==========================================
  // 4. DATABASES & DATA ENGINEERING
  // ==========================================
  sql_databases: {
    label: "SQL & Relational Databases",
    category: "Data",
    synonyms: ["sql", "relational database", "rdbms", "database design", "normalization", "stored procedures"]
  },
  postgresql: {
    label: "PostgreSQL",
    category: "Data",
    synonyms: ["postgresql", "postgres", "psql", "postgis", "pgadmin"]
  },
  mysql: {
    label: "MySQL & MariaDB",
    category: "Data",
    synonyms: ["mysql", "mariadb", "innodb"]
  },
  mongodb_nosql: {
    label: "MongoDB & NoSQL",
    category: "Data",
    synonyms: ["mongodb", "nosql", "document database", "mongoose", "dynamodb", "couchdb"]
  },
  firebase_firestore: {
    label: "Firebase & Cloud Firestore",
    category: "Data",
    synonyms: ["firebase", "firestore", "cloud firestore", "firebase auth", "firebase rules", "cloud storage"]
  },
  redis_caching: {
    label: "Redis & Caching",
    category: "Data",
    synonyms: ["redis", "memcached", "in-memory database", "pub/sub"]
  },
  data_engineering_etl: {
    label: "Data Engineering & ETL",
    category: "Data",
    synonyms: ["data engineering", "etl", "data pipelines", "airflow", "dbt", "luigi", "data ingestion"]
  },
  data_warehousing: {
    label: "Data Warehousing & BigQuery",
    category: "Data",
    synonyms: ["data warehouse", "bigquery", "snowflake", "redshift", "data lake", "synapse"]
  },
  spark_databricks: {
    label: "Apache Spark & Databricks",
    category: "Data",
    synonyms: ["spark", "pyspark", "databricks", "hadoop", "big data", "distributed computing"]
  },

  // ==========================================
  // 5. DATA SCIENCE, AI & MACHINE LEARNING
  // ==========================================
  data_analysis: {
    label: "Data Analysis & Statistics",
    category: "Data",
    synonyms: ["data analysis", "data analyst", "data cleaning", "analytics", "statistics", "statistical modeling", "correlation", "regression", "hypothesis testing"]
  },
  pandas_numpy: {
    label: "Python Data Science (Pandas / NumPy)",
    category: "Data",
    synonyms: ["pandas", "numpy", "scipy", "jupyter", "jupyter notebook", "matplotlib", "seaborn"]
  },
  ai_machine_learning: {
    label: "Artificial Intelligence (AI) & ML",
    category: "Data",
    synonyms: ["ai", "machine learning", "ml", "supervised learning", "unsupervised learning", "predictive modeling", "random forest", "xgboost"]
  },
  deep_learning: {
    label: "Deep Learning & Neural Networks",
    category: "Data",
    synonyms: ["deep learning", "neural networks", "pytorch", "tensorflow", "keras", "cnn", "rnn", "transformers"]
  },
  genai_llms: {
    label: "Generative AI & LLMs",
    category: "Data",
    synonyms: ["llm", "large language models", "generative ai", "chatgpt", "openai", "gemini", "langchain", "rag", "retrieval augmented generation", "prompt engineering", "anthropic", "claude", "hugging face", "vector db", "pinecone", "chroma"]
  },
  nlp: {
    label: "Natural Language Processing (NLP)",
    category: "Data",
    synonyms: ["nlp", "natural language processing", "text mining", "sentiment analysis", "spacy", "nltk", "bert", "tokenization"]
  },
  computer_vision: {
    label: "Computer Vision",
    category: "Data",
    synonyms: ["computer vision", "opencv", "image recognition", "object detection", "yolo", "ocr"]
  },
  open_data_scraping: {
    label: "Open Data & Web Scraping",
    category: "Data",
    synonyms: ["open data", "web scraping", "scraping", "civic data", "beautifulsoup", "selenium", "puppeteer", "census data", "statcan", "statistics canada"]
  },
  r_programming: {
    label: "R Programming & Econometrics",
    category: "Data",
    synonyms: ["r", "rstudio", "ggplot2", "tidyverse", "econometrics", "biostatistics"]
  },

  // ==========================================
  // 6. GIS & DIGITAL MAPPING
  // ==========================================
  gis_mapping: {
    label: "GIS & Digital Mapping",
    category: "Data",
    synonyms: ["gis", "qgis", "arcgis", "mapping", "spatial", "geospatial", "cartography", "shapefiles", "geojson", "esri", "geopandas"]
  },
  interactive_maps: {
    label: "Web Mapping (Leaflet / Mapbox)",
    category: "Data",
    synonyms: ["leaflet", "mapbox", "openlayers", "google maps api", "openstreetmap", "osm", "turf.js", "web maps"]
  },
  remote_sensing: {
    label: "Remote Sensing & Satellite Imagery",
    category: "Data",
    synonyms: ["remote sensing", "satellite imagery", "lidar", "aerial photography", "sentinel", "landsat"]
  },

  // ==========================================
  // 7. BI & DATA VISUALIZATION
  // ==========================================
  bi_powerbi_tableau: {
    label: "Business Intelligence (Power BI / Tableau)",
    category: "Data",
    synonyms: ["powerbi", "power bi", "tableau", "looker", "metabase", "dax", "power query", "kpi dashboards"]
  },
  data_visualization: {
    label: "Data Visualization & Infographics",
    category: "Data",
    synonyms: ["data visualization", "dataviz", "d3.js", "chart.js", "infographics", "visual storytelling"]
  },
  excel_sheets: {
    label: "Advanced Excel & Google Sheets",
    category: "Data",
    synonyms: ["excel", "google sheets", "spreadsheets", "pivot tables", "vlookup", "xlookup", "macros", "vba", "google apps script"]
  },

  // ==========================================
  // 8. CLOUD, DEVOPS & SECURITY
  // ==========================================
  cloud_aws: {
    label: "Amazon Web Services (AWS)",
    category: "Cloud",
    synonyms: ["aws", "amazon web services", "ec2", "s3", "lambda", "rds", "cloudformation", "iam"]
  },
  cloud_gcp: {
    label: "Google Cloud Platform (GCP)",
    category: "Cloud",
    synonyms: ["gcp", "google cloud", "google cloud platform", "cloud run", "app engine", "compute engine", "vertex ai"]
  },
  cloud_azure: {
    label: "Microsoft Azure",
    category: "Cloud",
    synonyms: ["azure", "microsoft azure", "azure devops", "azure functions", "blob storage"]
  },
  docker_containers: {
    label: "Docker & Containerization",
    category: "Cloud",
    synonyms: ["docker", "dockerfile", "docker compose", "containers", "containerization"]
  },
  kubernetes: {
    label: "Kubernetes (K8s)",
    category: "Cloud",
    synonyms: ["kubernetes", "k8s", "helm", "pods", "ingress", "container orchestration"]
  },
  cicd_github_actions: {
    label: "CI/CD & GitHub Actions",
    category: "Cloud",
    synonyms: ["ci/cd", "ci-cd", "github actions", "gitlab ci", "jenkins", "build pipelines", "deployment automation"]
  },
  git_github: {
    label: "Git & Version Control",
    category: "Cloud",
    synonyms: ["git", "github", "gitlab", "bitbucket", "branching", "pull requests", "merge requests"]
  },
  terraform_iac: {
    label: "Terraform & IaC",
    category: "Cloud",
    synonyms: ["terraform", "iac", "infrastructure as code", "ansible", "pulumi"]
  },
  linux_sysadmin: {
    label: "Linux & System Administration",
    category: "Cloud",
    synonyms: ["linux", "ubuntu", "debian", "redhat", "centos", "unix", "sysadmin", "system administration", "bash", "shell scripting", "cron"]
  },
  cybersecurity: {
    label: "Cybersecurity & InfoSec",
    category: "Cloud",
    synonyms: ["cybersecurity", "infosec", "information security", "penetration testing", "ethical hacking", "vulnerability assessment", "owasp", "network security", "firewalls", "zero trust"]
  },
  privacy_compliance: {
    label: "Privacy, PIPEDA & CASL Compliance",
    category: "Cloud",
    synonyms: ["privacy", "pipeda", "casl", "gdpr", "data privacy", "consent management", "data governance", "hipaa"]
  },

  // ==========================================
  // 9. DESIGN & CREATIVE MEDIA
  // ==========================================
  ui_ux_design: {
    label: "UI / UX Design",
    category: "Design",
    synonyms: ["ui", "ux", "ui/ux", "user interface", "user experience", "product design", "design thinking", "user journeys"]
  },
  figma: {
    label: "Figma & FigJam",
    category: "Design",
    synonyms: ["figma", "figjam", "design systems", "auto-layout", "component libraries", "interactive prototypes"]
  },
  user_research: {
    label: "User Research & Usability Testing",
    category: "Design",
    synonyms: ["user research", "usability testing", "user interviews", "personas", "user testing", "heuristics", "survey design"]
  },
  wireframing_prototyping: {
    label: "Wireframing & Prototyping",
    category: "Design",
    synonyms: ["wireframing", "prototyping", "mockups", "balsamiq", "sketch", "invision", "adobe xd"]
  },
  graphic_design: {
    label: "Graphic Design & Branding",
    category: "Design",
    synonyms: ["graphic design", "branding", "brand identity", "logo design", "typography", "color theory", "vector art"]
  },
  canva: {
    label: "Canva",
    category: "Design",
    synonyms: ["canva", "social graphics", "posters", "flyers", "presentations"]
  },
  adobe_photoshop_illustrator: {
    label: "Adobe Photoshop & Illustrator",
    category: "Design",
    synonyms: ["photoshop", "illustrator", "indesign", "adobe creative cloud", "adobe cc", "photo editing", "vector graphics"]
  },
  video_editing_production: {
    label: "Video Production & Editing",
    category: "Design",
    synonyms: ["video editing", "premiere pro", "final cut", "davinci resolve", "videography", "video production", "youtube", "tiktok video", "reels"]
  },
  motion_graphics: {
    label: "Motion Graphics & Animation",
    category: "Design",
    synonyms: ["motion graphics", "after effects", "animation", "lottie", "2d animation", "3d animation", "blender"]
  },
  photography: {
    label: "Photography",
    category: "Design",
    synonyms: ["photography", "photojournalism", "headshots", "event photography", "lightroom"]
  },
  audio_podcasting: {
    label: "Audio Engineering & Podcasting",
    category: "Design",
    synonyms: ["audio editing", "podcasting", "audacity", "pro tools", "sound design", "voiceover", "sound recording"]
  },

  // ==========================================
  // 10. CIVIC TECH, POLICY & COMMUNITY
  // ==========================================
  civic_tech: {
    label: "Civic Tech & Open Government",
    category: "Civic",
    synonyms: ["civic tech", "open government", "digital democracy", "civic innovation", "code for canada", "public interest tech", "smart cities"]
  },
  municipal_policy: {
    label: "Public Policy & Municipal Affairs",
    category: "Civic",
    synonyms: ["public policy", "municipal affairs", "city hall", "city of saint john", "civic policy", "bylaws", "urban policy", "government relations"]
  },
  community_organizing: {
    label: "Community Organizing & Advocacy",
    category: "Civic",
    synonyms: ["community organizing", "grassroots", "advocacy", "activism", "coalition building", "tenant rights", "community mobilization"]
  },
  urban_planning_transit: {
    label: "Urban Planning & Transit",
    category: "Civic",
    synonyms: ["urban planning", "city planning", "transit", "public transit", "walkability", "bike infrastructure", "zoning", "active transportation"]
  },
  social_services_poverty: {
    label: "Social Services & Poverty Reduction",
    category: "Civic",
    synonyms: ["social services", "social work", "human development council", "hdc", "poverty reduction", "living wage", "community support"]
  },
  housing_advocacy: {
    label: "Affordable Housing & Homelessness",
    category: "Civic",
    synonyms: ["housing", "affordable housing", "homelessness", "shelters", "housing first", "tenant rights", "non-market housing"]
  },
  food_security: {
    label: "Food Security & Community Food Hubs",
    category: "Civic",
    synonyms: ["food security", "food bank", "community food centres", "community gardens", "urban agriculture", "nutrition programs"]
  },
  environmental_climate: {
    label: "Environmental Science & Climate Action",
    category: "Civic",
    synonyms: ["environmental", "sustainability", "climate change", "ecology", "waste reduction", "recycling", "green tech", "renewable energy", "coastal resilience", "bay of fundy"]
  },
  diversity_inclusion_dei: {
    label: "Diversity, Equity & Inclusion (DEI)",
    category: "Civic",
    synonyms: ["dei", "diversity", "equity", "inclusion", "anti-racism", "2slgbtq+", "indigenous relations", "accessibility", "reconciliation"]
  },

  // ==========================================
  // 11. COMMUNICATIONS & MARKETING
  // ==========================================
  social_media_marketing: {
    label: "Social Media & Digital Marketing",
    category: "Comm",
    synonyms: ["social media", "marketing", "content creation", "instagram", "linkedin", "facebook", "tiktok", "digital marketing", "seo", "branding", "newsletters", "mailchimp"]
  },
  public_relations_media: {
    label: "Public Relations (PR) & Media Relations",
    category: "Comm",
    synonyms: ["pr", "public relations", "media relations", "press release", "journalism", "communications", "spokesperson", "media kit"]
  },
  copywriting_content: {
    label: "Copywriting & Content Strategy",
    category: "Comm",
    synonyms: ["copywriting", "content writing", "blogging", "editing", "proofreading", "content strategy", "brand voice", "creative writing"]
  },
  technical_writing: {
    label: "Technical Writing & Documentation",
    category: "Comm",
    synonyms: ["technical writing", "documentation", "api docs", "user guides", "developer documentation", "readme", "markdown"]
  },
  seo_sem: {
    label: "SEO & Search Engine Marketing",
    category: "Comm",
    synonyms: ["seo", "sem", "search engine optimization", "google analytics", "ga4", "keyword research", "organic search"]
  },
  event_planning: {
    label: "Event Planning & Logistics",
    category: "Comm",
    synonyms: ["event planning", "event coordination", "hackathons", "meetups", "conferences", "venue logistics", "catering", "hybrid events"]
  },

  // ==========================================
  // 12. OPERATIONS, FUNDRAISING & GOVERNANCE
  // ==========================================
  grant_writing_fundraising: {
    label: "Grant Writing & Fundraising",
    category: "Ops",
    synonyms: ["grant writing", "grants", "fundraising", "sponsorship", "donor relations", "proposals", "government funding", "community foundations", "capital campaigns"]
  },
  nonprofit_governance: {
    label: "Nonprofit Governance & Board Leadership",
    category: "Ops",
    synonyms: ["governance", "board of directors", "nonprofit management", "bylaws", "board secretarial", "charity regulation", "cra charity"]
  },
  volunteer_management: {
    label: "Volunteer Management & HR",
    category: "Ops",
    synonyms: ["volunteer management", "hr", "human resources", "recruitment", "onboarding", "member retention", "team building", "community engagement", "talent acquisition"]
  },
  accounting_budgeting: {
    label: "Accounting & Bookkeeping",
    category: "Ops",
    synonyms: ["accounting", "bookkeeping", "finance", "budgeting", "financial reporting", "quickbooks", "financial planning", "invoicing", "cpa", "tax"]
  },
  legal_contracts: {
    label: "Legal, Contracts & Licensing",
    category: "Ops",
    synonyms: ["legal", "law", "contracts", "terms of service", "intellectual property", "open source licensing", "mit license", "gpl", "nda", "compliance"]
  },
  workshop_facilitation: {
    label: "Workshop Facilitation & Training",
    category: "Ops",
    synonyms: ["facilitation", "workshop facilitation", "training", "teaching", "mentoring", "digital literacy", "adult education", "webinars"]
  },
  public_speaking: {
    label: "Public Speaking & Pitching",
    category: "Ops",
    synonyms: ["public speaking", "presentation", "presenting", "pitching", "keynote", "toastmasters", "storytelling"]
  },

  // ==========================================
  // 13. HARDWARE & MAKERSPACE
  // ==========================================
  hardware_iot: {
    label: "Hardware Prototyping & IoT",
    category: "Hardware",
    synonyms: ["hardware", "iot", "internet of things", "sensors", "embedded systems", "microcontrollers", "firmware"]
  },
  arduino_raspberry_pi: {
    label: "Arduino & Raspberry Pi",
    category: "Hardware",
    synonyms: ["arduino", "raspberry pi", "esp32", "microbit", "single-board computers"]
  },
  three_d_printing_cad: {
    label: "3D Printing & CAD Modeling",
    category: "Hardware",
    synonyms: ["3d printing", "cad", "computer aided design", "fusion 360", "solidworks", "blender 3d", "rapid prototyping"]
  },
  electronics_soldering: {
    label: "Electronics & Soldering",
    category: "Hardware",
    synonyms: ["electronics", "soldering", "pcb design", "circuit design", "breadboard", "multimeter"]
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

  // Sort: direct label startsWith first, then label includes, then alphabetical
  results.sort((a, b) => {
    const aStarts = a.label.toLowerCase().startsWith(q) ? 0 : 1;
    const bStarts = b.label.toLowerCase().startsWith(q) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;
    return a.label.localeCompare(b.label);
  });

  return results;
}
