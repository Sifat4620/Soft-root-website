import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Star, ArrowRight, Globe, Users, Award, TrendingUp, Building, Heart, Quote, CheckCircle } from 'lucide-react';

interface ClientsPageProps {
  onPageChange: (page: string) => void;
}

export default function ClientsPage({ onPageChange }: ClientsPageProps) {
  const clientStats = [
    { number: "500+", label: "Global Clients", icon: Globe },
    { number: "50+", label: "Countries Served", icon: Users },
    { number: "98%", label: "Client Retention", icon: Award },
    { number: "150%", label: "Average ROI", icon: TrendingUp }
  ];

  const industries = [
    {
      name: "Healthcare & Medical",
      description: "Digital health solutions, telemedicine platforms, and medical software systems",
      projects: "45+",
      clients: "Healthcare Systems, Medical Devices, Pharma Companies",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkyMDU4NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Finance & Banking",
      description: "Fintech solutions, digital banking platforms, and financial management systems",
      projects: "38+",
      clients: "Banks, Credit Unions, Investment Firms, Fintech Startups",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwdHJhZGluZ3xlbnwxfHx8fDE3NTkyMDU4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "E-commerce & Retail",
      description: "Online marketplaces, retail solutions, and omnichannel commerce platforms",
      projects: "62+",
      clients: "Online Retailers, Marketplaces, Fashion Brands, Electronics",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NTkyMDU4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Education & E-learning",
      description: "Educational platforms, learning management systems, and academic tools",
      projects: "29+",  
      clients: "Universities, Schools, EdTech Companies, Training Organizations",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBhcHB8ZW58MXx8fHwxNzU5MjA1ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Manufacturing & Industry",
      description: "Industrial automation, ERP systems, and manufacturing optimization solutions",
      projects: "34+",
      clients: "Manufacturing Companies, Industrial Automation, Supply Chain",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc1OTIwNTg2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-indigo-500 to-blue-500"
    },
    {
      name: "Technology & Startups",
      description: "SaaS platforms, tech startups, and innovative technology solutions",  
      projects: "47+",
      clients: "Tech Startups, SaaS Companies, Software Vendors, IT Services",
      image: "https://images.unsplash.com/photo-1688413709025-5f085266935a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYmFja2dyb3VuZCUyMGFic3RyYWN0fGVufDF8fHx8MTc1OTIwNDgwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-teal-500 to-cyan-500"
    }
  ];

  const testimonials = [
    {
      company: "TechCorp Industries",
      industry: "Technology",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTkyMDU4Njd8MA&ixlib=rb-4.1.0&q=80&w=200",
      testimonial: "Global transformed our entire digital infrastructure. Their expertise in cloud migration and AI implementation helped us achieve 300% growth in just 18 months.",
      author: "Sarah Johnson",
      role: "CTO, TechCorp Industries",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFufGVufDF8fHx8MTc1OTIwNTg2NHww&ixlib=rb-4.1.0&q=80&w=150"
    },
    {
      company: "MediCare Solutions",
      industry: "Healthcare",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTkyMDU4Njd8MA&ixlib=rb-4.1.0&q=80&w=200",
      testimonial: "The healthcare management system Global built for us revolutionized our patient care delivery. We've seen 85% reduction in wait times and 95% patient satisfaction.",
      author: "Dr. Michael Chen",
      role: "Chief Medical Officer, MediCare Solutions",  
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU5MjA1ODY3fDA&ixlib=rb-4.1.0&q=80&w=150"
    },
    {
      company: "RetailTech Global",
      industry: "E-commerce",
      logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYW55JTIwbG9nb3xlbnwxfHx8fDE3NTkyMDU4Njd8MA&ixlib=rb-4.1.0&q=80&w=200",
      testimonial: "Our e-commerce platform built by Global handles 75M+ users with 99.9% uptime. The AI recommendations increased our sales by 400%. Outstanding work!",
      author: "Emma Rodriguez",
      role: "CEO, RetailTech Global",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFufGVufDF8fHx8MTc1OTIwNTg3MHww&ixlib=rb-4.1.0&q=80&w=150"
    }
  ];

  const clientBenefits = [
    {
      icon: CheckCircle,
      title: "99.5% Success Rate",
      description: "Proven track record of delivering projects on time and within budget"
    },
    {
      icon: Heart,
      title: "Long-term Partnerships",
      description: "Average client relationship span of 4+ years with continuous growth"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serving clients across 50+ countries with 24/7 support coverage"
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Multiple awards for excellence in software development and client satisfaction"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Modern Hero Section */}
      <section className="min-h-screen flex items-center relative bg-gradient-to-br from-gray-50 via-white to-indigo-50 overflow-hidden">
        
        {/* Modern Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-bl from-indigo-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-tr from-purple-100 to-transparent rounded-full blur-3xl opacity-60" />
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/6 w-5 h-5 bg-indigo-400 rounded-full opacity-40"
          />
          <motion.div
            animate={{ y: [0, 25, 0], x: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/2 right-1/6 w-6 h-6 bg-purple-400 rounded-full opacity-30"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left lg:text-center space-y-8"
          >
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl text-gray-900 leading-[0.85] mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Our{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent font-bold">
                Clients
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Trusted by{' '}
              <span className="text-indigo-600 font-medium">Fortune 500 companies</span>{' '}
              and innovative startups across the globe to deliver transformative digital solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
            >
              <Button 
                size="lg" 
                className="group bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('contact')}
                data-cursor="pointer"
              >
                Become Our Client
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('projects')}
                data-cursor="pointer"
              >
                View Case Studies
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto"
            >
              {clientStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group text-center"
                >
                  <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 group-hover:scale-110 transition-all duration-300">
                    <stat.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="text-2xl md:text-3xl text-indigo-600 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-6">
              Industries We <span className="text-indigo-600">Serve</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From healthcare to finance, education to e-commerce - we deliver specialized solutions across diverse industries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                  <div className="aspect-video relative overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                      src={industry.image}
                      alt={industry.name}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${industry.color} opacity-60`} />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-white text-sm font-medium">{industry.projects} Projects</span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                      {industry.name}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{industry.description}</p>
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Typical Clients:</strong> {industry.clients}
                    </div>
                    <div className="flex items-center text-indigo-600 text-sm font-medium">
                      <Building className="w-4 h-4 mr-2" />
                      {industry.projects} Completed Projects
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Benefits Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-6">
              Why Clients <span className="text-indigo-600">Choose Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our commitment to excellence and client success has built lasting partnerships and industry recognition.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clientBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group"
              >
                <div className="h-full p-8 text-center rounded-3xl hover:bg-gradient-to-br hover:from-indigo-50 hover:to-gray-50 transition-all duration-500">
                  <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-indigo-200 group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-white mb-8">
              Client <span className="text-purple-400">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Hear directly from our clients about their experience working with Global and the results we've achieved together.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all duration-500 h-full">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                      <Quote className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-200 leading-relaxed mb-6 text-lg italic">
                    "{testimonial.testimonial}"
                  </p>
                  
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{testimonial.author}</div>
                      <div className="text-gray-400 text-sm">{testimonial.role}</div>
                      <div className="text-purple-400 text-sm">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-indigo-50 to-white relative">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-8">
              Ready to Join Our <span className="text-indigo-600">Success Stories?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how we can help you achieve your digital transformation goals and drive unprecedented business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('contact')}
                data-cursor="pointer"
              >
                Start Your Project
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('projects')}
                data-cursor="pointer"
              >
                View Our Portfolio
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}