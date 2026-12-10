export enum SkillNames {
  JAVA = "java",
  PYTHON = "python",
  JAVASCRIPT = "javascript",
  TYPESCRIPT = "typescript",
  SPRING = "spring",
  REACT = "react",
  NODE = "node",
  EXPRESS = "express",
  FASTAPI = "fastapi",
  MARIADB = "mariadb",
  MONGODB = "mongodb",
  MYSQL = "mysql",
  DOCKER = "docker",
  JENKINS = "jenkins",
  GIT = "git",
  LINUX = "linux",
  MAVEN = "maven",
  REST = "rest",
  MICROSERVICES = "microservices",
  CICD = "cicd",
  MONITORING = "monitoring",
  OLLAMA = "ollama",
  RAG = "rag",
  CLOUD_SECURITY = "cloud-security",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

const icon = (name: string) => `/assets/keyboard/logos/${name}.svg`;
const skill = (
  id: number,
  name: SkillNames,
  label: string,
  shortDescription: string,
  color: string,
  iconPath = "",
  keyboardColor = color,
): Skill => ({
  id, name, label, shortDescription, color,
  icon: iconPath ? icon(iconPath) : "",
  keyboardIcon: iconPath ? icon(iconPath) : undefined,
  keyboardColor,
});

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JAVA]: skill(1, SkillNames.JAVA, "Java", "Used in the Spring Boot backend for Attendify AI.", "#ed8b00", "java"),
  [SkillNames.PYTHON]: skill(2, SkillNames.PYTHON, "Python", "Used for AI, automation, and service development.", "#22c55e", "python"),
  [SkillNames.JAVASCRIPT]: skill(3, SkillNames.JAVASCRIPT, "JavaScript", "Builds interactive frontend and backend applications.", "#f7df1e", "javascript"),
  [SkillNames.TYPESCRIPT]: skill(4, SkillNames.TYPESCRIPT, "TypeScript", "Used in full-stack applications and developer tooling.", "#16a34a", "ts"),
  [SkillNames.SPRING]: skill(5, SkillNames.SPRING, "Spring Boot", "Java backend framework used in multi-service applications.", "#6db33f", "spring"),
  [SkillNames.REACT]: skill(6, SkillNames.REACT, "React", "Frontend for product interfaces and admin workflows.", "#34d399", "react", "#047857"),
  [SkillNames.NODE]: skill(7, SkillNames.NODE, "Node.js", "Server-side JavaScript for APIs and application services.", "#68a063", "nodejs"),
  [SkillNames.EXPRESS]: skill(8, SkillNames.EXPRESS, "Express", "HTTP APIs, middleware, and backend service workflows.", "#d7e0dc", "express", "#30343b"),
  [SkillNames.FASTAPI]: skill(9, SkillNames.FASTAPI, "FastAPI", "Python APIs for the Ditwin digital-twin workspace.", "#059669", "fastapi"),
  [SkillNames.MARIADB]: skill(10, SkillNames.MARIADB, "MariaDB", "Relational data storage in multi-service applications.", "#166534", "mariadb"),
  [SkillNames.MONGODB]: skill(11, SkillNames.MONGODB, "MongoDB", "Document database used by full-stack products.", "#47a248", "mongodb"),
  [SkillNames.MYSQL]: skill(12, SkillNames.MYSQL, "MySQL", "Relational database and SQL fundamentals.", "#15803d", "mysql"),
  [SkillNames.DOCKER]: skill(13, SkillNames.DOCKER, "Docker", "Containerized development and multi-service environments.", "#22c55e", "docker"),
  [SkillNames.JENKINS]: skill(14, SkillNames.JENKINS, "Jenkins", "Pipeline automation and continuous integration.", "#d24939", "jenkins"),
  [SkillNames.GIT]: skill(15, SkillNames.GIT, "Git", "Version control and collaborative delivery workflows.", "#f05032", "git"),
  [SkillNames.LINUX]: skill(16, SkillNames.LINUX, "Linux", "Server environment for deployment and operations.", "#e5e7eb", "linux", "#30343b"),
  [SkillNames.MAVEN]: skill(17, SkillNames.MAVEN, "Maven", "Build tooling for Java and Spring Boot projects.", "#c71a36", "maven"),
  [SkillNames.REST]: skill(18, SkillNames.REST, "REST APIs", "API design and integration across frontend and services.", "#77b255", "rest"),
  [SkillNames.MICROSERVICES]: skill(19, SkillNames.MICROSERVICES, "Microservices", "Service-oriented application design and integration.", "#6dd56e", "microservices"),
  [SkillNames.CICD]: skill(20, SkillNames.CICD, "CI/CD", "Clean, repeatable software delivery workflows.", "#4ade80", "cicd"),
  [SkillNames.MONITORING]: skill(21, SkillNames.MONITORING, "Monitoring", "Deployment health and operational visibility.", "#34d399", "monitoring"),
  [SkillNames.OLLAMA]: skill(22, SkillNames.OLLAMA, "Ollama", "Local model serving used by AI features.", "#fff", "ollama", "#30343b"),
  [SkillNames.RAG]: skill(23, SkillNames.RAG, "RAG", "Retrieval-augmented chat and knowledge workflows.", "#f59e0b", "rag"),
  [SkillNames.CLOUD_SECURITY]: skill(24, SkillNames.CLOUD_SECURITY, "Cloud & DevSecOps · Learning", "Currently building cloud and security engineering knowledge.", "#22c55e", "cloud-security"),
};

export type FocusArea = {
  id: number;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: FocusArea[] = [
  {
    id: 1,
    title: "Architecture",
    company: "Microservices & system design",
    description: [
      "Designing clear service boundaries and backend workflows for multi-service applications.",
      "Building full-stack products with maintainable APIs, data models, and user-facing features.",
    ],
    skills: [SkillNames.JAVA, SkillNames.SPRING, SkillNames.NODE, SkillNames.REST, SkillNames.MICROSERVICES],
  },
  {
    id: 2,
    title: "Delivery",
    company: "Clean CI/CD pipelines",
    description: [
      "Automating build and delivery steps to make changes easier to review and release.",
      "Using containerized development workflows across applications and services.",
    ],
    skills: [SkillNames.GIT, SkillNames.JENKINS, SkillNames.MAVEN, SkillNames.DOCKER, SkillNames.CICD],
  },
  {
    id: 3,
    title: "Operations",
    company: "Deployment & monitoring",
    description: [
      "Thinking through how services are deployed, observed, and maintained after release.",
      "Developing practical operations skills alongside application engineering.",
    ],
    skills: [SkillNames.LINUX, SkillNames.DOCKER, SkillNames.MONITORING],
  },
  {
    id: 4,
    title: "Security & Cloud",
    company: "An active learning area",
    description: [
      "Building knowledge of cloud platforms, secure delivery practices, and DevSecOps.",
      "Applying security-minded defaults as part of designing and shipping software.",
    ],
    skills: [SkillNames.CLOUD_SECURITY, SkillNames.CICD, SkillNames.REST],
  },
];

export const themeDisclaimers = {
  light: [
    "Light mode enabled. Keep your sunglasses nearby.",
    "Switching to a brighter workspace.",
    "A little more light for the next build.",
  ],
  dark: [
    "Welcome back to the dark workspace.",
    "Dark mode restored. Easier on the eyes, easier on the logs.",
    "Back to the quiet side of the screen.",
  ],
};
