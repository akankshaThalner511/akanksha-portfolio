// All portfolio content in one place.

export const profile = {
  name: "Akanksha Thalner",
  firstName: "Akanksha",
  lastName: "Thalner",
  role: "Java Full-Stack Developer",
  location: "Hyderabad, India",
  tagline:
    "Building efficient, scalable and user-friendly applications with clean code and innovative solutions.",
  resume: "/Akanksha_Thalner_Full_Stack_Developer_Resume.pdf",
  email: "akankshathalner@gmail.com",
  phone: "+91 9156070849",
  phoneHref: "tel:+919156070849",
  linkedin: "https://www.linkedin.com/in/akanksha-java-se/",
  linkedinHandle: "akanksha-java-se",
  github: "https://github.com/akankshaThalner511",
  githubHandle: "akankshaThalner511",
  youtube: "https://www.youtube.com/@AkankshaThalner",
  youtubeHandle: "@AkankshaThalner",
  maps: "https://www.google.com/maps/place/Hyderabad,+Telangana/",
  openTo: ["Java Developer", "Spring Boot Backend Developer", "Full Stack Developer", "Software Developer"],
};

export const heroFocus = ["Java", "Spring Boot", "Microservices", "REST APIs", "MySQL", "React JS"];

export const about = {
  title: "Java Full Stack Developer focused on building scalable backend solutions.",
  paragraphs: [
    "Hi, I am Akanksha Thalner, a passionate Java Full Stack Developer with strong interest in backend development, Spring Boot, REST APIs, Microservices, and database-driven applications.",
    "I enjoy solving real-world problems through clean code, structured architecture, and practical project experience. My focus is to build reliable, maintainable, and scalable applications that create real business value.",
    "I am continuously learning new technologies, improving my problem-solving ability, and growing as a developer who can adapt, collaborate, and contribute effectively in professional teams.",
  ],
  highlights: [
    { icon: "code", title: "Backend Development", text: "Building secure, scalable APIs with Java, Spring Boot, REST architecture, and clean layered design." },
    { icon: "layers", title: "Microservices Mindset", text: "Comfortable working with modular services, API communication, business logic, and maintainable backend flows." },
    { icon: "database", title: "Database Driven", text: "Hands-on with MySQL, SQL workflows, data modelling basics, and performance-focused backend development." },
    { icon: "trending", title: "Continuous Learner", text: "Always improving through real projects, debugging, new technologies, and practical problem-solving." },
  ],
};

export const experiences = [
  {
    type: "Current Position",
    role: "Software Engineer",
    company: "Verticross India Private Limited",
    location: "Hyderabad, India",
    period: "Jan 2026 – Present",
    current: true,
    tag: "Live Enterprise Work",
    summary:
      "Working on real-time College Management System and Transport Automation modules with backend-focused Java Spring Boot development.",
    points: [
      "Developing Spring Boot REST APIs, MySQL workflows, backend validation, and module-level business logic.",
      "Contributing to CMS and Transport Automation modules including authentication, role-based access, students, staff, and operational workflows.",
      "Improving React-based UI pages, API integration flows, responsive layouts, and production-ready frontend behavior.",
      "Working with Git, Maven, debugging, testing flows, and team collaboration in real-time development.",
    ],
    tech: ["Java", "Spring Boot", "Microservices", "REST APIs", "MySQL", "React JS", "Git", "Maven"],
  },
  {
    type: "Earlier Role",
    role: "Trainee Engineer",
    company: "Verticross India Private Limited",
    location: "Hyderabad, India",
    period: "Sep 2025 – Dec 2025",
    tag: "Enterprise Training",
    summary:
      "Completed hands-on enterprise training while learning real project structure, code quality, debugging, and scalable development practices.",
    points: [
      "Strengthened Core Java, Spring Boot, REST APIs, SQL, Git, Maven, and Agile development practices.",
      "Understood enterprise application structure, reusable components, backend flows, and deployment basics.",
      "Worked on practical scenarios involving frontend-backend integration and clean implementation patterns.",
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "SQL", "Git", "Maven", "Agile"],
  },
  {
    type: "Internship",
    role: "Java Developer Trainee",
    company: "HulkHire Tech",
    location: "Hyderabad, India",
    period: "Jun 2025 – Aug 2025",
    tag: "Payment Integration",
    summary:
      "Worked on a secure payment integration system using Spring Boot microservices, Redis, MySQL, API security, and testing.",
    points: [
      "Built validation workflows using Redis Cache and secured APIs using HmacSHA256 and RSA-based logic.",
      "Integrated Trustly Deposit API with payment tracking, error handling, and transaction integrity checks.",
      "Wrote JUnit and Mockito tests to improve reliability and maintain better code coverage.",
    ],
    tech: ["Java", "Spring Boot", "Microservices", "Redis", "MySQL", "Postman", "JUnit", "Mockito", "AWS"],
  },
  {
    type: "Previous Experience",
    role: "Associate Software Engineer",
    company: "Bhasaka Technologies",
    location: "Hyderabad, India",
    period: "Sep 2024 – Feb 2025",
    tag: "Enterprise Web Apps",
    summary:
      "Contributed to enterprise web application development with backend support, API optimization, AEM components, and Agile delivery.",
    points: [
      "Created AEM components, templates, dialogs, and content structures for enterprise-level pages.",
      "Worked on REST API improvements and backend support for application workflows.",
      "Collaborated in Agile sprints using Jira for task tracking, issue resolution, and timely delivery.",
    ],
    tech: ["Java", "AEM", "REST APIs", "Servlets", "Jira", "Swagger", "Maven"],
  },
];

// Each project has a `demo`: either a recorded `video`, or animated `scenes`
// that play automatically like a short product video (see Demo.jsx).
export const projects = [
  {
    title: "Smart Campus — College Management System",
    short: "College ERP",
    status: "Live enterprise project",
    live: true,
    category: "Enterprise Automation",
    description:
      "Working on a college management platform for students, faculty, admissions, attendance, fees and transport automation — with authentication, role-based access, and web + mobile app integration.",
    stack: ["Java", "Spring Boot", "MySQL", "REST APIs", "React JS", "Flutter"],
    points: [
      "Student, faculty, admissions, and academic module workflows",
      "Role-based access control and authentication support",
      "Transport automation module with routes, vehicles and live operations",
      "Backend API development with frontend and mobile integration",
    ],
    demo: {
      url: "campus-erp / dashboard",
      accent: "#a78bfa",
      scenes: [
        { kind: "dashboard", caption: "Admin dashboard · live campus stats", title: "Campus overview",
          nav: ["Dashboard", "Students", "Faculty", "Attendance", "Fees", "Transport"],
          stats: [["Students", "2,480"], ["Faculty", "146"], ["Attendance", "94%"], ["Fees collected", "₹1.2Cr"]],
          bars: [62, 78, 54, 88, 70, 95, 81],
          rows: [["BCA · 2nd year", "Attendance marked", "Done"], ["Admissions 2026", "142 new applications", "Review"], ["Route 7 · Bus", "On time · 18 students", "Live"]] },
        { kind: "login", caption: "Role-based login · Admin / Faculty / Student", app: "Smart Campus", roles: ["Admin", "Faculty", "Student"], user: "admin@college.edu" },
        { kind: "flow", caption: "Transport automation · route tracking", title: "Route 7 — Morning pickup",
          nodes: ["Depot", "Stop A", "Stop B", "Stop C", "Campus"], badge: "Arrived · 08:52" },
      ],
    },
  },
  {
    title: "MOMS — Medical Observation & Management System",
    short: "MOMS",
    status: "Microservices platform",
    category: "Healthcare · Microservices",
    description:
      "A multi-hospital healthcare platform built as Spring Boot microservices — tenants, hospitals, departments, staff, patients, appointments, pharmacy, laboratory, billing and audit — behind an API gateway with JWT-based RBAC.",
    stack: ["Java 17", "Spring Boot", "Spring Cloud", "Eureka", "API Gateway", "PostgreSQL", "Redis", "Flyway", "Docker"],
    points: [
      "20+ independently deployable business services in a Maven monorepo",
      "Auth service with JWT, BCrypt, dynamic roles, permissions and scoped assignments",
      "OAuth2 resource-server validation, correlation IDs and structured logging in every service",
      "PostgreSQL database per service with Flyway migrations, Docker Compose and Postman collection",
    ],
    demo: {
      url: "moms / api-gateway",
      accent: "#22d3ee",
      scenes: [
        { kind: "flow", caption: "Request flow · Gateway → Auth → Services", title: "GET /api/appointments/v1",
          nodes: ["Client", "API Gateway", "Auth · JWT", "Appointment", "PostgreSQL"], badge: "200 OK · 38 ms" },
        { kind: "services", caption: "20+ microservices registered in Eureka", title: "Service registry",
          items: ["auth", "tenant", "hospital", "department", "administration", "patients", "appointments", "treatment", "medicine", "pharmacy", "laboratory", "radiology", "admission", "billing", "records", "inventory", "notification", "reporting", "audit", "integration"] },
        { kind: "dashboard", caption: "Hospital operations view", title: "City Care Hospital",
          nav: ["Overview", "Patients", "Appointments", "Pharmacy", "Lab", "Billing"],
          stats: [["Beds occupied", "312"], ["OPD today", "1,084"], ["Lab orders", "426"], ["Pharmacy", "98%"]],
          bars: [45, 60, 72, 66, 84, 77, 90],
          rows: [["Cardiology · OPD", "Queue: 14", "Live"], ["Lab · CBC", "Result verified", "Done"], ["Ward 3B", "2 discharges", "Review"]] },
      ],
    },
  },
  {
    title: "Swastya — MOMS Admin Portal",
    short: "Swastya",
    status: "React admin portal",
    category: "Secure Admin UI",
    description:
      "The React administration portal for MOMS: staff onboarding, module access, profile self-service and a modern sign-in with OTP, a QR first-login link and device biometrics (passkeys).",
    stack: ["React 19", "Vite", "React Router", "TanStack Query", "Axios", "WebAuthn / Passkeys", "QR code"],
    points: [
      "First-login flow: OTP → one-time QR setup link → password + passkey on the phone",
      "Sign in with password, OTP or device biometric (Face ID, fingerprint, Windows Hello)",
      "Staff creation, staff detail and module-access (RBAC) management screens",
      "Protected routes, auth context and token storage with modular API layer",
    ],
    demo: {
      url: "swastya / sign-in",
      accent: "#4ade80",
      scenes: [
        { kind: "login", caption: "Sign in · password, OTP or biometric", app: "Swastya", roles: ["Password", "OTP", "Biometric"], user: "admin@swastya.health", otp: true },
        { kind: "qr", caption: "First login · scan QR, set passkey on phone", title: "Finish setup on your phone" },
        { kind: "dashboard", caption: "Staff & module access management", title: "Administration",
          nav: ["Dashboard", "Staff", "Access", "Security", "Profile"],
          stats: [["Active staff", "248"], ["Pending invites", "12"], ["Modules", "20"], ["Passkeys", "186"]],
          bars: [30, 46, 58, 64, 70, 82, 88],
          rows: [["Dr. A. Rao", "Cardiology · Doctor", "Done"], ["S. Khan", "Pharmacy · Staff", "Review"], ["M. Iyer", "Lab · Technician", "Live"]] },
      ],
    },
  },
  {
    title: "MDMS — Meter Data Management System",
    short: "MDMS",
    status: "Enterprise utility product",
    category: "Energy · Smart Meters",
    description:
      "An enterprise platform for electricity utilities that collects smart-meter data, validates it, and turns it into dashboards, load curves, outage insights and billing-ready reports.",
    stack: ["Java", "Spring Boot", "REST APIs", "SQL", "Dashboards", "Role-based access"],
    points: [
      "Automated meter data collection and integration with head-end systems",
      "Validation, estimation and editing (VEE) to keep readings accurate",
      "Dashboards for communication status, load curves and exceptional scenarios",
      "Outage, revenue-protection and energy reports with role-based access",
    ],
    demo: {
      url: "mdms / load-curve",
      accent: "#fbbf24",
      scenes: [
        { kind: "chart", caption: "Live load curve · previous day (MW)", title: "Load curve",
          kpis: [["Communicating", "96.4%"], ["Peak load", "412 MW"], ["Alerts", "7"]] },
        { kind: "dashboard", caption: "Device summary · meter communication", title: "Device summary",
          nav: ["Dashboard", "Live status", "360° view", "VEE", "Reports", "Users"],
          stats: [["Meters online", "18,240"], ["Today comm.", "96%"], ["Outages", "3"], ["VEE checks", "1.2L"]],
          bars: [88, 91, 86, 94, 96, 92, 97],
          rows: [["Feeder F-112", "Low power factor", "Review"], ["DT-4471", "Restored after 10 min", "Done"], ["Zone North", "All nodes reporting", "Live"]] },
      ],
    },
  },
  {
    title: "Unfold — Knowledge Experience Website",
    short: "Unfold",
    status: "Live website",
    live: true,
    category: "Frontend · Motion design",
    description:
      "A premium, animated learning website: Bento categories, story gallery, guided journey, daily pick, knowledge map, tools lab, quizzes and a personal learning dashboard — responsive from 320px phones to 4K screens.",
    stack: ["React 18", "Vite", "CSS animations", "IntersectionObserver", "localStorage", "Netlify"],
    points: [
      "Scroll-reveal, parallax hero, cursor spotlight, count-up stats and reduced-motion support",
      "Reader with focus mode, text-to-speech, highlights and a 3-question quiz per article",
      "Audited on 11 screen sizes — phones, landscape, tablets, laptops and 2560px monitors",
      "Deployed on Netlify",
    ],
    liveUrl: "https://unfold-akanksha.netlify.app",
    demo: { url: "unfold-akanksha.netlify.app", accent: "#e8a888", video: "/demos/unfold-demo.webm", poster: "/demos/unfold-poster.jpg" },
  },
  {
    title: "Core Payment Integration System",
    short: "Payments",
    status: "GitHub project",
    link: "https://github.com/akankshaThalner511/Payment-Integration-System",
    category: "Secure Payment System",
    description:
      "Contributed to developing a secure and scalable payment integration system using Java Spring Boot in a microservices architecture.",
    stack: ["Java", "Spring Boot", "Microservices", "Redis", "AWS", "MySQL", "JUnit", "Mockito"],
    points: [
      "Designed validation framework for payment request processing",
      "Implemented HmacSHA256 and RSA-based security workflows",
      "Integrated Trustly Deposit API and transaction tracking",
      "Added error handling, testing, and reliability improvements",
    ],
    demo: {
      url: "payments / deposit",
      accent: "#818cf8",
      scenes: [
        { kind: "flow", caption: "Deposit flow · signed & validated end-to-end", title: "POST /payments/deposit",
          nodes: ["Customer", "Merchant", "Validation · Redis", "Trustly", "Bank"], badge: "Status: SUCCESS" },
        { kind: "api", caption: "HmacSHA256-signed request → tracked response", method: "POST", path: "/api/v1/payments/deposit",
          request: ['{', '  "orderId": "ORD-10482",', '  "amount": 2500.00,', '  "currency": "EUR",', '  "signature": "hmac-sha256:9f2c…"', '}'],
          response: ['{', '  "paymentId": "PAY-77310",', '  "status": "INITIATED",', '  "redirectUrl": "https://…/trustly"', '}'], code: "201 Created" },
      ],
    },
  },
  {
    title: "Book Store Web Application",
    short: "Book Store",
    status: "GitHub project",
    link: "https://github.com/akankshaThalner511/bookstoreApp",
    category: "Full Stack Application",
    description:
      "Developed a full-stack bookstore application with secure and efficient CRUD operations using Java, Spring Boot, JPA, H2, and REST APIs.",
    stack: ["Java", "Spring Boot", "JPA", "H2", "REST APIs", "Swagger"],
    points: [
      "Implemented layered architecture with controller, service, and repository layers",
      "Created book management APIs for add, update, view, and delete operations",
      "Integrated Swagger for API documentation and testing",
      "Used H2 database for lightweight development and validation",
    ],
    demo: {
      url: "bookstore / swagger-ui",
      accent: "#f472b6",
      scenes: [
        { kind: "api", caption: "Swagger UI · create a book", method: "POST", path: "/api/books",
          request: ['{', '  "title": "Clean Code",', '  "author": "Robert C. Martin",', '  "price": 499', '}'],
          response: ['{', '  "id": 21,', '  "title": "Clean Code",', '  "available": true', '}'], code: "201 Created" },
        { kind: "code", caption: "Layered design · controller → service → repository", file: "BookController.java",
          lines: ['@RestController', '@RequestMapping("/api/books")', 'public class BookController {', '  private final BookService service;', '', '  @PostMapping', '  public ResponseEntity<Book> create(@RequestBody Book b) {', '    return ResponseEntity.status(201).body(service.save(b));', '  }', '}'] },
      ],
    },
  },
];

export const youtube = {
  channel: "https://www.youtube.com/@AkankshaThalner",
  intro: "I explain Spring Boot and payment-integration concepts step by step — from a first REST API to microservices and a real payment status system.",
  videos: [
    { id: "LI492gpj6Yk", title: "Spring Boot Demo 5: Payment Status System — Internal View Coded", length: "33:28" },
    { id: "WJH34tea0xY", title: "Spring Boot Demo 4: End-to-end integration flow w.r.t Trustly", length: "46:32" },
    { id: "tAkIswboyLE", title: "Spring Boot Demo 3: Why we need to develop a Payment Integration System", length: "25:19" },
    { id: "6Wvm0W-mI9M", title: "Spring Boot Demo 2: Microservices Architecture & Principles", length: "1:18:00" },
    { id: "-KPL9DvBwMg", title: "Spring Boot Demo 1: Create a basic Spring Boot app with a simple REST API", length: "1:00:00" },
  ],
};

const icon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;
export const skillGroups = [
  { title: "Languages", items: [["Java", icon("java/java-original.svg")], ["C", icon("c/c-original.svg")], ["HTML", icon("html5/html5-original.svg")], ["CSS", icon("css3/css3-original.svg")], ["JavaScript", icon("javascript/javascript-original.svg")]] },
  { title: "Frameworks & Libraries", items: [["Spring Boot", icon("spring/spring-original.svg")], ["JPA / Hibernate", icon("hibernate/hibernate-original.svg")], ["Spring Security"], ["JUnit"], ["Mockito"]] },
  { title: "Databases", items: [["MySQL", icon("mysql/mysql-original.svg")], ["Redis", icon("redis/redis-original.svg")], ["H2 Database"]] },
  { title: "Tools & Platforms", items: [["Git", icon("git/git-original.svg")], ["GitHub", icon("github/github-original.svg")], ["Bitbucket", icon("bitbucket/bitbucket-original.svg")], ["Maven", icon("maven/maven-original.svg")], ["Jira", icon("jira/jira-original.svg")], ["Postman", icon("postman/postman-original.svg")], ["Swagger", icon("swagger/swagger-original.svg")], ["AWS Basic"], ["AEM"]] },
  { title: "Soft Skills", items: [["Problem-Solving"], ["Team Collaboration"], ["Mentoring"], ["Time Management"]] },
];

export const education = {
  degree: "BCA — Bachelor of Computer Application",
  institute: "Dr. A.G.D. Bendale Mahila Mahavidyalaya, Jalgaon",
  year: "2020 – 2023",
  cgpa: "9.31",
  highlight:
    "Built a strong academic foundation in programming, databases, web technologies, logical thinking, and software development fundamentals.",
};

export const training = {
  title: "Java Full Stack Training Program",
  institute: "Naresh I Technologies",
  location: "Ameerpet, Hyderabad, India",
  link: "https://nareshit.com/",
  details:
    "Completed practical training in Core Java, Spring Boot, backend development, SQL, web technologies, and full-stack project implementation.",
};

export const achievements = [
  { title: "Problem-Solving Competition", event: "PINNACLE 2022", details: "Cleared all three rounds of a Java coding contest, showing logical thinking and problem-solving ability." },
  { title: "Quiz Competition", event: "KnowaTech 2022", details: "Advanced through group and individual rounds in C and Java Web Tech quiz competition." },
  { title: "Academic Excellence", event: "3rd Year, 2nd Semester", details: "Secured 9.71/10 CGPA, reflecting dedication, consistency, and strong academic performance." },
];
