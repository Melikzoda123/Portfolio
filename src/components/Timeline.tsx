import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { timeline } from '../data/timeline';

export default function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="timeline" className="py-24 sm:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Мой <span className="gradient-text">путь</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto">
            От первых шагов в веб-разработке до готовности к профессиональной карьере
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 timeline-line sm:-translate-x-1/2" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative flex items-start gap-6 sm:gap-0 ${
                  i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background dark:border-background-dark shadow-lg shadow-primary/50 -translate-x-1/2 z-10 mt-1.5" />

                <div
                  className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8'
                  }`}
                >
                  <div className="glass rounded-2xl p-6 card-hover">
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary dark:text-secondary mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
