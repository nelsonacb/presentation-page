import whatsappSvg from '../assets/contacts/whatsapp.svg?raw';
import instagramSvg from '../assets/contacts/instagram.svg?raw';
import facebookSvg from '../assets/contacts/facebook.svg?raw';
import phoneSvg from '../assets/contacts/phone.svg?raw';

function normalize(svg: string) {
  return svg
    .replace(/<\?xml[^>]*\?>/g, '')
    .replace(/<svg([^>]*)>/i, (_, attrs) => {
      const a = attrs
        .replace(/\s(width|height)="[^"]*"/g, '')
        .replace(/\sfill="[^"]*"/g, '');
      return `<svg${a} width="24" height="24" fill="currentColor" aria-hidden="true">`;
    });
}

export const contactIcons = {
  whatsapp: normalize(whatsappSvg),
  instagram: normalize(instagramSvg),
  facebook: normalize(facebookSvg),
  phone: normalize(phoneSvg),
} as const;
