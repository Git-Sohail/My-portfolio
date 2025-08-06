import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        {
          name: "HTML5",
          icon: (
            <svg viewBox="0 0 128 128" width="48" height="48">
              <path fill="#E44D26" d="M19.5 114.5L8.1 0h111.8l-11.4 114.5L63.9 128"/>
              <path fill="#F16529" d="M64 117.2l36.8-10.2 9.8-109.7H64"/>
              <path fill="#EBEBEB" d="M64 66.7H44.2l-1.4-15.7H64V36.1H28.7l.4 4.7 4.1 46.2H64z"/>
              <path fill="#fff" d="M64 66.7v15.7l-13.6-3.7-.9-10.2H36.7l1.7 19.2 25.6 7.1V66.7z"/>
              <path fill="#fff" d="M64 36.1v14.9h18.2l1.4-15.7z"/>
              <path fill="#EBEBEB" d="M64 82.4v14.9l13.6-3.7.9-10.2h12.8l-1.7 19.2-25.6 7.1V82.4z"/>
            </svg>
          )
        },
        {
          name: "CSS3",
          icon: (
            <svg viewBox="0 0 128 128" width="48" height="48">
              <path fill="#1572B6" d="M19.5 114.5L8.1 0h111.8l-11.4 114.5L63.9 128"/>
              <path fill="#33A9DC" d="M64 117.2l36.8-10.2 9.8-109.7H64"/>
              <path fill="#fff" d="M64 66.7H44.2l-1.4-15.7H64V36.1H28.7l.4 4.7 4.1 46.2H64z"/>
              <path fill="#EBEBEB" d="M64 66.7v15.7l-13.6-3.7-.9-10.2H36.7l1.7 19.2 25.6 7.1V66.7z"/>
              <path fill="#EBEBEB" d="M64 36.1v14.9h18.2l1.4-15.7z"/>
              <path fill="#fff" d="M64 82.4v14.9l13.6-3.7.9-10.2h12.8l-1.7 19.2-25.6 7.1V82.4z"/>
            </svg>
          )
        },
        {
          name: "JavaScript",
          icon: (
            <svg viewBox="0 0 128 128" width="48" height="48">
              <path fill="#F7DF1E" d="M1.408 1.408h125.184v125.185H1.408z"/>
              <path d="M116.042 116.042H11.958V11.958h104.084z" fill="none"/>
              <path d="M67.617 104.6c0 8.1-4.8 11.8-11.8 11.8-6.3 0-10-3.2-11.9-7.1l6.5-4c1.3 2.3 2.5 4.1 5.4 4.1 2.8 0 4.6-1.1 4.6-5.4V59.6h7.2zm19.2 11.8c-7.3 0-12-3.5-14.3-8.1l6.5-3.8c1.7 2.8 3.9 4.8 7.8 4.8 3.3 0 5.4-1.6 5.4-3.8 0-2.6-2.1-3.5-5.7-5l-2-0.9c-5.8-2.5-9.7-5.6-9.7-12.1 0-6 4.6-10.6 11.8-10.6 5.1 0 8.8 1.8 11.4 6.4l-6.2 4c-1.4-2.5-2.9-3.5-5.2-3.5-2.4 0-3.9 1.5-3.9 3.5 0 2.4 1.5 3.3 5 4.8l2 0.9c6.8 2.9 10.7 5.9 10.7 12.6 0 7.2-5.7 11.2-13.3 11.2z"/>
            </svg>
          )
        },
        {
          name: "React",
          icon: (
            <svg viewBox="0 0 128 128" width="48" height="48">
              <g>
                <circle fill="#61DAFB" cx="64" cy="64" r="11.4"/>
                <g stroke="#61DAFB" strokeWidth="6" fill="none">
                  <ellipse rx="56" ry="23" cx="64" cy="64"/>
                  <ellipse rx="56" ry="23" cx="64" cy="64" transform="rotate(60 64 64)"/>
                  <ellipse rx="56" ry="23" cx="64" cy="64" transform="rotate(120 64 64)"/>
                </g>
              </g>
            </svg>
          )
        },
        {
          name: "Tailwind CSS",
          icon: (
            <svg viewBox="0 0 48 48" width="48" height="48">
              <circle cx="24" cy="24" r="24" fill="#0EA5E9"/>
              <path fill="#fff" d="M24 12c-4.418 0-8 3.582-8 8 0 2.21 1.79 4 4 4h8c2.21 0 4-1.79 4-4 0-4.418-3.582-8-8-8zm0 2c3.314 0 6 2.686 6 6 0 1.104-.896 2-2 2h-8c-1.104 0-2-.896-2-2 0-3.314 2.686-6 6-6zm-8 10c0 2.21 1.79 4 4 4h8c2.21 0 4-1.79 4-4v-2H16v2zm0 4v2c0 2.21 1.79 4 4 4h8c2.21 0 4-1.79 4-4v-2H16z"/>
            </svg>
          )
        }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        {
          name: "Python",
          icon: (
            <svg viewBox="0 0 128 128" width="48" height="48">
              <g>
                <ellipse fill="#306998" cx="64.1" cy="64.1" rx="64.1" ry="64.1"/>
                <path fill="#FFD43B" d="M64.1 24.1c-13.2 0-24 10.8-24 24v8h24v8h-32c-4.4 0-8 3.6-8 8v16c0 13.2 10.8 24 24 24h8v-24h-8v-8h32c4.4 0 8-3.6 8-8v-16c0-13.2-10.8-24-24-24z"/>
                <path fill="#306998" d="M64.1 104.1c13.2 0 24-10.8 24-24v-8h-24v-8h32c4.4 0 8-3.6 8-8v-16c0-13.2-10.8-24-24-24h-8v24h8v8h-32c-4.4 0-8 3.6-8 8v16c0 13.2 10.8 24 24 24z"/>
              </g>
            </svg>
          )
        },
        {
          name: "Django",
          icon: (
            <svg viewBox="0 0 128 128" width="48" height="48">
              <g>
                <rect width="128" height="128" rx="24" fill="#092E20"/>
                <path fill="#fff" d="M89.6 41.6c-2.1-2.1-4.7-3.2-7.7-3.2-3.1 0-5.7 1.1-7.8 3.2-2.1 2.1-3.2 4.7-3.2 7.7 0 3.1 1.1 5.7 3.2 7.8 2.1 2.1 4.7 3.2 7.8 3.2 3 0 5.6-1.1 7.7-3.2 2.1-2.1 3.2-4.7 3.2-7.8 0-3-1.1-5.6-3.2-7.7zm-7.7 13.1c-3 0-5.5-2.5-5.5-5.5 0-3 2.5-5.5 5.5-5.5 3 0 5.5 2.5 5.5 5.5 0 3-2.5 5.5-5.5 5.5z"/>
              </g>
            </svg>
          )
        }
      ]
    },
    {
      title: "Databases & Tools",
      skills: [
        {
          name: "PostgreSQL",
          icon: (
            <svg viewBox="0 0 48 48" width="48" height="48">
              <ellipse cx="24" cy="24" rx="20" ry="20" fill="#336791"/>
              <ellipse cx="24" cy="18" rx="12" ry="4" fill="#fff"/>
              <ellipse cx="24" cy="24" rx="12" ry="4" fill="#fff"/>
              <ellipse cx="24" cy="30" rx="12" ry="4" fill="#fff"/>
            </svg>
          )
        },
        {
          name: "MySQL",
          icon: (
            <svg viewBox="0 0 48 48" width="48" height="48">
              <ellipse cx="24" cy="24" rx="20" ry="20" fill="#00758F"/>
              <ellipse cx="24" cy="18" rx="12" ry="4" fill="#fff"/>
              <ellipse cx="24" cy="24" rx="12" ry="4" fill="#fff"/>
              <ellipse cx="24" cy="30" rx="12" ry="4" fill="#fff"/>
            </svg>
          )
        },
        {
          name: "Git",
          icon: (
            <svg viewBox="0 0 48 48" width="48" height="48">
              <rect width="48" height="48" rx="10" fill="#F05032"/>
              <path fill="#fff" d="M34.6 16.6l-1.2-1.2c-.4-.4-1-.4-1.4 0l-7.2 7.2-2.2-2.2c-.4-.4-1-.4-1.4 0l-1.2 1.2c-.4.4-.4 1 0 1.4l4.2 4.2c.4.4 1 .4 1.4 0l8.2-8.2c.4-.4.4-1 0-1.4z"/>
            </svg>
          )
        },
        {
          name: "Postman",
          icon: (
            <svg viewBox="0 0 48 48" width="48" height="48">
              <circle cx="24" cy="24" r="20" fill="#FF6C37"/>
              <rect x="14" y="20" width="20" height="8" rx="2" fill="#fff"/>
              <rect x="22" y="14" width="4" height="20" rx="2" fill="#fff"/>
            </svg>
          )
        },
        {
          name: "XAMPP",
          icon: (
            <svg viewBox="0 0 48 48" width="48" height="48">
              <rect width="48" height="48" rx="10" fill="#FB7A24"/>
              <path fill="#fff" d="M24 14c-2.2 0-4 1.8-4 4v12c0 2.2 1.8 4 4 4s4-1.8 4-4V18c0-2.2-1.8-4-4-4zm0 2c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2s-2-.9-2-2V18c0-1.1.9-2 2-2z"/>
            </svg>
          )
        }
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">Skills & Technologies</h2>
      
      {skillCategories.map((category, categoryIndex) => (
        <div key={categoryIndex}>
          <div className="skills-divider">
            <span className="skills-divider-line"></span>
            <span className="skills-subtitle">{category.title}</span>
            <span className="skills-divider-line"></span>
          </div>
          <div className="skills-cards">
            {category.skills.map((skill, skillIndex) => (
              <div key={skillIndex} className="skill-card">
                {skill.icon}
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills; 