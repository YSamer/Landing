import { motion } from 'motion/react';
import { CheckCircle2, Truck, Users, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const stats = [
  { icon: Users, value: '50K+', label: 'Active Users' },
  { icon: Truck, value: '100K+', label: 'Deliveries' },
  { icon: Globe, value: '25+', label: 'Cities' },
];

const benefits = [
  'Lightning-fast delivery guaranteed',
  'Professional and verified drivers',
  '24/7 customer support',
  'Transparent pricing with no hidden fees',
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1519069060891-f8c50519bf39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMGRyaXZlciUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzU5ODE1MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Logic4Go Delivery Service"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            
            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 left-8 right-8 bg-white rounded-2xl p-6 shadow-2xl"
            >
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <stat.icon className="w-6 h-6 text-[#4F46E5]" />
                    </div>
                    <div className="text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-[#4F46E5]/10 text-[#4F46E5] rounded-full">
                Why Choose Logic4Go
              </span>
            </div>
            
            <h2 className="mb-6">
              Your Trusted Delivery Partner
            </h2>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Logic4Go is revolutionizing the delivery experience with smart technology and reliable service. 
              Powered by Logic4IT, we combine cutting-edge innovation with a customer-first approach to 
              make every delivery seamless, fast, and secure.
            </p>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our mission is simple: to connect people with what they need, when they need it. With advanced 
              real-time tracking, verified drivers, and a commitment to excellence, we're transforming how 
              deliveries are done.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
