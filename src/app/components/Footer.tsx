import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { GMAIL_COMPOSE_URL, NAV_LINKS, openGmailCompose, SITE } from '../site';

export function Footer() {
  const techStack = ["Linux", "Ansible", "Docker", "AWS", "MikroTik", "OpenLDAP"];

  return (
    <footer className="border-t border-gray-200 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/*
          Premium Identity Card
          NOTE: La photo de profil (avatar) a été retirée de cette carte à la demande du client.
          Le contenu (nom, rôle, badges) est maintenant centré horizontalement en colonne
          (au lieu d'une ligne avatar + texte) afin de garder un rendu propre et équilibré
          sur ordinateur, tablette et mobile.
        */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-10"
        >
          <div className="relative group w-full max-w-md">
            {/* Glassmorphism card */}
            <div className="relative bg-white/70 backdrop-blur-sm border border-white/60 rounded-2xl px-8 py-7 shadow-xl flex flex-col items-center text-center gap-2 hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5">
              {/* Gradient border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10 pointer-events-none"></div>

              {/* Name & role */}
              <div className="font-bold text-xl text-gray-900 tracking-tight">KALOU Nick Hardi Hervé</div>
              <div className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></span>
                <span className="text-sm text-indigo-600 font-medium">Ingénieur Systèmes, Réseaux &amp; Sécurité</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Disponible
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                  Ingénieur ENI
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center gap-3 mb-8"
        >
          <a
            href={SITE.linkedin}
            aria-label="Profil LinkedIn (nouvel onglet)"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-12 h-12 rounded-xl bg-white hover:bg-indigo-600 flex items-center justify-center text-indigo-600 hover:text-white transition-all shadow-md border border-gray-200 hover:border-indigo-600 hover:shadow-indigo-200 hover:shadow-lg"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={SITE.github}
            aria-label="Profil GitHub (nouvel onglet)"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-12 h-12 rounded-xl bg-white hover:bg-gray-900 flex items-center justify-center text-gray-700 hover:text-white transition-all shadow-md border border-gray-200 hover:border-gray-900 hover:shadow-gray-200 hover:shadow-lg"
            title="GitHub"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>
          {/*
            Lien Email : ouvre Gmail (Compose) dans un NOUVEL onglet via
            window.open() au clic (voir openGmailCompose ci-dessus), au lieu
            de compter uniquement sur target="_blank" qui peut être contourné
            par certains réglages système Windows (association MAILTO -> Chrome).
          */}
          <a
            href={GMAIL_COMPOSE_URL}
            onClick={openGmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-12 h-12 rounded-xl bg-white hover:bg-red-500 flex items-center justify-center text-red-500 hover:text-white transition-all shadow-md border border-gray-200 hover:border-red-500 hover:shadow-red-200 hover:shadow-lg"
            title="Email"
            aria-label="Envoyer un email à hervehardi@gmail.com"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={SITE.x}
            aria-label="Profil X / Twitter (nouvel onglet)"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-12 h-12 rounded-xl bg-white hover:bg-sky-500 flex items-center justify-center text-sky-500 hover:text-white transition-all shadow-md border border-gray-200 hover:border-sky-500 hover:shadow-sky-200 hover:shadow-lg"
            title="Twitter / X"
          >
            <Twitter className="w-5 h-5" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center mb-10"
        >
          <div className="text-xs text-indigo-600 font-bold tracking-widest uppercase mb-4">Tech Stack</div>
          <div className="flex flex-wrap justify-center gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-white text-gray-700 text-xs rounded-lg border border-gray-200 font-medium shadow-sm hover:shadow-md hover:border-indigo-300 hover:text-indigo-700 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Nav links + copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="border-t border-gray-200 pt-8"
        >
          <nav aria-label="Liens du pied de page" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500 mb-5">
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to} className="hover:text-indigo-600 transition-colors">{label}</Link>
            ))}
          </nav>
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} <span className="font-semibold text-gray-600">KALOU Nick Hardi Hervé</span>. Tous droits réservés.
            </p>
            <p className="text-gray-400 text-xs mt-1">Ingénieur Systèmes, Réseaux &amp; Sécurité</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
