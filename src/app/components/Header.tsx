import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import profileImage from '../../imports/profil-avatar.webp';
import { NAV_LINKS, SITE } from '../site';
import { useTheme } from '../theme';

/* Bouton de bascule clair / sombre : icône soleil en mode sombre, lune en mode clair */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'Activer le mode clair' : 'Activer le mode sombre';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="relative w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 hover:text-indigo-600 hover:border-indigo-300 shadow-sm flex items-center justify-center transition-colors overflow-hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.2 }}
          className="flex"
        >
          {isDark ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Cliquer sur le lien de la page déjà ouverte remonte aussi en haut
  const onNavClick = (to: string) => () => {
    if (isActive(to)) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  // Ombre et fond plus marqués dès que l'on défile
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ferme le menu mobile au changement de page et avec la touche Échap
  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? 'bg-white/80 border-gray-200 shadow-sm' : 'bg-white/70 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Identité */}
        <Link to="/" onClick={onNavClick('/')} className="group flex items-center gap-3 min-w-0 rounded-lg" aria-label={`${SITE.name} — accueil`}>
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-md bg-gray-100">
              <img
                src={profileImage}
                alt={`Photo de profil de ${SITE.name}`}
                width={44}
                height={44}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" aria-hidden="true"></span>
          </div>

          <div className="min-w-0">
            <div className="font-bold text-gray-900 leading-tight tracking-tight truncate group-hover:text-indigo-700 transition-colors">
              {SITE.name}
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" aria-hidden="true"></span>
              <span className="text-xs text-indigo-600 font-medium tracking-wide truncate">{SITE.role}</span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-6">
          {/* Navigation ordinateur */}
          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => {
              const active = isActive(to);
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={onNavClick(to)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />

          {/* Bouton menu mobile */}
          <button
            type="button"
            className="md:hidden w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 flex items-center justify-center"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="menu-mobile"
            aria-label="Navigation mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-gray-200 bg-white"
          >
            <ul className="px-4 py-3 space-y-1">
              {NAV_LINKS.map(({ to, label }) => {
                const active = isActive(to);
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      onClick={onNavClick(to)}
                      aria-current={active ? 'page' : undefined}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        active ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
