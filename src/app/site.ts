/* Coordonnées et liens partagés par tout le site (une seule source de vérité) */
export const SITE = {
  name: 'KALOU Nick Hardi Hervé',
  role: 'Ingénieur Systèmes, Réseaux & Sécurité',
  email: 'hervehardi@gmail.com',
  phoneDisplay: '+261 32 98 532 90',
  phoneHref: 'tel:+261329853290',
  location: 'Antananarivo, Madagascar',
  linkedin: 'https://www.linkedin.com/in/hardi-kalou',
  github: 'https://github.com/hardi-root',
  x: 'https://x.com/anonymous_16199',
};

export const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/experience', label: 'Expérience' },
  { to: '/competences', label: 'Compétences' },
  { to: '/apropos', label: 'À Propos' },
  { to: '/contact', label: 'Contact' },
];

export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}`;

/*
  Ouvre Gmail (rédaction) dans un NOUVEL onglet, même si un réglage système
  (ex. Windows "MAILTO -> Chrome") tenterait de réutiliser l'onglet courant.
*/
export function openGmailCompose(e: React.MouseEvent) {
  e.preventDefault();
  window.open(GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer');
}
