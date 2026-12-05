import { useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { MotionConfig } from "motion/react";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";
import { SITE } from "../site";

const TITLES: Record<string, string> = {
  "/": `${SITE.name} — ${SITE.role}`,
  "/experience": `Expérience — ${SITE.name}`,
  "/competences": `Compétences — ${SITE.name}`,
  "/apropos": `À propos — ${SITE.name}`,
  "/contact": `Contact — ${SITE.name}`,
};

export function Layout() {
  const { pathname, key } = useLocation();

  // Le navigateur ne restaure plus l'ancienne position de défilement
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  // À chaque navigation (menu, lien, bouton retour...), la page s'ouvre en haut,
  // instantanément, avant l'affichage (pas de défilement animé visible).
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [key]);

  // Titre d'onglet adapté à chaque page
  useEffect(() => {
    document.title = TITLES[pathname] ?? `Page introuvable — ${SITE.name}`;
  }, [pathname]);

  return (
    // reducedMotion="user" : respecte le réglage "réduire les animations" du système
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:shadow-lg"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
