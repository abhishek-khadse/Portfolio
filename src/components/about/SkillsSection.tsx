import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../common/SectionTitle';
import { Shield, Terminal, Search, Code } from 'lucide-react';

const skillCategories = [
  {
    category: '🎯 Web App Pentesting',
    icon: <Shield className="w-6 h-6 text-accent-500" />,
    color: 'from-red-500/20 to-orange-500/10 border-red-500/40',
    skills: [
      'Burp Suite Pro',
      'OWASP Top 10',
      'IDOR / BOLA',
      'Stored & Reflected XSS',
      'SQL Injection',
      'SSRF',
      'Broken Auth & Session',
      'Insecure File Upload',
      'XXE Injection',
      'CSRF',
    ],
  },
  {
    category: '🔍 Recon & Enumeration',
    icon: <Search className="w-6 h-6 text-accent-500" />,
    color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/40',
    skills: [
      'Nmap',
      'Subfinder',
      'Amass',
      'ffuf / Gobuster',
      'Shodan',
      'WHOIS / crt.sh',
      'Nikto',
      'Nuclei',
      'theHarvester',
      'OSINT Techniques',
    ],
  },
  {
    category: '💣 Exploitation',
    icon: <Terminal className="w-6 h-6 text-accent-500" />,
    color: 'from-purple-500/20 to-pink-500/10 border-purple-500/40',
    skills: [
      'Metasploit',
      'SQLmap',
      'Hydra',
      'John the Ripper',
      'Wireshark',
      'Kali Linux',
      'Exploit Development (basic)',
      'Privilege Escalation',
      'Reverse Shells',
      'Payload Crafting',
    ],
  },
  {
    category: '🐍 Scripting & Tooling',
    icon: <Code className="w-6 h-6 text-accent-500" />,
    color: 'from-green-500/20 to-teal-500/10 border-green-500/40',
    skills: [
      'Python',
      'Bash',
      'Requests / BeautifulSoup',
      'Custom Recon Scripts',
      'Report Automation',
      'Git & GitHub',
      'Docker (basic)',
      'Linux Administration',
      'API Testing',
      'REST / GraphQL Security',
    ],
  },
];

const SkillsSection: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-800">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle number="02" title="Skills & Toolkit" />
        
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={`${category.category}-${catIdx}`}
              variants={itemVariants}
              className={`bg-white dark:bg-dark-900 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-t-2 bg-gradient-to-br ${category.color}`}
            >
              <div className="flex items-center mb-5">
                {category.icon}
                <h3 className="text-xl font-semibold ml-2 text-primary-950 dark:text-white">{category.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={`${skill}-${skillIdx}`}
                    className="px-3 py-1.5 bg-white dark:bg-dark-800 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-md border border-gray-200 dark:border-dark-700 hover:border-accent-500 hover:text-accent-500 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Bottom note */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-10 text-center"
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm font-mono">
            Tools are means, not the skill. The skill is knowing <span className="text-accent-500">when and why</span> to use them.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;