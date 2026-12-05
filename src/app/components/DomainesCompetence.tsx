import { Server, Wifi, Cloud } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export function DomainesCompetence() {
  const domaines = [
    {
      title: "Administration Système",
      icon: <Server className="w-12 h-12" />,
      description: "Configuration et maintenance de serveurs Windows Server et Linux (Ubuntu, Debian). Gestion complète de l'infrastructure IT, automatisation avec Puppet et Ansible.",
      color: "from-indigo-500 to-indigo-600",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600"
    },
    {
      title: "Réseaux & Sécurité",
      icon: <Wifi className="w-12 h-12" />,
      description: "Configuration d'équipements réseau (Mikrotik, routeurs, switches), protocoles TCP/IP, DHCP, DNS, VPN, pare-feu et sécurité informatique avancée (IDS/IPS, SIEM).",
      color: "from-pink-500 to-pink-600",
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600"
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-12 h-12" />,
      description: "Déploiement d'applications sur AWS, infrastructure cloud privée avec OpenStack, virtualisation (VMware, Hyper-V, VirtualBox), Docker et conteneurisation.",
      color: "from-cyan-500 to-cyan-600",
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-600"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Domaines de Compétence</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto"></div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {domaines.map((domaine, index) => (
            <AnimatedSection key={index} delay={index * 0.1} className="h-full">
              <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 h-full">
                <div className={`h-2 bg-gradient-to-r ${domaine.color}`}></div>
                <div className="p-8">
                  <div className={`w-20 h-20 ${domaine.iconBg} rounded-2xl flex items-center justify-center mb-6 ${domaine.iconColor}`}>
                    {domaine.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{domaine.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{domaine.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
