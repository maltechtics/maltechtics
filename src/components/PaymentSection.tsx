
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wallet, Banknote, Shield, CheckCircle, MessageCircle } from 'lucide-react';

const PaymentSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const whatsappNumber = "+2347046448906"; // Your WhatsApp number

  const openWhatsApp = (planName: string) => {
    const message = encodeURIComponent(
      `Hello! I'm interested in the ${planName} plan. I would like to discuss the payment and project details.`
    );
    window.open(`https://wa.me/${whatsappNumber.replace(/\+/g, '')}?text=${message}`, '_blank');
  };

  const paymentMethods = [
    {
      icon: Wallet,
      title: "Digital Wallets",
      description: "PayPal, Payoneer, Wise",
      color: "neon-purple",
    },
    {
      icon: Banknote,
      title: "Bank Transfer",
      description: "Direct bank transfers (NGN, USD)",
      color: "neon-pink",
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "₦150,000",
      usdPrice: "$100",
      description: "Perfect for small projects and MVPs",
      features: [
        "Single page website",
        "Mobile responsive design",
        "Basic SEO setup",
        "3 revision rounds",
        "1 week delivery",
        "30 days support",
      ],
      gradient: "from-neon-cyan to-neon-purple",
      popular: false,
    },
    {
      name: "Professional",
      price: "₦500,000",
      usdPrice: "$350",
      description: "Ideal for growing businesses",
      features: [
        "Multi-page website (up to 10)",
        "Custom design & branding",
        "Advanced SEO optimization",
        "CMS integration",
        "5 revision rounds",
        "2-3 weeks delivery",
        "90 days support",
        "Performance optimization",
      ],
      gradient: "from-neon-purple to-neon-pink",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      usdPrice: "Let's Talk",
      description: "For complex business solutions",
      features: [
        "Full-stack application",
        "Custom functionality",
        "API development",
        "Database design",
        "Unlimited revisions",
        "Timeline as agreed",
        "Priority support (1 year)",
        "Maintenance included",
        "Training & documentation",
      ],
      gradient: "from-neon-pink to-neon-green",
      popular: false,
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
    <section id="payment" className="py-20 relative overflow-hidden">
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
            <span className="text-gradient">Pricing</span> & Payment
          </motion.h2>

          <motion.p
            variants={cardVariants}
            className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto"
          >
            Transparent pricing with flexible payment options. Choose a plan that fits your needs.
          </motion.p>

          {/* Payment Methods */}
          <motion.div variants={cardVariants} className="mb-16">
            <h3 className="text-2xl font-bold text-primary text-center mb-8">Accepted Payment Methods</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {paymentMethods.map((method) => {
                const IconComponent = method.icon;
                return (
                  <motion.div
                    key={method.title}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="glass p-6 rounded-2xl border border-primary/20 text-center hover:border-primary/40 transition-all duration-300"
                  >
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-${method.color} to-${method.color}/50 flex items-center justify-center mb-4`}>
                      <IconComponent className="w-8 h-8 text-background" />
                    </div>
                    <h4 className="text-lg font-bold text-primary mb-2">{method.title}</h4>
                    <p className="text-muted-foreground text-sm">{method.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Pricing Plans */}
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative group ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1 bg-gradient-primary text-primary-foreground text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`glass p-8 rounded-2xl border ${plan.popular ? 'border-primary/50' : 'border-primary/20'} h-full backdrop-blur-sm hover:border-primary/40 transition-all duration-500`}>
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      {plan.usdPrice !== "Let's Talk" && (
                        <span className="text-muted-foreground ml-2">/ {plan.usdPrice}</span>
                      )}
                    </div>
                    <p className="text-muted-foreground">{plan.description}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start text-sm">
                        <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button - Opens WhatsApp */}
                  <motion.button
                    onClick={() => openWhatsApp(plan.name)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full flex items-center justify-center gap-2 px-6 py-4 ${
                      plan.popular 
                        ? 'bg-gradient-primary text-primary-foreground hover:shadow-neon' 
                        : 'glass border border-primary/50 text-primary hover:bg-primary/10'
                    } rounded-lg font-semibold transition-all duration-300 cursor-pointer`}
                  >
                    <MessageCircle size={18} />
                    Message to Get Started
                  </motion.button>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500 -z-10`} />
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <motion.div
            variants={cardVariants}
            className="mt-16 text-center"
          >
            <div className="glass p-8 rounded-2xl border border-primary/20 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold text-primary">100% Secure Payments</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                All transactions are secured and encrypted. Your payment information is never stored on our servers.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Money-back guarantee
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Milestone payments
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Secure escrow option
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PaymentSection;
