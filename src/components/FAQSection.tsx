import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What services does Maltechtics offer?",
    answer: "We specialize in full-stack web and mobile application development, smart business automation, AI integration, and custom software solutions. From landing pages to complex enterprise systems, we've got you covered."
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity. A simple landing page takes 1-2 weeks, while full web applications typically take 4-8 weeks. We'll provide a detailed timeline after understanding your requirements."
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer flexible pricing based on project scope. Options include fixed-price packages for defined projects and hourly rates for ongoing work. Contact us for a personalized quote tailored to your needs."
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer: "Absolutely! We offer maintenance packages that include bug fixes, security updates, feature enhancements, and 24/7 technical support to keep your application running smoothly."
  },
  {
    question: "What technologies do you work with?",
    answer: "Our tech stack includes React, Next.js, TypeScript, Node.js, Python, Firebase, Supabase, PostgreSQL, and more. We stay updated with the latest technologies to deliver modern, scalable solutions."
  },
  {
    question: "How do we get started on a project?",
    answer: "Simply reach out via WhatsApp or the contact form! We'll schedule a free consultation to discuss your vision, requirements, and provide a roadmap with timeline and pricing."
  }
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <HelpCircle size={18} className="text-primary" />
            <span className="text-sm font-medium text-primary">FAQ</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Frequently Asked</span>{' '}
            <span className="text-foreground">Questions</span>
          </h2>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Got questions? We've got answers. Here are the most common things clients ask us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <AccordionItem 
                  value={`item-${index}`}
                  className="glass border border-border/50 rounded-lg px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left text-foreground hover:text-primary transition-colors py-5 font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
