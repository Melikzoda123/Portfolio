import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiCode, HiLightningBolt, HiCube, HiBriefcase } from 'react-icons/hi';

const stats = [
  { icon: HiCode, label: 'Проекты', value: '10+', color: 'from-blue-500 to-cyan-400' },
  { icon: HiLightningBolt, label: 'Технологии', value: '15+', color: 'from-cyan-400 to-teal-400' },
  { icon: HiCube, label: 'Компоненты', value: '100+', color: 'from-indigo-500 to-purple-400' },
  { icon: HiBriefcase, label: 'Готовность', value: '100%', color: 'from-emerald-500 to-green-400' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Обо <span className="gradient-text">мне</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-3xl p-8 card-hover">
              <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
                Я <span className="text-slate-900 dark:text-white font-semibold">Frontend Developer</span>, который
                занимается разработкой современных, быстрых и удобных веб-приложений.
              </p>
              <p className="text-slate-500 dark:text-gray-400 leading-relaxed mb-6">
                Мне нравится создавать красивые интерфейсы, писать чистый код, разрабатывать
                масштабируемые проекты и использовать современные технологии. Особое внимание
                уделяю производительности, доступности и пользовательскому опыту.
              </p>
              {/* <p className="text-slate-500 dark:text-gray-400 leading-relaxed">
                Живу в <span className="text-primary dark:text-secondary">Гиссар, Таджикистан</span> и открыт к
                интересным предложениям в IT-компаниях и банках.
              </p> */}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover group"
              >
                <div
                  className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <stat.icon size={28} />
                </div>
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 dark:text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
