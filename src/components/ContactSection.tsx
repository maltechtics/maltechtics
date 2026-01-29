
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageCircle, Mail, Phone, MapPin, Headphones } from 'lucide-react';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const whatsappNumber = "+2347046448906"; // Your WhatsApp number

  const openWhatsAppWithDetails = () => {
    const message = encodeURIComponent(
      `Hello! I'm interested in your services.\n\nHere are my details:\n- Name: \n- Email: \n- Project Type: \n- Budget Range: \n- Timeline: \n\nPlease let me know more about how we can work together.`
    );
    window.open(`https://wa.me/${whatsappNumber.replace(/\+/g, '')}?text=${message}`, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "maltechtics@gmail.com",
      href: "mailto:maltechtics@gmail.com",
      color: "neon-cyan",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+234 (0) 704-644-8906",
      href: "tel:+2347046448906",
      color: "neon-purple",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Abuja, Nigeria",
      href: "https://maps.google.com/?q=Abuja,Nigeria",
      color: "neon-pink",
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />
      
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
            className="text-4xl md:text-6xl font-bold text-center mb-4"
          >
            Let's <span className="text-gradient">Connect</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto"
          >
            Ready to bring your ideas to life? Let's discuss your project and create something extraordinary together.
          </motion.p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <h3 className="text-2xl font-bold text-primary mb-8">Get in Touch</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <a
                      key={info.title}
                      href={info.href}
                      target={info.title === "Location" ? "_blank" : undefined}
                      rel={info.title === "Location" ? "noopener noreferrer" : undefined}
                      className="flex items-center p-6 glass rounded-2xl border border-primary/20 hover:border-primary/40 transition-all duration-200 group hover:scale-[1.02] hover:translate-x-2"
                    >
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br from-${info.color} to-${info.color}/50 flex items-center justify-center mr-6 group-hover:shadow-lg transition-all duration-200 group-hover:scale-110 group-hover:rotate-3`}
                      >
                        <IconComponent className="w-7 h-7 text-background" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-primary">{info.title}</h4>
                        <p className="text-muted-foreground">{info.value}</p>
                        {info.title === "Location" && (
                          <span className="text-xs text-primary/70">Click to view on Google Maps →</span>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-6 bg-gradient-primary rounded-2xl text-primary-foreground"
              >
                <h4 className="text-xl font-bold mb-3">Available for Projects</h4>
                <p className="mb-4">
                  I'm currently accepting new projects and collaborations. 
                  Let's discuss how we can work together to achieve your goals.
                </p>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                  Available for immediate start
                </div>
              </motion.div>
            </motion.div>

            {/* Message via WhatsApp */}
            <motion.div variants={itemVariants}>
              <div className="glass p-8 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Send a Message</h3>
                <p className="text-muted-foreground mb-8">
                  Click the button below to message me directly on WhatsApp with your project details. 
                  I typically respond within a few hours.
                </p>

                <div className="space-y-6">
                  {/* WhatsApp Button */}
                  <motion.button
                    onClick={openWhatsAppWithDetails}
                    whileHover={{ scale: 1.02, boxShadow: "var(--shadow-neon)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-lg font-semibold text-lg transition-all duration-300 cursor-pointer"
                  >
                    <MessageCircle size={24} />
                    Message Me on WhatsApp
                  </motion.button>

                  {/* What to include */}
                  <div className="p-6 bg-card/50 rounded-xl border border-border">
                    <h4 className="font-semibold text-primary mb-4">When you message, include:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Your name and email
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Type of project (website, app, automation, etc.)
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Your budget range
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Expected timeline
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Any specific requirements or features
                      </li>
                    </ul>
                  </div>

                  {/* Customer Support Note */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-4 glass rounded-xl border border-accent/30 bg-accent/5"
                  >
                    <div className="flex items-start gap-3">
                      <Headphones className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-semibold text-accent mb-1">Need Customer Support?</h5>
                        <p className="text-sm text-muted-foreground">
                          Tap the small floating icon in the bottom right corner of this website for instant customer support via Tawk.to live chat.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
