import { Server, Monitor, Wifi, Box, Cloud, Code } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedSection } from './AnimatedSection';

export function TechnologiesMaitrisees() {
  const technologies = [
    { name: "Windows Server", level: 80, icon: <Server className="w-6 h-6" />, color: "from-cyan-400 to-cyan-500" },
    { name: "Linux (Ubuntu/Debian)", level: 75, icon: <Monitor className="w-6 h-6" />, color: "from-cyan-400 to-cyan-500" },
    { name: "Cisco/Mikrotik", level: 75, icon: <Wifi className="w-6 h-6" />, color: "from-cyan-400 to-cyan-500" },
    { name: "Docker/Kubernetes", level: 80, icon: <Box className="w-6 h-6" />, color: "from-cyan-400 to-cyan-500" },
    { name: "AWS/OpenStack", level: 70, icon: <Cloud className="w-6 h-6" />, color: "from-cyan-400 to-cyan-500" },
    { name: "Python/Bash", level: 75, icon: <Code className="w-6 h-6" />, color: "from-cyan-400 to-cyan-500" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm mb-4">
            Stack Technique
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Technologies maîtrisées</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-indigo-600 mx-auto"></div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {technologies.map((tech, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center text-cyan-600">
                    {tech.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{tech.name}</h3>
                  </div>
                  <span className="text-lg font-bold text-cyan-600">{tech.level}%</span>
                </div>
                <div
                  className="h-2 bg-gray-200 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-label={`Niveau en ${tech.name}`}
                  aria-valuenow={tech.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${tech.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.level}%` }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.1, delay: 0.15 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
