import styles from "./projects.module.css";

type Project = {
  title: string;
  description: string;
  tech: string;
};

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Portfolio Website",
      description:
        "A fully responsive personal portfolio built using Next.js and TypeScript. It includes multiple pages, reusable components, and modern styling.",
      tech: "Next.js, TypeScript, CSS Modules",
    },
    {
      title: "Task Manager App",
      description:
        "A task management application that allows users to create, edit, and delete tasks. Includes a clean UI and basic state management.",
      tech: "React, TypeScript, Local Storage",
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Projects</h1>

      {projects.map((project, index) => (
        <div key={index} className={styles.projectCard}>
          <h2 className={styles.projectTitle}>{project.title}</h2>
          <p className={styles.projectDescription}>
            {project.description}
          </p>
          <p className={styles.projectTech}>
            <strong>Tech:</strong> {project.tech}
          </p>
        </div>
      ))}
    </div>
  );
}