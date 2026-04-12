import './Skills.css';

function Skills() {
  const skillCategories = [
    { category: 'Languages', items: ['SQL', 'C++', 'JavaScript', 'TypeScript'] },
    { category: 'Frontend', items: ['React', 'Next.js', 'TailwindCSS', 'ShadcnUI'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'Tanstack Query'] },
    { category: 'Databases', items: ['MongoDB', 'PostgreSQL', 'Redis', 'Prisma ORM'] },
    { category: 'Tools', items: ['Git', 'Github', 'Docker', 'VSCode'] },
    { category: 'Design', items: ['Figma', 'Canva', 'Photoshop'] }
  ];

  return (
    <section className="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="skill-category">
            <h3>{cat.category}</h3>
            <ul>
              {cat.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
