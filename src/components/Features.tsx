import { motion } from 'motion/react';
import { MapPin, CreditCard, Clock, Shield, Bell, Zap } from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: 'Real-Time Tracking',
    description: 'Track your delivery in real-time with live GPS updates and estimated arrival times.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Multiple payment options with bank-level encryption to keep your transactions safe.',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Get your orders delivered quickly with our optimized routing and efficient logistics.',
  },
  {
    icon: Shield,
    title: 'Safe & Reliable',
    description: 'Verified drivers and secure handling ensure your packages arrive safely every time.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Stay updated with instant notifications about your order status and delivery updates.',
  },
  {
    icon: Zap,
    title: 'Easy Ordering',
    description: 'Intuitive interface makes ordering a breeze. Place orders in seconds with just a few taps.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            Powerful Features for Seamless Delivery
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need for a smooth delivery experience, all in one app.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
