import { motion } from 'framer-motion';
import { GraduationCap, Users, Video, BookOpen, MessageCircle, Award, CheckCircle, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: "Live Online Classes",
    description: "Interactive sessions with real-time coding and Q&A"
  },
  {
    icon: Users,
    title: "1-on-1 Personal Tutorials",
    description: "Personalized mentorship tailored to your learning pace"
  },
  {
    icon: BookOpen,
    title: "Project-Based Learning",
    description: "Build real-world projects for your portfolio"
  },
  {
    icon: MessageCircle,
    title: "Community Support",
    description: "Join a network of learners and get help anytime"
  }
];

const curriculum = [
  "HTML, CSS & Modern JavaScript",
  "React.js & Next.js Mastery",
  "TypeScript for Professionals",
  "Backend Development with Node.js",
  "Database Design & Management",
  "API Development & Integration",
  "Deployment & DevOps Basics",
  "Building Production-Ready Apps"
];

const AcademySection = () => {
  const whatsappMessage = encodeURIComponent(
    `Hello! I'm interested in the Maltechtics Academy web development course. I'd like to learn more about the training programs and how to register.`
  );
  const whatsappLink = `https://wa.me/2347046448906?text=${whatsappMessage}`;

  return (
    <section id="academy" className="py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6"
          >
            <GraduationCap size={18} className="text-primary" />
            <span className="text-sm font-medium text-primary">Maltechtics Academy</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Learn Web Development</span>{' '}
            <span className="text-foreground">From a Pro</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transform your career with hands-on web development training. 
            From complete beginner to job-ready developer — I'll guide you every step of the way.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass border border-border/50 rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <feature.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - What You'll Learn */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-foreground">
              What You'll <span className="text-gradient">Master</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {curriculum.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle size={18} className="text-primary flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-8 flex items-center gap-4"
            >
              <Award size={24} className="text-primary" />
              <p className="text-foreground font-medium">
                Certificate of Completion Included
              </p>
            </motion.div>
          </motion.div>

          {/* Right - CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass border border-primary/30 rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to Start Your Journey?
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether you're a complete beginner or looking to level up your skills, 
                I offer personalized training programs designed to fit your goals and schedule.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Group Classes</h4>
                    <p className="text-muted-foreground text-sm">Learn with peers in structured cohorts</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">1-on-1 Mentorship</h4>
                    <p className="text-muted-foreground text-sm">Personal tutorials at your own pace</p>
                  </div>
                </div>
              </div>

              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-primary text-primary-foreground rounded-lg font-semibold transition-all duration-300 hover:shadow-neon"
              >
                Register for Training
                <ArrowRight size={20} />
              </motion.a>

              <p className="text-center text-muted-foreground text-sm mt-4">
                Message me on WhatsApp to get started
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
