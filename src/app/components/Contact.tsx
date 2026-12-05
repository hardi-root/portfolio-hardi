import { Link } from 'react-router';
import { AnimatedSection } from './AnimatedSection';
import { Footer } from './Footer';

export function Contact() {
  return (
    <>
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 rounded-3xl shadow-xl p-8 sm:p-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Parlons de votre projet
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Je mets mes compétences au service de votre infrastructure.<br />
                Missions, audits, migrations cloud — j'ai la solution.
              </p>

              <Link
                to="/contact"
                className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 hover:-translate-y-0.5 hover:shadow-xl transition-all shadow-lg text-base sm:text-lg font-semibold"
              >
                Me contacter maintenant
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
