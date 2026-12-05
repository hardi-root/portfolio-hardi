import { Link } from 'react-router';
import { Footer } from '../components/Footer';

export function NotFoundPage() {
  return (
    <>
      <section className="min-h-[70vh] pt-32 pb-20 flex items-center bg-gray-50">
        <div className="max-w-xl mx-auto px-6 text-center">
          <p className="text-7xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">404</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Page introuvable</h1>
          <p className="text-gray-600 mb-8">La page que vous cherchez n'existe pas ou a été déplacée.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
          >
            Retour à l'accueil
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
