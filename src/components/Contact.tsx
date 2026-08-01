import { motion, useInView } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';
import { FaGithub, FaTelegram, FaEnvelope } from 'react-icons/fa';
import { HiPaperAirplane } from 'react-icons/hi';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mojgowwk';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `Сообщение с портфолио от ${formState.name}`,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Связаться <span className="gradient-text">со мной</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
          <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto">
            Открыт к предложениям о работе и интересным проектам. Напишите — отвечу в ближайшее время.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-600 dark:text-gray-300 mb-2">
                  Сообщение
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none resize-none"
                  placeholder="Расскажите о проекте или вакансии..."
                />
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm text-center">
                  Не удалось отправить. Проверьте интернет и попробуйте ещё раз.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="w-full py-4 rounded-2xl bg-primary hover:bg-blue-600 text-white font-semibold transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
              >
                {status === 'loading' ? (
                  'Отправка...'
                ) : status === 'success' ? (
                  'Сообщение отправлено!'
                ) : status === 'error' ? (
                  'Ошибка. Попробуйте ещё раз'
                ) : (
                  <>
                    Отправить сообщение
                    <HiPaperAirplane className="rotate-90" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Контакты</h3>
              <div className="space-y-4">
                <a
                  href="mailto:orzumelikzoda@gmail.com"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary dark:text-secondary group-hover:scale-110 transition-transform">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-gray-400">Email</div>
                    <div className="text-slate-900 dark:text-white font-medium text-sm break-all">
                      orzumelikzoda@gmail.com
                    </div>
                  </div>
                </a>

                <a
                  href="https://github.com/Melikzoda123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-slate-700 dark:text-white group-hover:scale-110 transition-transform">
                    <FaGithub size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-gray-400">GitHub</div>
                    <div className="text-slate-900 dark:text-white font-medium">Melikzoda123</div>
                  </div>
                </a>

                <a
                  href="https://t.me/Orzu_Melikzoda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary dark:text-secondary group-hover:scale-110 transition-transform">
                    <FaTelegram size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-gray-400">Telegram</div>
                    <div className="text-slate-900 dark:text-white font-medium">@Orzu_Melikzoda</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">Локация</h3>
              <p className="text-slate-500 dark:text-gray-400 text-sm">Гиссар, Таджикистан</p>
              <p className="text-slate-400 dark:text-gray-500 text-xs mt-2">Готов к удалённой работе и офису</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}