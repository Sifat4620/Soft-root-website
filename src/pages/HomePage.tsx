import { motion } from 'motion/react';
import ServicesAutoType from '../components/ServicesAutoType';
import { Button } from '../components/ui/button';
import { ArrowRight, Play, Users, Award, Clock, HeadphonesIcon, Zap, Globe, Shield, Sparkles } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export default function HomePage({ onPageChange }: HomePageProps) {
  const services = [
    "Custom Software Development",
    "Cloud Solutions", 
    "Mobile Applications",
    "AI & Machine Learning",
    "IoT Solutions",
    "Enterprise Systems",
    "Digital Transformation",
    "Web Development", 
    "Database Solutions",
    "API Development",
    "Quality Assurance",
    "DevOps Services"
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with cutting-edge technology"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving clients across 25+ countries worldwide"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security for all your applications"
    },
    {
      icon: Sparkles,
      title: "Innovation First",
      description: "Leading with AI and next-gen solutions"
    }
  ];

  const stats = [
    { number: "300+", label: "Projects Delivered", icon: Award },
    { number: "75+", label: "Global Clients", icon: Users },
    { number: "99%", label: "Client Satisfaction", icon: HeadphonesIcon },
    { number: "15+", label: "Years Experience", icon: Clock }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section with Modern Design */}
      <section className="min-h-screen relative bg-gradient-to-br from-gray-50 via-white to-green-50">
        
        {/* Modern Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Geometric Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-green-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-gray-100 to-transparent rounded-full blur-3xl opacity-60" />
          
          {/* Floating Elements */}
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-4 h-4 bg-green-400 rounded-full opacity-60"
          />
          <motion.div
            animate={{ 
              y: [0, 20, 0],
              x: [0, 10, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/3 right-1/3 w-6 h-6 bg-gray-300 rounded-full opacity-40"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/4 w-8 h-8 border-2 border-green-300 rounded-full"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-20">
          {/* Modern Hero Content */}
          <div className="text-left lg:text-center space-y-8">
            
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.h1 
                className="text-6xl md:text-8xl lg:text-9xl text-gray-900 leading-[0.85] mb-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                Welcome to{' '}
                <span className="bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent font-bold">
                  Global
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                A leading software development company transforming businesses through{' '}
                <span className="text-green-600 font-medium">innovative technology solutions</span>
              </motion.p>
            </motion.div>

            {/* Auto-typing Services */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="py-8"
            >
              <div className="text-lg md:text-xl text-gray-600 mb-6">
                We specialize in:
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl text-green-600 min-h-[4rem] flex items-center justify-center">
                <ServicesAutoType 
                  services={services}
                  delay={1000}
                  speed={60}
                  pauseBetween={2500}
                />
              </div>
              <div className="text-base md:text-lg text-gray-500 mt-6 italic">
                Each service delivered with utmost care and attention, one by one.
              </div>
            </motion.div>

            {/* Modern CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
            >
              <Button 
                size="lg" 
                className="group bg-green-600 hover:bg-green-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('services')}
                data-cursor="pointer"
              >
                Explore Our Services
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('projects')}
                data-cursor="pointer"
              >
                <Play className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
                View Our Work
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="pt-16"
            >
              <p className="text-sm text-gray-500 mb-8">Trusted by Fortune 500 companies worldwide</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.6 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl md:text-3xl text-green-600 mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Modern Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-1 h-12 bg-gradient-to-b from-green-400 to-transparent rounded-full"></div>
        </motion.div>
      </section>

      {/* Modern Features Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-6">
              Why Choose <span className="text-green-600">Global</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine cutting-edge technology with unparalleled expertise to deliver 
              solutions that drive real business growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-green-50 hover:to-gray-50 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern CTA Section */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl text-white mb-8 leading-tight">
              Ready to Transform <br />
              <span className="text-green-400">Your Business?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how our innovative solutions can accelerate your digital 
              transformation and drive unprecedented growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="bg-green-500 hover:bg-green-400 text-gray-900 px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('contact')}
                data-cursor="pointer"
              >
                Start Your Project
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('about')}
                data-cursor="pointer"
              >
                Learn More About Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}