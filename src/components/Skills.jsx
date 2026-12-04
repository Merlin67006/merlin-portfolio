import { Code2, Cpu, Database, Layers, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import SectionTitle from './SectionTitle';

const categoryIcons = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  database: Database,
  tools: Wrench,
  core: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionTitle
          eyebrow="02 / Capabilities"
          title="Technical Skills"
          subtitle="Technologies, engineering tools, and computer science foundations I build with."
        />

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <article key={category.id} className="surface-card skill-card reveal">
                <div className="skill-card-head">
                  <div className="icon-badge">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{category.title}</h3>
                    <p className="skill-card-subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-badges-wrap">
                  {category.items.map((skill) => (
                    <span key={skill} className="skill-badge">
                      <span className="skill-dot" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
