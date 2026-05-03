import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../common/SectionTitle';
import ProjectCard, { Project } from './ProjectCard';

// Import project images
import { SageShieldImg, MalwareSageImg, SageGuardImg, SageEyeImg } from './projectImages';

interface ProjectsSectionProps {
  showAll?: boolean;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ showAll = false }) => {
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects: Project[] = [
    {
      id: 1,
      title: 'Albus Recon Platform',
      description: 'Full-stack threat intelligence and recon platform. FastAPI backend with a React + glassmorphic frontend. Performs subdomain enumeration, port scanning, and aggregates OSINT data into structured reports.',
      image: SageShieldImg,
      technologies: ['FastAPI', 'React', 'Python', 'Nmap', 'Subfinder', 'Docker'],
      github: 'https://github.com/abhishek-khadse/albus-recon',
      status: 'completed',
      details: 'Built during a 6-month security internship at Albus Security LLP. The platform automates the recon phase of penetration testing by chaining subdomain enumeration, DNS resolution, port scanning, and OSINT lookups into a single pipeline. Outputs structured JSON and HTML reports.',
      features: [
        'Subdomain enumeration via Subfinder & Amass',
        'Automated Nmap port & service scan',
        'OSINT aggregation (WHOIS, crt.sh)',
        'JWT-authenticated React dashboard',
        'Export to structured pentest reports',
      ],
    },
    {
      id: 2,
      title: 'VAPT Automation Script',
      description: 'Python CLI tool that chains Nmap → ffuf → Nikto → Nuclei scans on a target and generates a professional HTML pentest report. Designed to standardize the recon-to-report workflow.',
      image: SageGuardImg,
      technologies: ['Python', 'Nmap', 'ffuf', 'Nikto', 'Nuclei', 'Jinja2'],
      github: 'https://github.com/abhishek-khadse/vapt-auto',
      status: 'completed',
      details: 'A command-line VAPT automation tool that reduces the time between scope definition and first report draft. Chains industry-standard tools in sequence, collects outputs, and renders them into a formatted HTML/PDF pentest report using Jinja2 templates.',
      features: [
        'Single command to run full recon pipeline',
        'Nmap service & version detection',
        'Directory brute-force via ffuf',
        'Vulnerability scan via Nikto & Nuclei',
        'Auto-generated HTML pentest report',
      ],
    },
    {
      id: 3,
      title: 'VulnLab — Intentional Bug Showcase',
      description: 'A deliberately vulnerable Flask web app with 6 real-world bug classes: IDOR, Stored XSS, SQL Injection, Broken Auth, SSRF, and Insecure File Upload. Built to demonstrate hands-on understanding of attack and defense.',
      image: MalwareSageImg,
      technologies: ['Python', 'Flask', 'SQLite', 'Burp Suite', 'HTML/CSS'],
      github: 'https://github.com/abhishek-khadse/vuln-lab',
      status: 'completed',
      details: 'VulnLab is a self-built deliberately vulnerable web application designed to demonstrate understanding of OWASP Top 10 vulnerabilities at the code level. Each vulnerability is documented with a companion writeup showing exploitation steps and remediation code.',
      features: [
        'IDOR in user profile endpoint',
        'Stored XSS via comment/bio field',
        'SQL Injection in login & search',
        'Broken access control on admin routes',
        'SSRF via URL fetch feature',
        'Insecure file upload bypass',
      ],
    },
    {
      id: 4,
      title: 'PhishDetect — URL & Page Analyzer',
      description: 'Python tool that analyzes URLs and web pages for phishing indicators: domain age, SSL issuer, brand similarity scoring, suspicious redirect chains, and URL entropy. Outputs a risk score with explanation.',
      image: SageEyeImg,
      technologies: ['Python', 'requests', 'BeautifulSoup', 'whois', 'Levenshtein'],
      github: 'https://github.com/abhishek-khadse/phish-detect',
      status: 'ongoing',
      details: 'PhishDetect is a lightweight CLI and API tool for analyzing suspicious URLs. It checks domain registration age, SSL certificate details, brand impersonation via string similarity, redirect chains, and page content patterns to generate a risk score.',
      features: [
        'Domain age & registrar analysis',
        'SSL certificate issuer check',
        'Brand similarity scoring (Levenshtein)',
        'Redirect chain analysis',
        'Risk score with explanation report',
      ],
    },
  ];

  const displayedProjects = showAll ? projects : projects.slice(0, 4);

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

  // Custom layout: 3 in first row, 4th centered in second row
  let gridItems;
  if (displayedProjects.length === 4) {
    gridItems = [
      // First row
      <motion.div key={displayedProjects[0].id} variants={itemVariants}>
        <ProjectCard project={displayedProjects[0]} />
      </motion.div>,
      <motion.div key={displayedProjects[1].id} variants={itemVariants}>
        <ProjectCard project={displayedProjects[1]} />
      </motion.div>,
      <motion.div key={displayedProjects[2].id} variants={itemVariants}>
        <ProjectCard project={displayedProjects[2]} />
      </motion.div>,
      // Second row: empty, project, empty
      <div key="empty-left" className="hidden md:block" />,
      <motion.div key={displayedProjects[3].id} variants={itemVariants}>
        <ProjectCard project={displayedProjects[3]} />
      </motion.div>,
      <div key="empty-right" className="hidden md:block" />,
    ];
  } else {
    gridItems = displayedProjects.map((project) => (
      <motion.div key={project.id} variants={itemVariants}>
        <ProjectCard project={project} />
      </motion.div>
    ));
  }

  return (
    <section className="py-20 md:py-28 bg-gray-50 dark:bg-dark-800">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
        <SectionTitle number="03" title={showAll ? "All Projects" : "Featured Projects"} />
        
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mt-8"
        >
          {gridItems}
        </motion.div>
        
        {!showAll && (
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <button
              onClick={() => navigate('/projects')}
              className="px-6 py-3 bg-transparent text-accent-500 border-2 border-accent-500 font-medium rounded-md inline-flex items-center gap-2 hover:bg-accent-500/10 transition-colors"
            >
              View All Projects <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;