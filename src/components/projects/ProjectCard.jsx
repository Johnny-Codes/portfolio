import PropTypes from "prop-types";
import {
  FaPython,
  FaReact,
  FaYoutube,
  FaDigitalOcean,
  FaDocker,
  FaCcStripe,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { FaRaspberryPi } from "react-icons/fa6";
import {
  SiFastapi,
  SiPostgresql,
  SiVite,
  SiDjango,
  SiTailwindcss,
  SiGithub,
  SiAlpinedotjs,
  SiNextdotjs,
  SiTypescript,
  SiWagtail,
  SiCelery,
  SiRedis,
  SiNodedotjs,
  SiSqlite,
} from "react-icons/si";

const techMeta = {
  python: { label: "Python", icon: <FaPython aria-hidden="true" /> },
  django: { label: "Django", icon: <SiDjango aria-hidden="true" /> },
  fastapi: { label: "FastAPI", icon: <SiFastapi aria-hidden="true" /> },
  postgresql: { label: "PostgreSQL", icon: <SiPostgresql aria-hidden="true" /> },
  react: { label: "React", icon: <FaReact aria-hidden="true" /> },
  vite: { label: "Vite", icon: <SiVite aria-hidden="true" /> },
  tailwindcss: { label: "Tailwind CSS", icon: <SiTailwindcss aria-hidden="true" /> },
  ccpp: { label: "C/C++", icon: null },
  raspberrypi: { label: "Raspberry Pi", icon: <FaRaspberryPi aria-hidden="true" /> },
  htmx: { label: "HTMX", icon: null },
  stripe: { label: "Stripe", icon: <FaCcStripe aria-hidden="true" /> },
  docker: { label: "Docker", icon: <FaDocker aria-hidden="true" /> },
  digitalocean: { label: "DigitalOcean", icon: <FaDigitalOcean aria-hidden="true" /> },
  alpinejs: { label: "Alpine.js", icon: <SiAlpinedotjs aria-hidden="true" /> },
  nextjs: { label: "Next.js", icon: <SiNextdotjs aria-hidden="true" /> },
  typescript: { label: "TypeScript", icon: <SiTypescript aria-hidden="true" /> },
  wagtail: { label: "Wagtail", icon: <SiWagtail aria-hidden="true" /> },
  celery: { label: "Celery", icon: <SiCelery aria-hidden="true" /> },
  redis: { label: "Redis", icon: <SiRedis aria-hidden="true" /> },
  nodejs: { label: "Node.js", icon: <SiNodedotjs aria-hidden="true" /> },
  sqlite: { label: "SQLite", icon: <SiSqlite aria-hidden="true" /> },
  ollama: { label: "Ollama (Local LLM)", icon: null },
  gemini: { label: "Gemini", icon: null },
};

const ProjectCard = ({ project }) => {
  const hasLinks = Boolean(project.website || project.youtube || project.github);

  return (
    <article className="rounded-2xl bg-gradient-to-br from-professional-darkgrey via-professional-darkgrey/90 to-black border border-professional-midgrey/80 hover:border-professional-yellow/45 transition-all p-6 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            {project.website ? (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-professional-yellow transition-colors"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          {project.status && (
            <span className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-professional-yellow/60 text-professional-yellow">
              {project.status}
            </span>
          )}
        </div>

        {hasLinks && (
          <div className="flex flex-wrap gap-2 shrink-0">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-professional-yellow text-black font-semibold text-sm hover:bg-professional-darkyellow transition-colors"
              >
                Visit Live
                <FaExternalLinkAlt className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.youtube && (
              <a
                href={project.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-professional-midgrey bg-black/50 text-professional-offwhite font-semibold text-sm hover:border-professional-yellow hover:text-professional-yellow transition-colors"
              >
                <FaYoutube className="text-base text-professional-yellow" aria-hidden="true" />
                YouTube
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-professional-midgrey bg-black/50 text-professional-offwhite font-semibold text-sm hover:border-professional-yellow hover:text-professional-yellow transition-colors"
              >
                <SiGithub className="text-base" aria-hidden="true" />
                GitHub
              </a>
            )}
          </div>
        )}
      </div>

      {project.image && (
        <div className="my-5 overflow-hidden rounded-xl border border-professional-midgrey/80 bg-black/60">
          {project.website ? (
            <a
              href={project.website}
              rel="noopener noreferrer"
              target="_blank"
              className="block group"
            >
              <img
                src={project.image}
                alt={project.alt}
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[380px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </a>
          ) : (
            <img
              src={project.image}
              alt={project.alt}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="lazy"
              decoding="async"
              className="w-full max-h-[380px] object-cover object-top"
            />
          )}
        </div>
      )}

      <p className="text-base sm:text-lg text-professional-offwhite/90 leading-relaxed">
        {project.description}
      </p>

      {project.technologies?.length > 0 && (
        <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => {
            const info = techMeta[tech] ?? { label: tech, icon: null };
            return (
              <li
                key={tech}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm bg-black/60 border border-professional-midgrey/80 text-professional-offwhite"
              >
                {info.icon && <span className="text-professional-yellow text-sm">{info.icon}</span>}
                <span>{info.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    status: PropTypes.string,
    technologies: PropTypes.arrayOf(PropTypes.string),
    website: PropTypes.string,
    youtube: PropTypes.string,
    github: PropTypes.string,
    image: PropTypes.string,
    imageWidth: PropTypes.number,
    imageHeight: PropTypes.number,
    alt: PropTypes.string,
  }).isRequired,
};

export default ProjectCard;
