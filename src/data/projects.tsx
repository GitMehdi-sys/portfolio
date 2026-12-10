import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

const MaskIcon = ({ src, title }: { src: string; title: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block size-full bg-current"
    style={{
      WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
      WebkitMaskPosition: "center", maskPosition: "center",
      WebkitMaskSize: "contain", maskSize: "contain",
    }}
  />
);

type ProjectSkill = { title: string; bg: string; fg: string; icon: ReactNode };
const brand = (title: string, file: string): ProjectSkill => ({
  title, bg: "black", fg: "white", icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const label = (title: string, text: string): ProjectSkill => ({
  title, bg: "black", fg: "white", icon: <span className="text-[10px] font-semibold">{text}</span>,
});
const TECH = {
  java: brand("Java", "java.svg"), spring: label("Spring Boot", "SB"),
  react: brand("React", "react-mono.svg"), python: brand("Python", "python-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"), ollama: brand("Ollama", "ollama-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"), django: label("Django", "DJ"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"), next: brand("Next.js", "nextdotjs-mono.svg"),
  flutter: label("Flutter", "FL"), yolo: label("YOLO11", "YOLO"),
  opencv: label("OpenCV", "CV"), djangoRest: label("Django REST", "DRF"),
  channels: label("Django Channels", "WS"), celery: label("Celery", "CEL"),
  mariadb: label("MariaDB", "DB"), rag: label("RAG", "RAG"),
};

const SourceLink = ({ href }: { href?: string }) => href ? (
  <div className="my-4 flex flex-wrap gap-3">
    <Link href={href} rel="noreferrer" target="_blank" className="font-mono underline">
      <Button variant="default" size="sm">View Source <ArrowUpRight className="ml-3 size-5" /></Button>
    </Link>
  </div>
) : null;

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: ProjectSkill[]; backend: ProjectSkill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

const attendifyImage = `${BASE_PATH}/attendify-ai/landing.webp`;
const ditwinImage = `${BASE_PATH}/ditwin/laayoune-city.webp`;
const slaveryImage = `${BASE_PATH}/slavery/landing.webp`;

const projects: Project[] = [
  {
    id: "attendify-ai",
    category: "AI attendance platform",
    title: "Attendify AI",
    src: attendifyImage,
    screenshots: [attendifyImage],
    skills: {
      frontend: [TECH.react],
      backend: [TECH.java, TECH.spring, TECH.python, TECH.mariadb, TECH.ollama, TECH.docker],
    },
    github: "https://github.com/GitMehdi-sys/Attendify-AI",
    live: "",
    content: (
      <div>
        <TypographyP className="text-center font-mono text-2xl">
          An academic attendance platform combining facial recognition with local AI services.
        </TypographyP>
        <TypographyP className="font-mono">
          Attendify AI brings a React interface together with a Spring Boot API, a Python recognition
          service, MariaDB, and Ollama. Docker Compose coordinates the services for local deployment.
        </TypographyP>
        <SourceLink href="https://github.com/GitMehdi-sys/Attendify-AI" />
        <TypographyH3 className="my-4 mt-8">Application architecture</TypographyH3>
        <p className="mb-2 font-mono">
          The backend manages authentication, academic records, attendance, reports, notifications,
          and retrieval-augmented chat. The recognition service handles face-photo and recognition
          requests; the browser app provides student and staff dashboards.
        </p>
        <SlideShow images={[attendifyImage]} />
      </div>
    ),
  },
  {
    id: "ditwin",
    category: "Digital twin & simulation",
    title: "Ditwin",
    src: ditwinImage,
    screenshots: [ditwinImage],
    skills: {
      frontend: [TECH.react],
      backend: [TECH.python, label("FastAPI", "API"), label("Eclipse SUMO", "SUMO"), label("MCP", "MCP")],
    },
    github: "https://github.com/GitMehdi-sys/Ditwin",
    live: "",
    content: (
      <div>
        <TypographyP className="text-center font-mono text-2xl">
          A digital-twin workspace for road simulation and water planning, focused on Laâyoune.
        </TypographyP>
        <TypographyP className="font-mono">
          Ditwin combines a geospatial workspace with traffic simulation, replay and analysis, and
          water-storage forecasting. It can run SUMO scenarios from imported networks and demand;
          forecasts use measurements supplied by the user.
        </TypographyP>
        <SourceLink href="https://github.com/GitMehdi-sys/Ditwin" />
        <TypographyH3 className="my-4 mt-8">Simulation and planning</TypographyH3>
        <ul className="mb-6 list-disc space-y-2 pl-6 font-mono">
          <li>Explore mapped buildings and geographic data in 3D.</li>
          <li>Run and review traffic scenarios with maps, replays, and analysis.</li>
          <li>Forecast water storage from production, demand, and capacity measurements.</li>
          <li>Optionally connect an AI assistant to the existing MCP tool integration.</li>
        </ul>
        <SlideShow images={[ditwinImage]} />
      </div>
    ),
  },
  {
    id: "slavery",
    category: "Civic monitoring · human reviewed",
    title: "Slavery",
    src: slaveryImage,
    screenshots: [slaveryImage],
    skills: {
      frontend: [TECH.next, TECH.react, TECH.flutter],
      backend: [TECH.python, TECH.django, TECH.djangoRest, TECH.channels, TECH.celery, TECH.postgres, TECH.yolo, TECH.opencv],
    },
    github: "https://github.com/GitMehdi-sys/Slavery",
    live: "",
    content: (
      <div>
        <TypographyP className="text-center font-mono text-2xl">
          A distributed, place-based civic conduct monitoring and review platform.
        </TypographyP>
        <TypographyP className="font-mono">
          Slavery combines an edge camera agent, a Django server, a Next.js dashboard, and a Flutter
          mobile command center. Edge nodes use YOLO11 for people and object detection and send
          events to the central service over signed HTTP requests.
        </TypographyP>
        <SourceLink href="https://github.com/GitMehdi-sys/Slavery" />
        <TypographyH3 className="my-4 mt-8">Review and system boundaries</TypographyH3>
        <ul className="mb-6 list-disc space-y-2 pl-6 font-mono">
          <li>Configure places, camera zones, schedules, grace periods, and conduct policies.</li>
          <li>Review pending events and evidence in an administrator workflow before resolution.</li>
          <li>YOLO11 detects people and objects; it does not determine site-specific conduct.</li>
          <li>The current movement classifier is a heuristic, not a trained conduct-recognition model.</li>
        </ul>
        <p className="mb-6 font-mono">
          The repository describes event review as a required human step before an approved event can
          affect karma. It also documents that authorized, labeled conduct-video training data and a
          temporal conduct model are not yet available.
        </p>
        <SlideShow images={[slaveryImage]} />
      </div>
    ),
  },
];

export default projects;
