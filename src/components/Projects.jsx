import project1Image from '../assets/images/Imageproject1.png';
import project2Image from '../assets/images/imageproject2.png';
import project3Image from '../assets/images/Imageproject3.png';
import linkLogo from '../assets/images/linklogo.png';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Cosmetics Store - Django E-commerce Platform",
      description: "A full-featured e-commerce web platform built with Django, specifically designed for selling cosmetic products.",
      image: project1Image,
      tags: ["HTML", "CSS", "Python", "Django"],
      githubUrl: "https://github.com/Git-Sohail/Cosmetic-Store.git"
    },
    {
      id: 2,
      title: "Academic Management",
      description: "This project is designed to manage and streamline academic activities within an educational institution. It includes features like student enrollment, class scheduling, exam and result management, faculty coordination, and course tracking. The goal is to improve efficiency, reduce manual work, and ensure smooth academic operations through a digital platform.",
      image: project2Image,
      tags: ["HTML", "CSS", "Python", "Django"],
      githubUrl: "https://github.com/Git-Sohail/Academic-Management.git"
    },
    {
      id: 3,
      title: "Printing E-Commerce",
      description: "A fully responsive e-commerce platform for printers, featuring modern UI/UX design. Includes product listings with detailed specifications, advanced search and filter options.",
      image: project3Image,
      tags: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/Git-Sohail/Printing-E-Commerce.git"
    }
  ];

  return (
    <>
      {projects.map((project, index) => (
        <section key={project.id} className="featured-projects-section" id={index === 0 ? "featured-project" : undefined}>
          {index === 0 && <h2 className="featured-title">Featured Projects</h2>}
          <div className="featured-project-card">
            <div className="featured-project-image">
              <img src={project.image} alt={`${project.title} Screenshot`} />
            </div>
            <div className="featured-project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="featured-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex}>{tag}</span>
                ))}
              </div>
              <hr />
              <a 
                href={project.githubUrl} 
                className="featured-link" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <img src={linkLogo} alt="GitHub" className="github-link-icon" />
                <span className="github-link-text">View on GitHub</span>
              </a>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default Projects; 