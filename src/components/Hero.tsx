import { motion } from 'framer-motion';
import { HiArrowDown, HiDownload } from 'react-icons/hi';
import { FaGithub, FaTelegram } from 'react-icons/fa';

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-bg"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -80, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -120, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 right-1/3 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl"
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(100,100,120,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(100,100,120,0.15) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-primary via-secondary to-indigo-400 p-1 animate-glow">
              <div className="w-full h-full rounded-full bg-white dark:bg-card-dark flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                  <span className="text-5xl sm:text-6xl font-bold gradient-text">ОМ</span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-background dark:border-background-dark" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4"
        >
          <span className="gradient-text">Орзу Меликзода</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-xl sm:text-2xl md:text-3xl font-medium text-primary dark:text-secondary mb-6"
        >
          Frontend Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-gray-400 mb-10 leading-relaxed"
        >
          Создаю современные, быстрые и масштабируемые веб-приложения на React и TypeScript.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-4 bg-primary hover:bg-blue-600 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-105 flex items-center gap-2"
          >
            Мои проекты
            <HiArrowDown className="group-hover:translate-y-1 transition-transform" />
          </button>
          <a
            href="/public/Resume Orzu Melikzoda.pdf"
            download
            className="px-8 py-4 glass border border-slate-200 dark:border-white/10 hover:border-primary/50 text-slate-800 dark:text-white font-semibold rounded-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            <HiDownload />
            Скачать резюме
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex items-center justify-center gap-6"
        >
          <a
            href="https://github.com/Melikzoda123"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass hover:bg-slate-100 dark:hover:bg-white/10 transition-all hover:scale-110 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="GitHub"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://t.me/Orzu_Melikzoda"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass hover:bg-slate-100 dark:hover:bg-white/10 transition-all hover:scale-110 text-slate-500 dark:text-gray-400 hover:text-primary dark:hover:text-secondary"
            aria-label="Telegram"
          >
            <FaTelegram size={24} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-slate-300 dark:border-white/20 flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-secondary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
