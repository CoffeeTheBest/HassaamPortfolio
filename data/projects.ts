export interface Project {
  title: string;
  description: string;
  logo: string;
  link: string;
  slug: string;
}

export const projects: Project[] = [
  {
    title: 'E-Commerce Dashboard',
    description:
      'A comprehensive dashboard for managing e-commerce operations, orders, and analytics built with React.',
    logo: '/logos/react_icon.svg',
    link: 'https://github.com/HassamQureshi46',
    slug: 'ecommerce-dashboard',
  },
  {
    title: 'Landing Page Clone',
    description:
      'A pixel-perfect clone of a popular SaaS landing page using modern CSS, Flexbox, and Grid.',
    logo: '/logos/css_icon.svg',
    link: 'https://github.com/HassamQureshi46',
    slug: 'landing-page-clone',
  },
  {
    title: 'Portfolio Website',
    description:
      'A Visual Studio Code themed developer portfolio built with Next.js and CSS Modules.',
    logo: '/logos/vsc.svg',
    link: 'https://github.com/HassamQureshi46/HassamPortfolio',
    slug: 'vscode-portfolio',
  },
  {
    title: 'Task Management App',
    description:
      'A Kanban-style task management web app using React and LocalStorage for state persistence.',
    logo: '/logos/react_icon.svg',
    link: 'https://github.com/HassamQureshi46',
    slug: 'task-management-app',
  },
];
