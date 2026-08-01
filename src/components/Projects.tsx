import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { projects } from '../data/projects';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Мои <span className="gradient-text">проекты</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto">
            Избранные работы, демонстрирующие мой подход к разработке и внимание к деталям
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`glass rounded-3xl overflow-hidden card-hover ${
                project.featured ? 'ring-1 ring-primary/30' : ''
              }`}
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className={`relative h-64 sm:h-80 lg:h-auto min-h-[280px] overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-card-dark lg:bg-gradient-to-r lg:from-transparent lg:to-white/80 dark:lg:to-card-dark/80" />
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                      Избранный
                    </div>
                  )}
                </div>

                <div className={`p-8 sm:p-10 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 gradient-text">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 dark:text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    {project.features.slice(0, 6).map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-slate-600 dark:text-gray-300">
                        <span className="text-primary dark:text-secondary mt-1">▸</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary dark:text-secondary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
