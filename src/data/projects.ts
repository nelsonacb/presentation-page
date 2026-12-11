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
    link: 'https://catalog.auge-digital.com/',
  },
  {
    id: '2',
    image: chilaoImg,
    link: 'https://chilao-menu.auge-digital.com/',
  },
  {
    id: '3',
    image: landingAnimatedImg,
    link: 'https://landing-animated.auge-digital.com/',
  },
  {
    id: '4',
    image: landingImg,
    link: 'https://landing.auge-digital.com/',
  },
  {
    id: '5',
    image: menuImg,
    link: 'https://menu.auge-digital.com/',
  },
];
