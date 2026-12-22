export const TEXT = {
  en: { contact: 'Contact and directions (demo)', call: 'Call', notice: 'Fictitious demo. Names, dishes and prices are invented. Third-party names belong to their owners; no affiliation.', offline: 'The menu could not be loaded. Check your connection and try again.' },
  fr: { contact: 'Contact et itinéraire (démo)', call: 'Appeler', notice: 'Démonstration fictive. Noms, plats et prix sont inventés. Les noms de tiers appartiennent à leurs propriétaires ; aucune affiliation.', offline: 'Impossible de charger la carte. Vérifiez la connexion et réessayez.' },
};

export const pick = (languages = []) => (String(languages[0] ?? '').toLowerCase().startsWith('fr') ? 'fr' : 'en');
export const price = (value, currency, lang) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { style: 'currency', currency }).format(value);
export const footerYear = (built, now = new Date()) => Math.max(Number(built) || 0, now.getFullYear());
