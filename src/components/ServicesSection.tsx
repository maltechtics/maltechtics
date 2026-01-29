
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Smartphone, Zap, Database, Cloud, Bot, Wrench, Server, Globe, Cpu } from 'lucide-react';

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: "Full-Stack Web Development",
      description: "Modern, responsive web applications built with cutting-edge technologies and best practices.",
      icon: Code,
      features: ["React/Next.js", "Node.js/Express", "Database Design", "API Development"],
      color: "neon-cyan",
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      icon: Smartphone,
      features: ["React Native", "iOS/Android", "Push Notifications", "App Store Optimization"],
      color: "neon-purple",
    },
    {
      title: "Business Automation",
      description: "Intelligent automation solutions that streamline workflows and boost operational efficiency.",
      icon: Zap,
      features: ["Process Automation", "Workflow Design", "Integration APIs", "Real-time Analytics"],
      color: "neon-pink",
    },
    {
      title: "API & Backend Systems",
      description: "Scalable backend architectures and RESTful APIs designed for performance and reliability.",
      icon: Database,
      features: ["RESTful APIs", "Database Architecture", "Authentication", "Performance Optimization"],
      color: "neon-green",
    },
    {
      title: "Cloud & DevOps",
      description: "Cloud infrastructure setup, deployment automation, and DevOps best practices implementation.",
      icon: Cloud,
      features: ["AWS/Azure/GCP", "CI/CD Pipelines", "Container Orchestration", "Monitoring & Scaling"],
      color: "neon-cyan",
    },
    {
      title: "AI/ML Integration",
      description: "Intelligent features and machine learning models integrated into your existing applications.",
      icon: Bot,
      features: ["Predictive Analytics", "Natural Language Processing", "Computer Vision", "Recommendation Systems"],
      color: "neon-purple",
    },
  ];

  const technicalWorks = [
    {
      title: "System Architecture",
      description: "Design and implement scalable system architectures for enterprise applications.",
      icon: Server,
    },
    {
      title: "Performance Optimization",
      description: "Optimize application performance, reduce load times, and improve user experience.",
      icon: Cpu,
    },
    {
      title: "Technical Consultation",
      description: "Expert advice on technology stack, architecture decisions, and best practices.",
      icon: Wrench,
    },
    {
      title: "Website Maintenance",
      description: "Regular updates, security patches, backups, and ongoing technical support.",
      icon: Globe,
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
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 }
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          <motion.h2
            variants={cardVariants}
            className="text-4xl md:text-6xl font-bold text-center mb-4"
          >
            <span className="text-gradient">Services</span> & Solutions
          </motion.h2>

          <motion.p
            variants={cardVariants}
            className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto"
          >
            Comprehensive technology solutions tailored to drive your business forward
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.title}
                  variants={cardVariants}
                  className="group relative will-change-transform"
                >
                  <div className="glass p-8 rounded-2xl border border-primary/20 h-full backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01]">
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${service.color} to-${service.color}/50 flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-200 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <IconComponent className="w-8 h-8 text-background" />
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                    {/* Features */}
                    <div className="space-y-2 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center text-sm text-muted-foreground">
                          <div className={`w-1.5 h-1.5 bg-${service.color} rounded-full mr-3 flex-shrink-0`} />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
                      onClick={() => scrollToSection('contact')}
                      className="w-full px-6 py-3 bg-gradient-primary text-primary-foreground rounded-lg font-semibold transition-transform duration-200 hover:scale-105 active:scale-95 hover:shadow-neon cursor-pointer"
                    >
                      Learn More
                    </button>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 bg-${service.color}/20 opacity-0 group-hover:opacity-100 rounded-2xl blur-xl transition-opacity duration-500 -z-10`} />
                </motion.div>
              );
            })}
          </div>

          {/* Technical Works Section */}
          <motion.div variants={cardVariants} className="mt-20">
            <h3 className="text-3xl md:text-4xl font-bold text-center mb-4">
              My <span className="text-gradient">Technical Works</span> Ooo 🔧
            </h3>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Additional technical services to keep your systems running smoothly
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {technicalWorks.map((work) => {
                const IconComponent = work.icon;
                return (
                  <div
                    key={work.title}
                    className="glass p-6 rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-200 text-center group hover:-translate-y-1 hover:scale-[1.01]"
                  >
                    <div
                      className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:shadow-neon transition-all duration-200 group-hover:scale-110 group-hover:rotate-3"
                    >
                      <IconComponent className="w-7 h-7 text-background" />
                    </div>
                    <h4 className="text-lg font-bold text-primary mb-2">{work.title}</h4>
                    <p className="text-sm text-muted-foreground">{work.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={cardVariants}
            className="text-center mt-16"
          >
            <div className="glass p-8 rounded-2xl border border-primary/20 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-primary mb-4">Ready to Transform Your Business?</h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how our services can help you achieve your goals and drive growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-3 bg-gradient-primary text-primary-foreground rounded-lg font-semibold transition-transform duration-200 hover:scale-105 active:scale-95 hover:shadow-neon cursor-pointer"
                >
                  Start Your Project
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="px-8 py-3 glass border border-primary/50 text-primary rounded-lg font-semibold transition-all duration-200 hover:scale-105 active:scale-95 hover:bg-primary/10 cursor-pointer"
                >
                  Learn More
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
