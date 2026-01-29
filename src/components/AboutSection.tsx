import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download } from 'lucide-react';
import profileImage from '/lovable-uploads/e70dfdc4-41bb-4a62-959e-375536cfff8a.png';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    try {
      // You can place your resume file in the public folder and reference it like this:
      // For example: /resume.pdf or /documents/Imuekemhe_Abdulmalik_Resume.pdf
      const resumeUrl = '/resume.pdf'; // Update this path to your actual resume file
      
      // Create a temporary link element
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = 'Imuekemhe_Abdulmalik_Resume.pdf';
      link.target = '_blank'; // Open in new tab as fallback
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log('Resume download initiated');
    } catch (error) {
      console.error('Error downloading resume:', error);
      // Fallback: open in new tab
      window.open('/resume.pdf', '_blank');
    }
  };

  const skills = [
    { name: 'React/Next.js', level: 95 },
    { name: 'Node.js/Express', level: 90 },
    { name: 'Python/Django', level: 88 },
    { name: 'Mobile Development', level: 85 },
    { name: 'Cloud & DevOps', level: 92 },
    { name: 'AI/ML Integration', level: 80 },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold text-center mb-16"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-6 will-change-transform">
              {/* Profile Image */}
              <div className="flex justify-center mb-8">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/50 shadow-neon transition-transform duration-300 group-hover:scale-105">
                    <img 
                      src={profileImage} 
                      alt="Imuekemhe Abdulmalik"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-20 blur-sm"></div>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">
                Building Digital Excellence
              </h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                As the founder of <span className="text-primary font-semibold">Maltechtics Services and Solutions</span>, 
                I specialize in creating cutting-edge web applications, mobile solutions, and intelligent automation systems 
                that drive business growth and innovation.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                With expertise spanning full-stack development, cloud architecture, and AI integration, 
                I transform complex business challenges into elegant, scalable solutions that deliver measurable results.
              </p>

              {/* Resume Download Section */}
              <div className="glass p-6 rounded-lg border border-primary/20 transition-transform duration-200 hover:scale-[1.02]">
                <h4 className="text-xl font-semibold text-primary mb-3">Get My Resume</h4>
                <p className="text-muted-foreground mb-4">
                  Download my detailed resume to learn more about my experience and qualifications.
                </p>
                <button
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-transform duration-200 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-primary/25"
                >
                  <Download size={20} />
                  Download Resume
                </button>
              </div>

              <div className="glass p-6 rounded-lg border border-primary/20 transition-transform duration-200 hover:scale-[1.02]">
                <h4 className="text-xl font-semibold text-primary mb-3">Mission Statement</h4>
                <p className="text-muted-foreground">
                  "To empower businesses through innovative technology solutions that streamline operations, 
                  enhance user experiences, and unlock new possibilities for growth."
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 will-change-transform">
              <h3 className="text-2xl font-bold text-primary mb-6">Technical Expertise</h3>
              
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="glass p-4 rounded-lg border border-primary/10"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-primary rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gradient-primary p-6 rounded-lg text-primary-foreground mt-8 transition-transform duration-200 hover:-translate-y-1">
                <h4 className="text-xl font-bold mb-2">Ready to Collaborate?</h4>
                <p className="mb-4">Let's discuss how we can bring your vision to life.</p>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="inline-block bg-background text-primary px-6 py-2 rounded-lg font-semibold transition-transform duration-200 hover:scale-105 active:scale-95 hover:shadow-lg cursor-pointer"
                >
                  Start a Project
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
