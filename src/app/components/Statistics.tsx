import { Briefcase, Award, Rocket, Heart } from 'lucide-react';
import { ScaleIn } from './AnimatedSection';

export function Statistics() {
  const stats = [
    {
      icon: <Briefcase className="w-12 h-12" />,
      value: "5+",
      label: "Années d'études en informatique"
    },
    {
      icon: <Award className="w-12 h-12" />,
      value: "15+",
      label: "Technologies maîtrisées"
    },
    {
      icon: <Rocket className="w-12 h-12" />,
      value: "15+",
      label: "Projets réalisés"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      value: "100%",
      label: "Dévouement & rigueur"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat, index) => (
            <ScaleIn key={index} delay={index * 0.1} className="h-full">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 sm:p-8 text-center h-full hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20">
                <div className="flex justify-center mb-4 text-white" aria-hidden="true">
                  {stat.icon}
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/90 text-sm sm:text-base">{stat.label}</div>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}
