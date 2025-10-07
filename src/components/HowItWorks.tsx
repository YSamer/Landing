import { motion } from "framer-motion";
import { MapPinned, Package, ShoppingBag } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    title: "Order",
    description:
      "Browse and select from thousands of items. Add to cart and checkout in seconds.",
    step: "01",
  },
  {
    icon: MapPinned,
    title: "Track",
    description:
      "Monitor your delivery in real-time with live GPS tracking and updates.",
    step: "02",
  },
  {
    icon: Package,
    title: "Receive",
    description:
      "Get your order delivered to your doorstep safely and on time.",
    step: "03",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-29 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">How Logic4Go Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get started in three simple steps and enjoy hassle-free deliveries.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connection lines for desktop */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5  bg-gradient-to-r from-transparent  via-[#4F46E5]/30 to-transparent" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="text-center">
                {/* Step number badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  className="inline-flex items-center  justify-center mb-6"
                >
                  <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-br from-[#4F46E5]  to-[#7C3AED] rounded-full flex items-center justify-center shadow-xl relative z-10">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10  bg-[#F97316] rounded-full flex items-center justify-center z-20 shadow-lg">
                      <span className="text-white ">{step.step}</span>
                    </div>
                  </div>
                </motion.div>

                <h3 className="mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
