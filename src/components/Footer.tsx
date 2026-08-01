import { FaGithub, FaTelegram } from 'react-icons/fa';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-slate-500 dark:text-gray-400 text-sm">
              © {year} Орзу Меликзода. Все права защищены.
            </p>
            <p className="text-slate-400 dark:text-gray-600 text-xs mt-1">
              Создано с React, TypeScript и Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Melikzoda123"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://t.me/Orzu_Melikzoda"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-500 dark:text-gray-400 hover:text-primary dark:hover:text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
              aria-label="Telegram"
            >
              <FaTelegram size={20} />
            </a>
            <a
              href="mailto:orzumelikzoda@gmail.com"
              className="p-2.5 rounded-xl text-slate-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:bg-slate-100 dark:hover:bg-white/5 transition-all text-sm font-medium"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
