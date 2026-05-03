import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import PageTransition from '../components/common/PageTransition';
import SectionTitle from '../components/common/SectionTitle';
import AchievementCard, { Achievement } from '../components/achievements/AchievementCard';

const AchievementsPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements: Achievement[] = [
    {
      id: 1,
      title: 'Best Research Paper Presentation',
      date: '2025-03-12',
      issuer: 'DY Patil University — Research Scholars Day',
      summary: 'Awarded Best Research Paper Presentation at Research Scholars Day organized by DY Patil University, Pune, for research on gamification in cybersecurity education.',
      details: 'Received the Best Research Paper Presentation recognition at the Research Scholars Day organized by DY Patil University (DYPU), Pune. The paper, published in IJFMR Journal (DOI: doi.org/g892qq), explores how game mechanics such as points, leaderboards, and challenge-driven scenarios can improve engagement and knowledge retention in secure coding training.',
      link: 'https://doi.org/g892qq',
    },
    {
      id: 2,
      title: 'Research Publication — IJFMR Journal',
      date: '2025-03-15',
      issuer: 'IJFMR (International Journal For Multidisciplinary Research)',
      summary: 'Published peer-reviewed research on gamification in cybersecurity education. Paper ID: 38994.',
      details: 'Published "Gamified Coding Platform" — a study investigating how game-like elements can enhance cybersecurity education and secure coding practice. The research demonstrates measurable improvement in participant engagement and vulnerability identification skills when training is delivered through gamified scenarios compared to conventional instruction.',
      link: 'https://doi.org/g892qq',
    },
    {
      id: 3,
      title: 'Security Internship — Albus Security LLP',
      date: '2024-12-01',
      issuer: 'Albus Security LLP',
      summary: 'Completed 6-month security internship performing real-world VAPT engagements, building internal tooling, and producing professional pentest reports for client environments.',
      details: 'Performed web application vulnerability assessments and network penetration tests for client environments. Identified IDOR, XSS, and broken access control vulnerabilities. Built the Albus Recon Platform — a FastAPI + React internal tool for automated subdomain enumeration and OSINT aggregation. Produced structured pentest reports with CVSS risk ratings and remediation guidance.',
    },
    {
      id: 4,
      title: 'CTF Challenge Participation',
      date: '2024-01-01',
      issuer: 'Various Platforms',
      summary: 'Active participant in Capture The Flag competitions across web exploitation, reverse engineering, and forensics categories.',
      details: 'Competed in multiple CTF events including college-level and national-level competitions. Primary focus areas: Web exploitation (XSS, SQLi, IDOR, SSRF), Reverse Engineering (binary analysis, decompilation), and Digital Forensics (memory dumps, steganography). CTFs are a primary method for sharpening real-world attack technique skills.',
    },
  ];

  return (
    <PageTransition>
      <section className="pt-24 md:pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle number="04" title="Achievements & Recognition" />
          
          <motion.div
            ref={ref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10 max-w-3xl"
          >
            <p className="text-gray-600 dark:text-gray-400 text-base">
              Verifiable achievements in security research, professional experience, and competitive challenges.
            </p>
          </motion.div>
          
          <div className="space-y-6">
            {achievements.map((achievement) => (
              <AchievementCard 
                key={achievement.id} 
                achievement={achievement} 
              />
            ))}
          </div>
          
        </div>
      </section>
    </PageTransition>
  );
};

export default AchievementsPage;
