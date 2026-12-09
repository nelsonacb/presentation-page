import catalogImg from '../assets/img/projects/catalog.png';
import chilaoImg from '../assets/img/projects/Chilao.png';
import landingAnimatedImg from '../assets/img/projects/landing-animated.png';
import landingImg from '../assets/img/projects/landing.png';
import menuImg from '../assets/img/projects/menu.png';

export interface Project {
  id: string;
  image: ImageMetadata;
  link: string;
}

export const projects: Project[] = [
  {
    id: '1',
    image: catalogImg,
    link: 'https://github.com/nelsonacb/frontend_inventory',
  },
  {
    id: '2',
    image: chilaoImg,
    link: 'https://github.com/nelsonacb/menu-digital-frontend',
  },
  {
    id: '3',
    image: landingAnimatedImg,
    link: 'https://github.com/nelsonacb/private_home_backend',
  },
  {
    id: '4',
    image: landingImg,
    link: 'https://github.com/nelsonacb/kanban-project-frontend',
  },
  {
    id: '5',
    image: menuImg,
    link: 'https://github.com/nelsonacb/crypto-dashboard',
  },
];
