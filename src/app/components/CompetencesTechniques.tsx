import { Monitor, Code2, Server, Wifi, Cloud, MessageSquare, Users, Lightbulb, Target, Rocket, TrendingUp, GraduationCap, Award, Code } from 'lucide-react';
import { AnimatedSection, ScaleIn, StaggerContainer, StaggerItem } from './AnimatedSection';

export function CompetencesTechniques() {
  const technicalSkills = [
    {
      category: "Frontend",
      icon: <Monitor className="w-6 h-6 text-indigo-600" />,
      color: "indigo",
      subtitle: "2 technologies maîtrisées",
      skills: [
        { name: "HTML/CSS", level: 80, description: "Maîtrise complète du HTML5 et CSS3 avancé. Création de mises en page responsives et accessibles." },
        { name: "Bootstrap/Tailwind", level: 75, description: "Frameworks CSS pour développement rapide et designs professionnels et contemporains." }
      ]
    },
    {
      category: "Langages",
      icon: <Code2 className="w-6 h-6 text-pink-600" />,
      color: "pink",
      subtitle: "2 technologies maîtrisées",
      skills: [
        { name: "Python", level: 80, description: "Langage polyvalent pour automation, scripts système et développement backend. Librairies scientifiques et DevOps." },
        { name: "Bases de données", level: 75, description: "MySQL, PostgreSQL, MongoDB. Conception de schémas, requêtes optimisées et administration BDD." }
      ]
    },
    {
      category: "Systèmes & Virtualisation",
      icon: <Server className="w-6 h-6 text-cyan-600" />,
      color: "cyan",
      subtitle: "3 technologies maîtrisées",
      skills: [
        { name: "Linux", level: 90, description: "Administration complète (Ubuntu, Debian), gestion des utilisateurs, permissions et services système. Shell scripting avancé." },
        { name: "Windows Server", level: 85, description: "Gestion des domaines Active Directory, stratégies de groupe et services réseau d'entreprise." },
        { name: "Virtualisation", level: 85, description: "Proxmox, VirtualBox et VMWare. Création de machines virtuelles et gestion de ressources optimisées." }
      ]
    },
    {
      category: "Réseaux & Sécurité",
      icon: <Wifi className="w-6 h-6 text-green-600" />,
      color: "green",
      subtitle: "3 technologies maîtrisées",
      skills: [
        { name: "Protocoles Réseaux", level: 85, description: "TCP/IP, DNS, DHCP, VLAN, VPN. Configuration et déploiement des protocoles fondamentaux." },
        { name: "Équipements Réseau", level: 80, description: "Mikrotik, routeurs, switches et pare-feu. Configuration avancée de topologies réseaux complexes." },
        { name: "Sécurité Informatique", level: 75, description: "IDS/IPS, chiffrement, SIEM. Prévention des menaces et monitoring de la sécurité." }
      ]
    },
    {
      category: "Cloud & DevOps",
      icon: <Cloud className="w-6 h-6 text-orange-600" />,
      color: "orange",
      subtitle: "4 technologies maîtrisées",
      skills: [
        { name: "AWS", level: 70, description: "Déploiement d'applications sur EC2, gestion de RDS et load balancing. Infrastructure as Code." },
        { name: "OpenStack", level: 70, description: "Infrastructure cloud privée, gestion des instances et des réseaux virtuels." },
        { name: "Docker & Kubernetes", level: 75, description: "Conteneurisation d'applications, orchestration et déploiement en production." },
        { name: "Automation", level: 80, description: "Ansible, Puppet, Terraform pour automatisation d'infrastructure et gestion de configuration." }
      ]
    }
  ];

  const softSkills = [
    {
      title: "Communication",
      icon: <MessageSquare className="w-10 h-10 text-indigo-400" />,
      description: "Aptitude à vulgariser des concepts techniques de manière claire, à l'écrit comme à l'oral.",
      color: "indigo"
    },
    {
      title: "Travail d'équipe",
      icon: <Users className="w-10 h-10 text-purple-400" />,
      description: "Travail efficace en équipe dans des environnements multidisciplinaires et multiculturels.",
      color: "purple"
    },
    {
      title: "Résolution de problèmes",
      icon: <Lightbulb className="w-10 h-10 text-pink-400" />,
      description: "Approche analytique et méthodique pour identifier et résoudre des problèmes complexes.",
      color: "pink"
    },
    {
      title: "Adaptabilité",
      icon: <TrendingUp className="w-10 h-10 text-cyan-400" />,
      description: "Apprentissage rapide des nouvelles technologies et forte capacité d'adaptation",
      color: "cyan"
    },
    {
      title: "Leadership",
      icon: <Target className="w-10 h-10 text-orange-400" />,
      description: "Leadership et capacité à motiver une équipe vers des objectifs communs.",
      color: "orange"
    },
    {
      title: "Autonomie",
      icon: <Rocket className="w-10 h-10 text-green-400" />,
      description: "Capacité à travailler de manière indépendante et à prendre des initiatives.",
      color: "green"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      indigo: 'from-indigo-500 to-indigo-600',
      pink: 'from-pink-500 to-pink-600',
      cyan: 'from-cyan-500 to-cyan-600',
      green: 'from-green-500 to-green-600',
      orange: 'from-orange-500 to-orange-600',
      purple: 'from-purple-500 to-purple-600'
    };
    return colors[color] || 'from-gray-500 to-gray-600';
  };

  const getIconBgColor = (color: string) => {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-100',
      pink: 'bg-pink-100',
      cyan: 'bg-cyan-100',
      green: 'bg-green-100',
      orange: 'bg-orange-100',
      purple: 'bg-purple-100'
    };
    return colors[color] || 'bg-gray-100';
  };

  const getSoftSkillBgColor = (color: string) => {
    const colors: Record<string, string> = {
      indigo: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
      purple: 'bg-gradient-to-br from-purple-50 to-purple-100',
      pink: 'bg-gradient-to-br from-pink-50 to-pink-100',
      cyan: 'bg-gradient-to-br from-cyan-50 to-cyan-100',
      orange: 'bg-gradient-to-br from-orange-50 to-orange-100',
      green: 'bg-gradient-to-br from-green-50 to-green-100'
    };
    return colors[color] || 'bg-gray-100';
  };

  return (
    <section id="competences" className="pt-32 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-20 py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 rounded-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Compétences</h1>
          <p className="text-white/90 text-lg">Expertise technique et professionnelle</p>
        </AnimatedSection>

        {/* Technical Skills */}
        <div className="mb-20">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm mb-4">
              <Monitor className="w-4 h-4" />
              Expertise Technique
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Compétences Techniques</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Expertise en administration système, réseaux, infrastructure cloud et développement frontend
            </p>
          </AnimatedSection>

          <div className="space-y-16">
            {technicalSkills.map((category, idx) => (
              <div key={idx}>
                <AnimatedSection className="flex items-center gap-3 mb-8">
                  <div className={`w-14 h-14 ${getIconBgColor(category.color)} rounded-xl flex items-center justify-center`}>
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
                    <p className="text-sm text-gray-500">{category.subtitle}</p>
                  </div>
                </AnimatedSection>

                <div className="grid md:grid-cols-2 gap-8">
                  {category.skills.map((skill, index) => (
                    <AnimatedSection key={index} delay={index * 0.05}>
                      <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className={`font-bold text-lg bg-gradient-to-r ${getColorClasses(category.color)} bg-clip-text text-transparent`}>
                            {skill.name}
                          </h4>
                          <span className={`text-lg font-bold bg-gradient-to-r ${getColorClasses(category.color)} bg-clip-text text-transparent`}>
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-3">
                          <div
                            className={`h-full bg-gradient-to-r ${getColorClasses(category.color)} transition-all duration-1000 rounded-full`}
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{skill.description}</p>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="mt-32">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm mb-4">
              <Users className="w-4 h-4" />
              Savoir-être
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Compétences Transversales</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <ScaleIn key={index} delay={index * 0.1}>
                <div className={`${getSoftSkillBgColor(skill.color)} rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100`}>
                  <div className="flex justify-center mb-4">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 text-center mb-3">{skill.title}</h3>
                  <p className="text-gray-700 text-center text-sm leading-relaxed">{skill.description}</p>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>

        {/* Formations & Réalisations */}
        <div className="mt-32 bg-gray-50 -mx-6 px-6 py-20 rounded-3xl">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm mb-4">
              <GraduationCap className="w-4 h-4" />
              Excellence
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Formations & Réalisations</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <ScaleIn className="bg-white rounded-xl shadow-lg border-t-4 border-t-indigo-500 p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Apprentissage Continu</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600 mt-1">•</span>
                  <span>AWS Solutions Architect</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600 mt-1">•</span>
                  <span>Formation Kubernetes & Docker</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600 mt-1">•</span>
                  <span>Spécialisation Cybersecurity essentials</span>
                </li>
              </ul>
            </ScaleIn>

            <ScaleIn delay={0.1} className="bg-white rounded-xl shadow-lg border-t-4 border-t-pink-500 p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
                <Code className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Projets Pratiques</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-pink-600 mt-1">•</span>
                  <span>Infrastructure cloud hybride (AWS + OpenStack)</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-pink-600 mt-1">•</span>
                  <span>Automation de déploiement avec Ansible</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-pink-600 mt-1">•</span>
                  <span>Monitoring et alerting avec SIEM (ELK)</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-pink-600 mt-1">•</span>
                  <span>Architecture réseau 3-tier Cisco HA</span>
                </li>
              </ul>
            </ScaleIn>

            <ScaleIn delay={0.2} className="bg-white rounded-xl shadow-lg border-t-4 border-t-cyan-500 p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-cyan-100 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Expertise Reconnue</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-cyan-600 mt-1">•</span>
                  <span>Expert en architecture réseau</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-cyan-600 mt-1">•</span>
                  <span>Spécialiste en sécurité informatique</span>
                </li>
                <li className="flex items-start gap-2 text-gray-700">
                  <span className="text-cyan-600 mt-1">•</span>
                  <span>Administrateur système</span>
                </li>
              </ul>
            </ScaleIn>
          </div>
        </div>

        {/* Technologies & Outils */}
        <div className="mt-32 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <AnimatedSection className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Technologies & Outils</h2>
              <p className="text-gray-600">Stack technique quotidienne</p>
            </AnimatedSection>

            <StaggerContainer className="flex flex-wrap justify-center gap-3" staggerDelay={0.04}>
              {["Linux", "Windows Server", "Python", "Docker", "Kubernetes", "AWS", "Ansible", "Git", "MySQL", "MongoDB", "Nginx", "Prometheus", "Grafana"].map((tech, index) => (
                <StaggerItem key={index}>
                  <span className="px-5 py-2 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200 font-medium hover:bg-indigo-100 transition-colors inline-block">
                    {tech}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}