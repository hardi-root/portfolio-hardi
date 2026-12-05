import { Monitor, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { GMAIL_COMPOSE_URL, openGmailCompose, SITE } from '../site';

export function Hero() {
  return (
    <section id="accueil" className="min-h-[90vh] lg:min-h-screen pt-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm"
            >
              Ingénieur Systèmes, Réseaux &amp; Sécurité
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight"
            >
              Architecture &<br />
              Sécurité des<br />
              Systèmes
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-gray-600 max-w-xl"
            >
              Je conçois et maintiens des infrastructures IT fiables, sécurisées et performantes.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-600 max-w-xl"
            >
              Spécialisé en administration système, réseaux, sécurité informatique et infrastructure cloud. Prêt à transformer vos projets en solutions concrètes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link 
                to="/apropos"
                className="group px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2 font-medium"
              >
                En savoir plus
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link 
                to="/contact"
                className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 hover:-translate-y-0.5 transition-all font-medium"
              >
                Me contacter
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex gap-4 pt-4"
            >
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="Profil GitHub (nouvel onglet)" className="w-10 h-10 rounded-full bg-indigo-100 hover:bg-indigo-200 flex items-center justify-center text-indigo-600 transition-colors">
                <Github className="w-5 h-5" aria-hidden="true" />
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Profil LinkedIn (nouvel onglet)" className="w-10 h-10 rounded-full bg-indigo-100 hover:bg-indigo-200 flex items-center justify-center text-indigo-600 transition-colors">
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
              {/*
                Lien Email : ouvre Gmail (Compose) dans un NOUVEL onglet via
                window.open() (voir openGmailCompose ci-dessus).
              */}
              <a
                href={GMAIL_COMPOSE_URL}
                onClick={openGmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-indigo-100 hover:bg-indigo-200 flex items-center justify-center text-indigo-600 transition-colors"
                title="Email"
                aria-label="Envoyer un email à hervehardi@gmail.com"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden sm:block"
            aria-hidden="true"
          >
            <div className="relative w-full aspect-square max-w-xs lg:max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full opacity-90 flex items-center justify-center">
                <Monitor className="w-32 h-32 text-white" strokeWidth={1.5} />
              </div>

              <motion.div
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-10 right-0 w-24 h-24 bg-pink-400 rounded-full"
              ></motion.div>

              <motion.div
                animate={{
                  y: [0, 20, 0],
                  x: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute bottom-20 left-0 w-16 h-16 bg-cyan-300 rounded-full"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}