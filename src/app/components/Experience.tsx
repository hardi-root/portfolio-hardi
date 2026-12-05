import { Server, Wifi, Briefcase, GraduationCap, Shield, Database, Cloud, Code, Layers, Lock, HardDrive, Network, Globe, Container, GitBranch, Terminal, FileText, Settings, MapPin, Award, Rocket, Trophy, Target, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedSection, ScaleIn, SlideInLeft, SlideInRight } from './AnimatedSection';

export function Experience() {
  const experiences = [
    {
      period: "Juin 2026 - Novembre 2026",
      title: "Stage de fin d'études - BLUELINE",
      location: "Antananarivo",
      icon: <Shield className="w-6 h-6" />,
      color: "indigo",
      responsibilities: [
        "Déploiement et configuration de Wazuh (SIEM/XDR) pour la collecte et l'analyse des logs",
        "Intégration de MISP pour enrichir les alertes avec des indicateurs de compromission (IoC)",
        "Gestion des incidents avec TheHive et analyse des observables avec Cortex",
        "Évaluation de l'impact de la Threat Intelligence sur la détection proactive des menaces"
      ],
      quote: "Mise en place d'un SOC enrichi par la Threat Intelligence : évaluation de l'impact sur la détection proactive des menaces.",
      tags: ["Wazuh", "MISP", "Cortex", "TheHive", "SOC", "Threat Intelligence"]
    },
    {
      period: "Août 2024 - Novembre 2024",
      title: "Stage - SPAT (Société du Port à Gestion Autonome) - 2e Stage",
      location: "Toamasina",
      icon: <Wifi className="w-6 h-6" />,
      color: "pink",
      responsibilities: [
        "Analyse des besoins en sécurité : étude de l'environnement système et réseau afin d'identifier les sources potentielles de menaces et définir les exigences de l'outil de gestion des menaces.",
        "Étude d'architecture de sécurité : conception d'une architecture intégrant les solutions de détection, de collecte et de corrélation des événements de sécurité (SIEM, IDS/IPS, EDR).",
        "Déploiement de l'infrastructure de sécurité : installation et configuration des composants de l'outil (serveurs de collecte, agents, capteurs réseau, plateformes de monitoring)."
      ],
      quote: "Automatisation, sécurité, gestion de projets et administration avancée.",
      tags: ["Suricata", "Zeek", "ELK"]
    },
    {
      period: "Septembre 2023 - Décembre 2023",
      title: "Stage - SPAT (Société du Port à Gestion Autonome) - 1er Stage",
      location: "Toamasina",
      icon: <Briefcase className="w-6 h-6" />,
      color: "cyan",
      responsibilities: [
        "Étude de l'infrastructure réseau existante et analyse des besoins",
        "Conception d'une architecture LAN et WAN selon le modèle hiérarchique 3-tier Cisco (cœur, distribution, accès)",
        "Configuration des switches et routeurs Cisco"
      ],
      quote: "Étude et mise en place d'une architecture LAN et WAN - 3-tier CISCO Network Design.",
      tags: ["Cisco", "LAN/WAN", "Switching", "Routage", "TCP/IP"]
    }
  ];

  const formations = [
    {
      title: "Diplôme d'Ingénieur - Master 2 Informatique Générale (IG)",
      school: "ENI Fianarantsoa",
      period: "2024-2026",
      specialization: "Administration Système, Réseaux, Sécurité Informatique",
      color: "indigo",
      tags: ["Infrastructure cloud", "Cybersécurité", "Virtualisation", "Réseaux avancés"]
    },
    {
      title: "Licence - Informatique Générale",
      school: "ENI Fianarantsoa",
      period: "2021-2024",
      specialization: "Administration Système et Réseaux",
      color: "cyan",
      tags: ["Systèmes d'exploitation", "Protocoles réseaux", "Bases de données", "Scripting", "Support utilisateur"]
    }
  ];

  const projects = [
    {
      title: "Configuration Mikrotik avancée",
      category: "Configuration Réseau",
      description: "Setup complet incluant NAT, Port Forward et DHCP Core pour gestion fiable de trafic et de deux sous-réseaux. Stockage optimisé et meilleure répartition de la bande passante.",
      icon: <Wifi className="w-8 h-8 text-purple-600" />,
      color: "purple",
      tags: ["Mikrotik", "NAT", "DHCP", "Routage"]
    },
    {
      title: "Serveur Proxy",
      category: "Filtrage de Contenu",
      description: "Implémentation d'un proxy pour filtrage du contenu et optimisation des ressources réseau. Réduction de la consommation de bande passante et meilleure expérience utilisateur.",
      icon: <Shield className="w-8 h-8 text-cyan-600" />,
      color: "cyan",
      tags: ["Proxy", "Filtrage", "Performance", "Cache"]
    },
    {
      title: "VPN nomade & Authentification centralisée",
      category: "Sécurité d'accès",
      description: "Gestion des accès nomades via VPNs nomades et centralisation des identités avec OpenLDAP. Simplification de la gestion des accès pour les utilisateurs.",
      icon: <Lock className="w-8 h-8 text-pink-600" />,
      color: "pink",
      tags: ["VPN", "OpenLDAP", "Authentification", "Sécurité d'accès"]
    },
    {
      title: "3-tier Cisco design H.A infrastructure",
      category: "Architecture Réseau Haute Disponibilité",
      description: "Design et implémentation d'une architecture réseau trois tiers avec Cisco. Garantit la haute disponibilité et la redondance de l'infrastructure réseau critique.",
      icon: <Network className="w-8 h-8 text-indigo-600" />,
      color: "indigo",
      tags: ["Cisco", "Architecture 3-tier", "H.A", "Réseau"]
    },
    {
      title: "Pfsense: dual wan, portail captif",
      category: "Pare-feu et Gestion de Connexion",
      description: "Configuration avancée de Pfsense avec dual-wan et architecture de portail captif pour l'authentification utilisateur. Gestion fine de la bande passante et du trafic réseau.",
      icon: <Shield className="w-8 h-8 text-green-600" />,
      color: "green",
      tags: ["Pfsense", "Dual WAN", "Portal Captif", "Firewall"]
    },
    {
      title: "Docker & Containerisation",
      category: "Containerisation d'Applications",
      description: "Conteneurisation d'applications avec Docker. Configuration de Docker Compose, création d'images personnalisées et gestion des volumes pour la persistance des données.",
      icon: <Container className="w-8 h-8 text-blue-600" />,
      color: "blue",
      tags: ["Docker", "Docker Compose", "Containerisation", "DevOps"]
    },
    {
      title: "Ansible Automation",
      category: "Configuration Management",
      description: "Automatisation de la configuration des serveurs avec Ansible. Création de playbooks pour le déploiement standardisé d'applications et la gestion centralisée des configurations.",
      icon: <Settings className="w-8 h-8 text-blue-600" />,
      color: "blue",
      tags: ["Ansible", "Playbooks", "Automation", "Configuration Management"]
    },
    {
      title: "Monitoring avec Prometheus & Grafana",
      category: "Supervision Infrastructure",
      description: "Mise en place d'une solution de monitoring complète avec Prometheus pour la collecte de métriques et Grafana pour la visualisation des données. Alerting personnalisé.",
      icon: <Layers className="w-8 h-8 text-orange-600" />,
      color: "orange",
      tags: ["Prometheus", "Grafana", "Monitoring", "Alerting"]
    },
    {
      title: "Sécurisation des serveurs Web : Certification SSL",
      category: "Chiffrement et Sécurité HTTPS",
      description: "Configuration et déploiement de certificats SSL/TLS pour sécuriser les communications web. Garantit l'intégrité et la confidentialité des données en transit.",
      icon: <Lock className="w-8 h-8 text-green-600" />,
      color: "green",
      tags: ["SSL/TLS", "Certificat", "HTTPS", "Sécurité Web"]
    },
    {
      title: "Base de données haute disponibilité",
      category: "Réalisation MySQL/MariaDB",
      description: "Configuration et réplication maître-esclave pour MySQL/MariaDB. Mise en place de solutions de haute disponibilité pour garantir la continuité de service.",
      icon: <Database className="w-8 h-8 text-pink-600" />,
      color: "pink",
      tags: ["MySQL", "MariaDB", "Réplication", "H.A"]
    },
    {
      title: "Zabbix pour supervision réseau",
      category: "Supervision Réseau",
      description: "Déploiement de Zabbix pour la supervision des équipements réseaux, serveurs et services. Création de dashboards personnalisés et alerting proactif.",
      icon: <Network className="w-8 h-8 text-red-600" />,
      color: "red",
      tags: ["Zabbix", "Supervision", "Réseau", "Alerting"]
    },
    {
      title: "Kubernetes Orchestration",
      category: "Orchestration de Conteneurs",
      description: "Mise en place d'un cluster Kubernetes pour l'orchestration de conteneurs. Déploiement d'applications en haute disponibilité, gestion des services, volumes et ingress.",
      icon: <Container className="w-8 h-8 text-blue-600" />,
      color: "blue",
      tags: ["Kubernetes", "Orchestration", "Conteneurs", "DevOps"]
    },
    {
      title: "CI/CD Pipeline avec GitLab CI",
      category: "Intégration et Déploiement Continu",
      description: "Configuration de pipelines CI/CD avec GitLab CI pour l'intégration avec tous les outils, builds et déploiements automatisés. Intégration avec Docker et Kubernetes.",
      icon: <GitBranch className="w-8 h-8 text-orange-600" />,
      color: "orange",
      tags: ["GitLab CI", "CI/CD", "Automation", "DevOps"]
    },
    {
      title: "Elastic Stack (ELK) pour logs",
      category: "Centralisation des Logs",
      description: "Déploiement de la stack Elasticsearch, Logstash, Kibana pour la centralisation, analyse et visualisation des logs. Amélioration de la traçabilité et du debugging.",
      icon: <FileText className="w-8 h-8 text-orange-600" />,
      color: "orange",
      tags: ["Elasticsearch", "Logstash", "Kibana", "Log Management"]
    },
    {
      title: "Backup & Recovery avec Bacula",
      category: "Sauvegarde et Restauration",
      description: "Mise en place d'une solution de sauvegarde centralisée avec Bacula. Planification des backups, gestion des rotations et procédures de restauration.",
      icon: <HardDrive className="w-8 h-8 text-gray-600" />,
      color: "gray",
      tags: ["Bacula", "Backup", "Recovery", "Sauvegarde"]
    },
    {
      title: "Active Directory & GPO",
      category: "Gestion d'Annuaire Windows",
      description: "Déploiement et administration d'Active Directory sous Windows Server. Gestion des utilisateurs, groupes et stratégies de groupe (GPO).",
      icon: <Server className="w-8 h-8 text-blue-600" />,
      color: "blue",
      tags: ["Active Directory", "Windows Server", "GPO", "Annuaire"]
    },
    {
      title: "Firewall Fortinet",
      category: "Sécurité Périmétrique",
      description: "Configuration et administration de firewalls Fortinet. Mise en place de politiques de sécurité, VPN site-to-site et filtrage avancé.",
      icon: <Shield className="w-8 h-8 text-red-600" />,
      color: "red",
      tags: ["Fortinet", "Firewall", "VPN", "Sécurité"]
    },
    {
      title: "WireGuard VPN",
      category: "VPN Moderne et Léger",
      description: "Déploiement de WireGuard pour des connexions VPN modernes, performantes et sécurisées. Configuration des tunnels et gestion des clés.",
      icon: <Lock className="w-8 h-8 text-green-600" />,
      color: "green",
      tags: ["WireGuard", "VPN", "Sécurité", "Tunneling"]
    },
    {
      title: "Terraform Infrastructure as Code",
      category: "Infrastructure automatisée",
      description: "Utilisation de Terraform pour la gestion d'infrastructure as code. Provisionnement automatisé sur AWS et OpenStack.",
      icon: <Code className="w-8 h-8 text-purple-600" />,
      color: "purple",
      tags: ["Terraform", "IaC", "AWS", "OpenStack"]
    },
    {
      title: "Samba & NFS partage fichiers",
      category: "Partage de Fichiers Réseau",
      description: "Configuration de serveurs Samba et NFS pour le partage de fichiers entre environnements Windows et Linux. Gestion des permissions et quotas.",
      icon: <HardDrive className="w-8 h-8 text-green-600" />,
      color: "green",
      tags: ["Samba", "NFS", "Partage fichiers", "Réseau"]
    },
    {
      title: "Mail Server Postfix & Dovecot",
      category: "Serveur de Messagerie",
      description: "Mise en place d'un serveur mail complet avec Postfix pour le SMTP et Dovecot pour IMAP/POP3. Configuration anti-spam (SPF, DKIM, DMARC).",
      icon: <Globe className="w-8 h-8 text-purple-600" />,
      color: "purple",
      tags: ["Postfix", "Dovecot", "SMTP", "Mail Server"]
    },
    {
      title: "HAProxy Load Balancer",
      category: "Répartition de Charge",
      description: "Configuration de HAProxy pour répartir le trafic entre applications web. Gestion des sessions, health checks et haute disponibilité.",
      icon: <Network className="w-8 h-8 text-orange-600" />,
      color: "orange",
      tags: ["HAProxy", "Load Balancing", "H.A", "Réseaux"]
    },
    {
      title: "Virtualisation des serveurs avec Proxmox VE",
      category: "Infrastructure Virtualisée",
      description: "Déploiement d'une plateforme de virtualisation Proxmox VE pour la gestion centralisée des machines virtuelles. Optimisation des ressources matérielles et facilitation de la scalabilité.",
      icon: <Cloud className="w-8 h-8 text-cyan-600" />,
      color: "cyan",
      tags: ["Proxmox VE", "Virtualisation", "VM Management", "Infrastructure"]
    },
    {
      title: "Nginx : reverse proxy, loadbalancing, ssl",
      category: "Serveur Web et Optimisation",
      description: "Configuration complète de Nginx comme reverse proxy et load balancer avec SSL/TLS. Distribution intelligente du trafic, optimisation des performances et gestion de la haute disponibilité.",
      icon: <Globe className="w-8 h-8 text-orange-600" />,
      color: "orange",
      tags: ["Nginx", "Reverse Proxy", "Load Balancing", "SSL/TLS"]
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      purple: 'bg-purple-50 border-purple-200',
      cyan: 'bg-cyan-50 border-cyan-200',
      pink: 'bg-pink-50 border-pink-200',
      indigo: 'bg-indigo-50 border-indigo-200',
      green: 'bg-green-50 border-green-200',
      blue: 'bg-blue-50 border-blue-200',
      orange: 'bg-orange-50 border-orange-200',
      red: 'bg-red-50 border-red-200',
      gray: 'bg-gray-50 border-gray-200'
    };
    return colors[color] || 'bg-gray-50 border-gray-200';
  };

  const getTagColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      purple: 'bg-purple-100 text-purple-700 border-purple-300',
      cyan: 'bg-cyan-100 text-cyan-700 border-cyan-300',
      pink: 'bg-pink-100 text-pink-700 border-pink-300',
      indigo: 'bg-indigo-100 text-indigo-700 border-indigo-300',
      green: 'bg-green-100 text-green-700 border-green-300',
      blue: 'bg-blue-100 text-blue-700 border-blue-300',
      orange: 'bg-orange-100 text-orange-700 border-orange-300',
      red: 'bg-red-100 text-red-700 border-red-300',
      gray: 'bg-gray-100 text-gray-700 border-gray-300'
    };
    return colors[color] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getExpColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      indigo: 'bg-indigo-100 text-indigo-600',
      pink: 'bg-pink-100 text-pink-600',
      cyan: 'bg-cyan-100 text-cyan-600'
    };
    return colors[color] || 'bg-gray-100 text-gray-600';
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-6 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            Expérience Professionnelle
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/90 text-lg mb-8"
          >
            Parcours académique, expériences professionnelles et projets techniques
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto mt-12">
            {[
              { value: "5+", label: "Années d'études IT" },
              { value: "15+", label: "Projets réalisés" },
              { value: "15+", label: "Technologies maîtrisées" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20"
              >
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expériences & Stages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm mb-4">
              Parcours Professionnel
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Expériences & Stages</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Un parcours riche en expériences techniques et professionnelles
            </p>
          </AnimatedSection>

          <div className="relative">
            {/* Ligne de la frise : à gauche sur mobile, au centre sur ordinateur */}
            <div className="absolute left-7 md:left-1/2 md:-translate-x-1/2 top-0 h-full w-1 rounded-full bg-gradient-to-b from-indigo-200 via-purple-200 to-cyan-200" aria-hidden="true"></div>

            <ol className="space-y-12">
              {experiences.map((exp, index) => {
                const even = index % 2 === 0;
                const First = even ? SlideInLeft : SlideInRight;
                const Second = even ? SlideInRight : SlideInLeft;
                const borderColor = index === 0 ? 'border-indigo-300' : index === 1 ? 'border-pink-300' : 'border-cyan-300';
                return (
                  <li
                    key={index}
                    className={`relative flex flex-col gap-4 pl-20 md:pl-0 md:items-center md:gap-8 ${even ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Poste, période, lieu et outils */}
                    <First delay={index * 0.1} className={`md:flex-1 ${even ? 'md:text-right' : 'md:text-left'}`}>
                      <div className={`md:inline-block w-full md:w-auto text-left ${even ? 'md:text-right' : 'md:text-left'} bg-white border-2 ${borderColor} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow`}>
                        <div className="text-sm font-semibold text-indigo-600 mb-2">{exp.period}</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.title}</h3>
                        <div className={`flex items-center gap-2 text-gray-600 mb-4 ${even ? 'md:justify-end' : ''}`}>
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                        <div className={`flex flex-wrap gap-2 ${even ? 'md:justify-end' : ''}`}>
                          {exp.tags.map((tag, i) => (
                            <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </First>

                    {/* Pastille centrale */}
                    <motion.div
                      initial={{ scale: 0.6 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute left-0 top-0 md:static flex-shrink-0 w-14 h-14 ${getExpColorClasses(exp.color)} rounded-full flex items-center justify-center border-4 border-white shadow-lg z-10`}
                      aria-hidden="true"
                    >
                      {exp.icon}
                    </motion.div>

                    {/* Responsabilités */}
                    <Second delay={index * 0.1 + 0.05} className="md:flex-1">
                      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                        <div className="flex items-center gap-2 text-indigo-600 mb-3">
                          <Award className="w-5 h-5" aria-hidden="true" />
                          <span className="font-semibold">Responsabilités</span>
                        </div>
                        <ul className="space-y-2 mb-4">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                              <span className="text-indigo-600 mt-1" aria-hidden="true">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="border-l-4 border-indigo-300 pl-4 py-2 bg-indigo-50/50 rounded italic text-sm text-gray-700">
                          {exp.quote}
                        </div>
                      </div>
                    </Second>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Profile Card */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <SlideInLeft className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white text-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Ingénieur Systèmes,</h3>
              <h3 className="text-2xl font-bold mb-8">Réseaux &amp; Sécurité</h3>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-3xl font-bold mb-1">5+</div>
                  <div className="text-sm text-white/80">Années d'études</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">15+</div>
                  <div className="text-sm text-white/80">Projets réalisés</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">15+</div>
                  <div className="text-sm text-white/80">Technologies maîtrisées</div>
                </div>
              </div>
            </SlideInLeft>

            <SlideInRight delay={0.1} className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
              <div className="flex items-center gap-2 text-indigo-600 mb-4">
                <Target className="w-6 h-6" />
                <h4 className="text-lg font-bold">Spécialisation</h4>
              </div>
              <p className="text-gray-700 mb-6">Expert en Infrastructure IT, Cloud, et Sécurité Informatique</p>

              <div className="flex items-center gap-2 text-indigo-600 mb-4">
                <Zap className="w-6 h-6" />
                <h4 className="text-lg font-bold">Compétences clés</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Cloud (AWS, OpenStack, Proxmox)", "Architecture Réseaux & Sécurité", "Administration Système", "DevOps & Déploiement", "Leadership IT"].map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-sm border border-indigo-200">
                    {skill}
                  </span>
                ))}
              </div>
            </SlideInRight>
          </div>
        </div>
      </section>

      {/* Parcours Scolaire */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm mb-4">
              <GraduationCap className="w-4 h-4" />
              Formation Académique
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Parcours Scolaire</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-600 mx-auto"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {formations.map((formation, index) => (
              <AnimatedSection key={index} delay={index * 0.2} className="h-full">
                <div className={`bg-white border-2 ${index === 0 ? 'border-indigo-200' : 'border-cyan-200'} rounded-2xl overflow-hidden hover:shadow-xl transition-shadow h-full`}>
                  <div className={`h-2 ${index === 0 ? 'bg-gradient-to-r from-indigo-500 to-indigo-600' : 'bg-gradient-to-r from-cyan-500 to-cyan-600'}`}></div>
                  <div className="p-8">
                    <div className={`w-16 h-16 ${index === 0 ? 'bg-indigo-100 text-indigo-600' : 'bg-cyan-100 text-cyan-600'} rounded-xl flex items-center justify-center mb-4`}>
                      <GraduationCap className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{formation.title}</h3>
                    <div className="text-indigo-600 font-semibold mb-1">{formation.school}</div>
                    <div className="text-sm text-gray-500 mb-4">Période: {formation.period}</div>
                    <div className="text-sm text-gray-700 mb-4">
                      <span className="font-semibold">Spécialisation:</span> {formation.specialization}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formation.tags.map((tag, i) => (
                        <span key={i} className={`px-3 py-1 ${index === 0 ? 'bg-indigo-100 text-indigo-700 border-indigo-200' : 'bg-cyan-100 text-cyan-700 border-cyan-200'} rounded-full text-xs border`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Réalisations & Projets */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm mb-4">
              <Code className="w-4 h-4" />
              Projets Techniques
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Réalisations & Projets</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Découvrez mes projets techniques réalisés dans différents domaines : infrastructure, réseaux, sécurité, cloud et DevOps
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ScaleIn key={index} delay={(index % 6) * 0.05} className="h-full">
                <div className={`${getColorClasses(project.color)} border rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 h-full flex flex-col`}>
                  <div className={`w-16 h-16 ${getColorClasses(project.color)} rounded-lg flex items-center justify-center mb-4 border`}>
                    {project.icon}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-sm font-semibold text-indigo-600 mb-3">{project.category}</p>
                  <p className="text-gray-700 mb-4 leading-relaxed text-sm flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-2 py-1 text-xs rounded-full border ${getTagColorClasses(project.color)}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}