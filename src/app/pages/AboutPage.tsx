import { Lightbulb, Users, Star, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';
import { AnimatedSection, SlideInLeft, SlideInRight, ScaleIn } from '../components/AnimatedSection';
import profileImage from '../../imports/profil.webp';

export function AboutPage() {
  const values = [
    {
      title: "Innovation",
      icon: <Lightbulb className="w-10 h-10 text-indigo-500" />,
      description: "Toujours chercher de meilleures solutions et explorer les technologies émergentes.",
      color: "indigo"
    },
    {
      title: "Collaboration",
      icon: <Users className="w-10 h-10 text-pink-500" />,
      description: "Travailler efficacement en équipe, partager les connaissances et grandir ensemble.",
      color: "pink"
    },
    {
      title: "Excellence",
      icon: <Star className="w-10 h-10 text-cyan-500" />,
      description: "Viser la qualité dans chaque projet, soigner les détails et proposer les alertes.",
      color: "cyan"
    },
    {
      title: "Apprentissage",
      icon: <TrendingUp className="w-10 h-10 text-green-500" />,
      description: "Développement continu des compétences, veille technologique et curiosité intellectuelle.",
      color: "green"
    }
  ];

  const parcours = [
    {
      year: "2021",
      title: "Début en Licence IG",
      description: "Intégration de l'ENI Fianarantsoa en Informatique Générale"
    },
    {
      year: "2023",
      title: "Premier Stage",
      description: "Stage à la SPAT Toamasina - Étude et mise en place d'une architecture LAN et WAN 3-tier Cisco."
    },
    {
      year: "2024",
      title: "Deuxième Stage",
      description: "Retour à la SPAT - Mise en place d'un outil de gestion des menaces"
    },
    {
      year: "2026",
      title: "Stage BLUELINE",
      description: "Stage de fin d'études à Antananarivo - Mise en place d'un SOC enrichi par la Threat Intelligence (Wazuh, MISP, Cortex, TheHive)"
    },
    {
      year: "2027",
      title: "Diplôme d'Ingénieur",
      description: "Obtention du diplôme d'Ingénieur en Informatique."
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-50 border-indigo-200',
      pink: 'bg-pink-50 border-pink-200',
      cyan: 'bg-cyan-50 border-cyan-200',
      green: 'bg-green-50 border-green-200'
    };
    return colors[color] || 'bg-gray-50 border-gray-200';
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            À Propos de Moi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/90 text-lg sm:text-xl"
          >
            Découvrez mon parcours et ma passion pour l'infrastructure IT
          </motion.p>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <SlideInLeft className="flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src={profileImage}
                    alt="Portrait de KALOU Nick Hardi Hervé"
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </SlideInLeft>

            <SlideInRight>
              <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm mb-4">
                Ingénieur Systèmes, Réseaux &amp; Sécurité
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-indigo-600 mb-6">KALOU Nick Hardi Hervé</h2>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                Ingénieur Systèmes, Réseaux &amp; Sécurité, diplômé de l'ENI Fianarantsoa, passionné par la conception d'infrastructures robustes et sécurisées et par la détection des menaces (SOC, Threat Intelligence). J'aime résoudre des problèmes complexes et mettre en place des solutions qui évoluent avec les besoins.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                J'ai travaillé sur l'automatisation (Puppet, Ansible), la configuration d'équipements réseau (Mikrotik), la mise en place de VPN et OpenLDAP, ainsi que des déploiements cloud (AWS, OpenStack). Mes expériences comprennent la réalisation de projets pour le Port de Toamasina (SPAT) et BLUELINE.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Au-delà du technique, j'aime collaborer en équipe, apprendre de nouvelles technologies et contribuer à des projets qui ont un impact réel.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-3 bg-indigo-100 text-indigo-600 rounded-lg font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  Ingénieur ENI
                </div>
                <div className="px-6 py-3 bg-pink-100 text-pink-600 rounded-lg font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  15+ Projets
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-gray-900 mb-3">Centres d'intérêt</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm flex items-center gap-2 border border-blue-200">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/><path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/></svg>
                    Cloud Computing
                  </span>
                  <span className="px-4 py-2 bg-green-50 text-green-600 rounded-full text-sm flex items-center gap-2 border border-green-200">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/></svg>
                    Cybersécurité
                  </span>
                  <span className="px-4 py-2 bg-purple-50 text-purple-600 rounded-full text-sm flex items-center gap-2 border border-purple-200">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                    </svg>
                    DevOps
                  </span>
                  <span className="px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-sm flex items-center gap-2 border border-orange-200">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/></svg>
                    Automation
                  </span>
                </div>
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Mon Parcours */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center gap-2 mx-auto w-fit px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm mb-4">
              <TrendingUp className="w-4 h-4" />
              Parcours
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Mon Parcours</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-600 mx-auto"></div>
          </AnimatedSection>

          <div className="space-y-8">
            {parcours.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="flex gap-4 sm:gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg shadow-lg">
                      {item.year}
                    </div>
                  </div>
                  <div className="flex-1 bg-white border border-gray-100 rounded-xl shadow-md p-5 sm:p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Ce qui me guide */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center gap-2 mx-auto w-fit px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"/>
              </svg>
              Mes Valeurs
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ce qui me guide</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <div className={`${getColorClasses(value.color)} border rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1 text-center h-full`}>
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{value.description}</p>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700">
        <AnimatedSection className="max-w-4xl mx-auto px-6 text-center">
          <svg className="w-16 h-16 text-white/30 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <p className="text-xl sm:text-2xl lg:text-3xl text-white font-light italic mb-6">
            "La technologie devient précieuse quand elle crée du lien et enlève de la complexité"
          </p>
        </AnimatedSection>
      </section>

      <Footer />
    </>
  );
}