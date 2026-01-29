import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sovon K. Borel",
    role: "CEO, SparkTech Designs",
    content: "Maltechtics delivered an exceptional real estate platform that exceeded our expectations. The attention to detail and modern design transformed our online presence completely.",
    rating: 5,
    avatar: "SB"
  },
  {
    name: "Mr Alex",
    role: "Founder, Evergreen Designers",
    content: "Working with Maltechtics was a game-changer for our fashion brand. The e-commerce solution they built is intuitive, fast, and beautifully designed.",
    rating: 5,
    avatar: "MA"
  },
  {
    name: "Michael Okonkwo",
    role: "Director, Finance Global Trader Hub",
    content: "The crypto trading dashboard Maltechtics created is nothing short of brilliant. Real-time data, sleek UI, and robust security - exactly what we needed.",
    rating: 5,
    avatar: "MO"
  },
  {
    name: "Omodiagbe Divine Providence Eromosele",
    role: "Lead Therapist, MindCare",
    content: "Our therapy platform needed to feel calming and professional. Maltechtics nailed it perfectly, creating a space our clients love to use.",
    rating: 5,
    avatar: "OE"
  }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            What <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it - hear from the amazing people I've had the pleasure of working with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group will-change-transform"
            >
              <div className="glass rounded-2xl p-6 md:p-8 h-full border border-border/50 hover:border-primary/50 transition-all duration-300 relative overflow-hidden">
                {/* Quote icon background */}
                <div className="absolute -top-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Quote size={120} className="text-primary" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground/90 mb-6 leading-relaxed relative z-10">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
