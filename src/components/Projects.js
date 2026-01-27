import React from 'react';
import SectionHead from './SectionHead';

function Projects({ data }) {
  return (
    <section className="section" id="projects">
      <SectionHead title={data.title} copy={data.copy} />
      <div className="project-grid">
        {data.items.map((item) => (
          <div className="project" key={item.title}>
            <div className={`project-img ${item.imageClass}`} />
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
