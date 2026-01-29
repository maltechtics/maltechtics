
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Linkedin, Twitter, Instagram, Youtube, MessageCircle } from 'lucide-react';

const SocialLinks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abdulmalik-imuekemhe-b50ab935a',
      icon: Linkedin,
      color: 'neon-cyan',
      description: 'Professional Network',
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/maltechtics',
      icon: Twitter,
      color: 'neon-purple',
      description: 'Latest Updates',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/maltechtics',
      icon: Instagram,
      color: 'neon-pink',
      description: 'Behind the Scenes',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@DevAbdulmalik',
      icon: Youtube,
      color: 'neon-green',
      description: 'Tech Tutorials',
    },
  ];

  const additionalLinks = [
    {
      name: 'WhatsApp',
      url: 'https://wa.me/message/YOUR_WHATSAPP_NUMBER',
      label: 'WhatsApp',
      color: 'neon-green',
    },
    {
      name: 'Discord',
      url: 'https://discord.com/users/imuekemheabdulmalik_22611',
      label: 'Discord',
      color: 'neon-purple',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/share/16aPFHfFi8/',
      label: 'Facebook',
      color: 'neon-cyan',
    },
    {
      name: 'Upwork',
      url: 'https://www.upwork.com/freelancers/~01b36725635730c16c?mp_source=share',
      label: 'Upwork Profile',
      color: 'neon-green',
    },
  ];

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
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1 }
  };

  return (
    <section id="links" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            <span className="text-gradient">Connect</span> With Me
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto"
          >
            Follow my journey, connect professionally, or just say hello. I'm active across these platforms.
          </motion.p>

          {/* Main Social Icons */}
          <motion.div 
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -10,
                    boxShadow: `0 20px 40px hsl(var(--${social.color}) / 0.4)`
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative"
                >
                  <div className="glass p-8 rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-500">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-${social.color} to-${social.color}/50 flex items-center justify-center group-hover:shadow-lg transition-all duration-300`}>
                      <IconComponent className="w-8 h-8 text-background" />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2">{social.name}</h3>
                    <p className="text-sm text-muted-foreground">{social.description}</p>
                  </div>

                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-${social.color}/20 opacity-0 group-hover:opacity-100 rounded-2xl blur-xl transition-opacity duration-500 -z-10`} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Additional Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-primary mb-6">More Ways to Connect</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {additionalLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: `0 10px 20px hsl(var(--${link.color}) / 0.3)`
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 glass border border-${link.color}/50 text-${link.color} rounded-lg font-semibold transition-all duration-300 hover:bg-${link.color}/10 hover:border-${link.color}`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="mt-16 p-8 glass rounded-2xl border border-primary/20"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">Let's Collaborate</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Whether you're looking for a development partner, want to discuss a project, 
              or just want to connect with a fellow tech enthusiast, I'd love to hear from you.
            </p>
            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.05, boxShadow: "var(--shadow-neon)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-gradient-primary text-primary-foreground rounded-lg font-semibold text-lg transition-all duration-300 cursor-pointer"
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialLinks;
