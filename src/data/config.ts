const config = {
  title: "El Mehdi El Mouate | Software Developer",
  description: {
    long: "El Mehdi El Mouate builds reliable software across backend systems, full-stack products, and AI-enabled applications. His focus includes microservices, CI/CD, deployment, and monitoring, with cloud and DevSecOps as active learning areas.",
    short: "Software developer focused on reliable systems, microservices, delivery, and operations.",
  },
  keywords: [
    "El Mehdi El Mouate", "software developer", "backend engineering", "full-stack development",
    "microservices", "CI/CD", "Docker", "deployment", "monitoring", "DevSecOps", "cloud",
    "Spring Boot", "React", "Node.js", "Python", "AI", "Ollama", "RAG",
  ],
  author: "El Mehdi El Mouate",
  firstName: "El Mehdi",
  lastName: "El Mouate",
  tagline: "Software Developer · Backend, Full-Stack & DevOps",
  email: "elmehdielmouate@gmail.com",
  whatsapp: "+212 696 439 563",
  site: "https://elmehdi-elmouate.vercel.app",
  githubUsername: "GitMehdi-sys",
  githubRepo: "",
  get ogImg() {
    return this.site + "/mehdi.jpg";
  },
  social: {
    linkedin: "https://linkedin.com/in/el-mehdi-el-mouate",
    github: "https://github.com/GitMehdi-sys",
  },
};
export { config };
