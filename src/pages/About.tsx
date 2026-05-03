import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Bug, Terminal, BookOpen, ExternalLink } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import PageTransition from '../components/common/PageTransition';
import SectionTitle from '../components/common/SectionTitle';
import SkillsSection from '../components/about/SkillsSection';
import MyPic from '../../Assets/My pic.png';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const profileImageUrl = MyPic;

  return (
    <PageTransition>
      <section className="pt-24 md:pt-32 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle number="01" title="About Me" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <motion.div 
              className="md:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                I'm <span className="text-accent-500 font-semibold">Abhishek Khadse</span>, a security professional with 12 months of hands-on experience in
                Vulnerability Assessment and Penetration Testing (VAPT). I focus exclusively on
                web application security, bug bounty hunting, and offensive security research.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg leading-relaxed">
                At <span className="text-accent-500 font-semibold">Albus Security LLP</span>, I performed web application security assessments
                for clients using <span className="text-cyan-600 dark:text-cyan-400">Burp Suite</span>, <span className="text-cyan-600 dark:text-cyan-400">Nmap</span>, and custom Python tooling.
                I identified and documented vulnerabilities including IDOR, XSS, and broken access control
                issues in client environments, and produced professional pentest reports with risk ratings and remediation steps.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                My goal is a full-time VAPT Analyst role where I can run real assessments — not just
                scan and report, but actually understand and exploit what I find. On the side, I'm
                actively testing on bug bounty platforms and building tools to sharpen my workflow.
              </p>

              {/* Areas of Focus */}
              <div className="mt-6 bg-white/5 dark:bg-gray-900/10 backdrop-blur-sm rounded-lg p-5 border-l-4 border-cyan-500 dark:border-cyan-600 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-primary-950 dark:text-white">Areas of Focus</h3>
                <ul className="space-y-2.5 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <span className="text-lg mr-2.5 min-w-[1.5rem]">🔍</span>
                    <span>Web Application Pentesting — OWASP Top 10, Burp Suite, manual testing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-lg mr-2.5 min-w-[1.5rem]">🐞</span>
                    <span>Bug Bounty — Active on HackerOne & Bugcrowd, focused on IDOR, XSS, Auth flaws</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-lg mr-2.5 min-w-[1.5rem]">🌐</span>
                    <span>Network Enumeration — Nmap, Subfinder, Amass, manual recon workflows</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-lg mr-2.5 min-w-[1.5rem]">🔐</span>
                    <span>Python Tooling — Custom automation scripts for recon, scanning, and reporting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-lg mr-2.5 min-w-[1.5rem]">🎯</span>
                    <span>CTF Challenges — Web exploitation, Reverse Engineering, Pwn categories</span>
                  </li>
                </ul>
              </div>

              {/* Quick credentials */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-primary-950 dark:text-white">Education & Training</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2"><BookOpen className="w-5 h-5" /></span>
                    <div>
                      <p className="font-medium">BTech — Computer Engineering</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">DY Patil University, Pune · Nov 2022 – Present</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2"><Shield className="w-5 h-5" /></span>
                    <div>
                      <p className="font-medium">IIT Guwahati Cybersecurity Program</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">AccioJob · Active enrollment</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2"><Bug className="w-5 h-5" /></span>
                    <div>
                      <p className="font-medium">Bug Bounty Platforms</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">HackerOne · Bugcrowd · Active hunter</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2"><Terminal className="w-5 h-5" /></span>
                    <div>
                      <p className="font-medium">OSCP Track (in progress)</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Self-study via TryHackMe & OffSec labs</p>
                    </div>
                  </li>
                </ul>
              </div>
            </motion.div>
            
            <motion.div
              className="md:col-span-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="relative mb-10">
                <div className="relative z-10 rounded-md overflow-hidden group">
                  <img
                    src={profileImageUrl}
                    alt="Abhishek Khadse"
                    className="w-full h-auto rounded-md transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="absolute -z-10 top-4 left-4 right-4 bottom-4 border-2 border-accent-500 rounded-md"></div>
              </div>
              
              <div className="profile-card bg-white/10 dark:bg-gray-900/20 backdrop-blur-sm rounded-lg border border-gray-200/30 dark:border-gray-800/30 shadow-md p-6 mt-8">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white flex items-center">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 h-5 w-1 mr-2 rounded-full"></span>
                  Quick Facts
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="text-lg mr-2.5">🔒</span>
                    Security Intern @ <span className="text-cyan-600 dark:text-cyan-400 ml-1">Albus Security LLP</span>
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="text-lg mr-2.5">🛡️</span>
                    VAPT — Web App & Network
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="text-lg mr-2.5">🐛</span>
                    Bug Bounty on HackerOne & Bugcrowd
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="text-lg mr-2.5">🐍</span>
                    Python + Bash for Security Tooling
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <span className="text-lg mr-2.5">🎯</span>
                    OSCP Aspirant
                  </li>
                </ul>

                {/* Platform links */}
                <div className="mt-5 pt-4 border-t border-gray-200/30 dark:border-gray-700/30 space-y-2">
                  <a
                    href="https://github.com/abhishek-khadse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-accent-500 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> github.com/abhishek-khadse
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abhishek-khadse45/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-accent-500 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> LinkedIn Profile
                  </a>
                </div>
                
                <Link to="/contact" className="block mt-6 text-center py-2.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-md shadow-sm transition-all hover:shadow-md">
                  🤝 Let's Connect
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      <SkillsSection />
      {/* VibesSection removed — kept professional */}
    </PageTransition>
  );
};

export default About;