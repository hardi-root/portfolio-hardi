import { Mail, Phone, MapPin, Clock, Github, Linkedin, Twitter } from 'lucide-react';
import { motion } from 'motion/react';

import { Footer } from '../components/Footer';
import { AnimatedSection, SlideInLeft, SlideInRight } from '../components/AnimatedSection';
import { ContactForm } from '../components/ContactForm';
import { GMAIL_COMPOSE_URL, openGmailCompose, SITE } from '../site';

export function ContactPage() {
  const faqs = [
    {
      question: "Quels sont vos délais de réponse ?",
      answer: "Je réponds généralement sous 24 à 48 heures ouvrables."
    },
    {
      question: "Quels types de projets prenez-vous en charge ?",
      answer: "Administration système, infrastructure cloud, sécurité réseau."
    },
    {
      question: "Acceptez-vous les missions à distance ?",
      answer: "Oui, je travaille aussi bien en présentiel qu'à distance."
    },
    {
      question: "Proposez-vous des services de conseil ?",
      answer: "Oui, je propose des audits, conseils et accompagnement technique."
    }
  ];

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
            Contactez-moi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/90 text-xl"
          >
            Parlons de votre projet
          </motion.p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-indigo-600 mb-4">Discutons de votre projet</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Ouvert aux collaborations et nouvelles missions. Pour toute question ou projet d'infrastructure, écrivez-moi.
            </p>
            <p className="text-gray-600 mt-2">
              Je réponds généralement sous 24 à 48 heures ouvrables. Au plaisir d’échanger avec vous !
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Contact Info */}
            <SlideInLeft>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Mes Coordonnées</h3>
                <p className="text-gray-600 mb-8">
                  N'hésitez pas à me contacter via les moyens ci-dessous ou via les réseaux sociaux.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    {/*
                      Lien Email : ouvre Gmail (Compose) dans un NOUVEL onglet via
                      window.open() (voir openGmailCompose ci-dessus).
                    */}
                    <a
                      href={GMAIL_COMPOSE_URL}
                      onClick={openGmailCompose}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-indigo-200 transition-colors"
                      aria-label="Envoyer un email à hervehardi@gmail.com"
                    >
                      <Mail className="w-6 h-6 text-indigo-600" aria-hidden="true" />
                    </a>
                    <div>
                      <div className="text-sm text-gray-500 font-semibold mb-1">Email</div>
                      <a
                        href={GMAIL_COMPOSE_URL}
                        onClick={openGmailCompose}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 font-semibold hover:underline"
                      >
                        hervehardi@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-pink-600" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-semibold mb-1">Téléphone</div>
                      <a href={SITE.phoneHref} className="text-pink-600 font-semibold hover:underline">
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-cyan-600" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-semibold mb-1">Localisation</div>
                      <p className="text-cyan-600 font-semibold">Antananarivo, Madagascar</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-green-600" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 font-semibold mb-1">Disponibilité</div>
                      <p className="text-green-600 font-semibold">Lun - Ven, 9h - 18h</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Retrouvez-moi sur :</h4>
                  <div className="flex gap-3">
                    <a
                      href={GMAIL_COMPOSE_URL}
                      onClick={openGmailCompose}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-lg bg-red-100 hover:bg-red-200 flex items-center justify-center text-red-600 transition-colors"
                      title="Email"
                      aria-label="Envoyer un email à hervehardi@gmail.com"
                    >
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="Profil GitHub (nouvel onglet)" className="w-12 h-12 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors" title="GitHub">
                      <Github className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Profil LinkedIn (nouvel onglet)" className="w-12 h-12 rounded-lg bg-indigo-100 hover:bg-indigo-200 flex items-center justify-center text-indigo-600 transition-colors" title="LinkedIn">
                      <Linkedin className="w-5 h-5" aria-hidden="true" />
                    </a>
                    <a href={SITE.x} target="_blank" rel="noopener noreferrer" aria-label="Profil X / Twitter (nouvel onglet)" className="w-12 h-12 rounded-lg bg-blue-100 hover:bg-blue-200 flex items-center justify-center text-blue-500 transition-colors" title="Twitter / X">
                      <Twitter className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </SlideInLeft>

            {/* Contact Form */}
            <SlideInRight>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 sm:p-8 border-t-4 border-t-indigo-500">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-moi un message</h3>
                <p className="text-gray-600 mb-6">Je vous répondrai dans les plus brefs délais</p>

                <ContactForm />
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm mb-4">
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <AnimatedSection key={index} delay={index * 0.1} className="h-full">
                <div className="bg-white border border-gray-100 rounded-xl shadow-md p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all h-full">
                  <h3 className="text-lg font-bold text-indigo-600 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
