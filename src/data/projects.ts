export interface Project {
  id: number;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'ExamBlog',
    description:
      'Крупная образовательная платформа с полноценной системой управления. Включает авторизацию, роли пользователей, админ-панель и интерактивное тестирование.',
    features: [
      'Авторизация и роли пользователей',
      'Админ-панель',
      'Управление преподавателями и студентами',
      'Управление факультетами',
      'Новости и контент',
      'Экзамены и тестирование',
      'JSON Server backend',
      'Полностью адаптивный дизайн',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Ant Design',
      'React Query',
      'Axios',
      'JSON Server',
    ],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    featured: true,
  },
  {
    id: 2,
    title: 'KitobTj',
    description:
      'Современная платформа для чтения и покупки книг в Таджикистане. Удобный каталог, поиск, личный кабинет и адаптивный интерфейс.',
    features: [
      'Каталог книг с фильтрами',
      'Поиск и категории',
      'Личный кабинет пользователя',
      'Адаптивный дизайн',
      'Современный UI/UX',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'React Router',
      'Axios',
      'Vite',
    ],
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80',
  },
];
