import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Globe, ChevronDown, TrendingUp, Users, Target, Zap } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

// Import project preview images
import sparktechPreview from '@/assets/projects/sparktech-preview.png';
import evergreenPreview from '@/assets/projects/evergreen-preview.png';
import financePreview from '@/assets/projects/finance-preview.png';
import mindcarePreview from '@/assets/projects/mindcare-preview.png';

interface CaseStudy {
  summary: string;
  problem: string;
  solution: string;
  impacts: string[];
  features: string[];
  result: string;
}

interface Project {
  title: string;
  tech: string[];
  gradient: string;
  websiteUrl: string;
  previewImage: string;
  icon: string;
  caseStudy: CaseStudy;
}

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openCaseStudy, setOpenCaseStudy] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projects: Project[] = [
    {
      title: "SparkTech Designs",
      tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      gradient: "from-neon-cyan to-neon-purple",
      websiteUrl: "https://sparktechdesigns-org.vercel.app",
      previewImage: sparktechPreview,
      icon: "🏗️",
      caseStudy: {
        summary: "A modern real estate and construction website built to help the business attract more clients, showcase properties professionally, and convert visitors into paying customers.",
        problem: "Old website was outdated, listings unclear, and potential clients could not easily browse or understand services, reducing trust and sales.",
        solution: "Redesigned platform with structured property listings, smooth navigation, and modern visuals that guide users toward contacting the company.",
        impacts: [
          "Properties displayed clearly, attracting serious buyers",
          "Improved trust led to more inquiries",
          "Easier browsing increased time on site",
          "Better presentation helped close real estate deals"
        ],
        features: ["Organized property listings", "Filters for easy search", "Interactive maps", "Responsive design", "Strong call-to-action sections"],
        result: "Helped business reach more customers online, generate leads, and increase real estate sales."
      }
    },
    {
      title: "Evergreen Designers",
      tech: ["React", "CSS3", "JavaScript", "Responsive Design"],
      gradient: "from-neon-purple to-neon-pink",
      websiteUrl: "https://evergreendesigners.com",
      previewImage: evergreenPreview,
      icon: "👗",
      caseStudy: {
        summary: "A boutique website designed to expand brand reach and increase clothing sales online through elegant product showcasing.",
        problem: "Limited sales and visibility due to reliance on physical store and social media only.",
        solution: "Built a visually appealing website showcasing collections professionally, encouraging browsing and direct inquiries from customers.",
        impacts: [
          "Customers can view products anytime online",
          "Increased reach beyond physical store",
          "More inquiries for custom designs",
          "Stronger brand trust and recognition"
        ],
        features: ["Product galleries", "Featured collections", "Mobile-friendly layout", "Smooth browsing experience", "Brand-focused design"],
        result: "Attracted more customers, increased daily inquiries, and boosted overall sales."
      }
    },
    {
      title: "Finance Global Trader Hub",
      tech: ["React", "TypeScript", "TailwindCSS", "Chart.js"],
      gradient: "from-neon-pink to-neon-green",
      websiteUrl: "https://www.financeglobaltraderhub.com",
      previewImage: financePreview,
      icon: "📈",
      caseStudy: {
        summary: "A crypto broker platform designed to attract investors and simplify the trading experience for beginners and professionals alike.",
        problem: "Complicated existing platforms discouraged new users and made trading feel inaccessible.",
        solution: "Created a clean, simple design explaining investments clearly while building trust through professional presentation.",
        impacts: [
          "Easier onboarding increased registrations",
          "Clear investment plans boosted confidence",
          "Improved UX encouraged more trades",
          "Higher engagement increased revenue"
        ],
        features: ["Trading dashboard", "Investment plan display", "User accounts", "Transaction tracking", "Real-time data visualization"],
        result: "Attracted more beginner traders and increased overall trading activity."
      }
    },
    {
      title: "MindCare",
      tech: ["React", "Tailwind CSS", "Accessibility", "SEO Optimized"],
      gradient: "from-neon-green to-neon-cyan",
      websiteUrl: "https://mindcare-com.vercel.app",
      previewImage: mindcarePreview,
      icon: "🧠",
      caseStudy: {
        summary: "An AI-powered therapy platform providing accessible mental wellness support to users who need help anytime, anywhere.",
        problem: "Traditional therapy is expensive and inaccessible, limiting the number of people who can get proper mental health support.",
        solution: "Developed a web app offering AI-powered support for instant, private help with a calming, user-friendly interface.",
        impacts: [
          "More users signed up for digital services",
          "Reduced cost compared to physical therapy",
          "Scalable platform serving many users at once",
          "Increased subscriptions and engagement"
        ],
        features: ["AI chat therapy", "User dashboards", "Mood tracking", "Secure accounts", "24/7 accessibility"],
        result: "Increased accessibility to mental health support and created a scalable income platform."
      }
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 }
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={cardVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Featured <span className="text-gradient">Case Studies</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Every project proves: A website = more customers. More customers = more money. Better design + UX = higher conversion.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={cardVariants}
                className="group relative will-change-transform"
              >
                <div className="glass p-6 rounded-2xl border border-primary/20 h-full backdrop-blur-sm hover:border-primary/40 transition-all duration-300">
                  {/* Project Image */}
                  <div className="relative mb-5 overflow-hidden rounded-lg">
                    <div className="relative w-full h-44 overflow-hidden rounded-lg bg-card">
                      <img 
                        src={project.previewImage}
                        alt={`${project.title} website preview`}
                        className="w-full h-44 object-cover object-top transition-all duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-20`} />
                    </div>
                  </div>

                  {/* Project Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{project.icon}</span>
                    <h3 className="text-xl font-bold text-primary">{project.title}</h3>
                  </div>

                  {/* Summary */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.caseStudy.summary}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Case Study Expandable */}
                  <Collapsible 
                    open={openCaseStudy === project.title}
                    onOpenChange={(open) => setOpenCaseStudy(open ? project.title : null)}
                  >
                    <CollapsibleTrigger className="w-full flex items-center justify-between p-3 glass rounded-lg border border-primary/20 hover:border-primary/40 transition-all duration-200 group/trigger">
                      <span className="text-sm font-semibold text-primary flex items-center gap-2">
                        <Target size={16} />
                        View Full Case Study
                      </span>
                      <ChevronDown 
                        size={18} 
                        className={`text-primary transition-transform duration-200 ${openCaseStudy === project.title ? 'rotate-180' : ''}`} 
                      />
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="mt-4 space-y-4">
                      {/* The Problem */}
                      <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                        <h4 className="text-sm font-semibold text-destructive mb-2 flex items-center gap-2">
                          <Zap size={14} />
                          The Problem
                        </h4>
                        <p className="text-sm text-muted-foreground">{project.caseStudy.problem}</p>
                      </div>

                      {/* The Solution */}
                      <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                        <h4 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
                          <Target size={14} />
                          The Solution
                        </h4>
                        <p className="text-sm text-muted-foreground">{project.caseStudy.solution}</p>
                      </div>

                      {/* Business Impact */}
                      <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                        <h4 className="text-sm font-semibold text-accent mb-3 flex items-center gap-2">
                          <TrendingUp size={14} />
                          Business Impact (How It Made More Money)
                        </h4>
                        <ul className="space-y-2">
                          {project.caseStudy.impacts.map((impact, i) => (
                            <li key={i} className="flex items-start text-sm text-muted-foreground">
                              <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2 mt-1.5 flex-shrink-0" />
                              {impact}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Key Features */}
                      <div className="p-4 glass rounded-lg border border-primary/20">
                        <h4 className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
                          <Users size={14} />
                          Key Features
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.caseStudy.features.map((feature) => (
                            <span
                              key={feature}
                              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Result */}
                      <div className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/30">
                        <h4 className="text-sm font-semibold text-primary mb-2">✅ Result</h4>
                        <p className="text-sm text-foreground font-medium">{project.caseStudy.result}</p>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Action Button */}
                  <div className="mt-5">
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-primary text-primary-foreground rounded-lg font-semibold transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                    >
                      <Globe size={16} />
                      View Website Live
                    </a>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500 -z-10`} />
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            variants={cardVariants}
            className="text-center mt-16"
          >
            <p className="text-xl text-muted-foreground mt-8 mb-8">
              Interested in seeing more projects or starting your own?
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-block px-8 py-4 bg-gradient-to-r from-accent to-accent-glow text-accent-foreground rounded-lg font-semibold text-lg transition-all duration-300 cursor-pointer hover:opacity-90 hover:scale-105"
            >
              Let's Build Something Amazing
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
