import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/ui/button';
import { ArrowRight, Palette, Code2, ShieldCheck, HeadphonesIcon, Users, Package, Monitor, Smartphone, Database, Cloud, Brain, Cog, Layers, Sparkles, Zap, Globe, Target } from 'lucide-react';

interface ServicesPageProps {
  onPageChange: (page: string) => void;
}

export default function ServicesPage({ onPageChange }: ServicesPageProps) {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const serviceCategories = [
    {
      id: 'development',
      name: 'Development & Engineering',
      icon: Code2,
      active: true
    },
    {
      id: 'design',
      name: 'Design & Experience',
      icon: Palette
    },
    {
      id: 'cloud',
      name: 'Cloud & Infrastructure',
      icon: Cloud
    },
    {
      id: 'ai',
      name: 'AI & Innovation',
      icon: Brain
    },
    {
      id: 'support',
      name: 'Support & Maintenance',
      icon: HeadphonesIcon
    }
  ];

  const [activeCategory, setActiveCategory] = useState('development');

  const servicesData = {
    development: [
      {
        icon: Code2,
        title: "Custom Software Development",
        description: "Tailored solutions built to your exact specifications",
        color: "bg-green-500 text-white",
        features: ["Full-stack Development", "Microservices Architecture", "API Integration", "Legacy Modernization"]
      },
      {
        icon: Smartphone,
        title: "Mobile App Development",
        description: "Native iOS and Android applications",
        color: "bg-blue-500 text-white",
        features: ["React Native", "Swift/Kotlin", "Cross-platform", "App Store Optimization"]
      },
      {
        icon: Monitor,
        title: "Web Application Development",
        description: "Modern, responsive web applications",
        color: "bg-purple-500 text-white",
        features: ["React/Angular/Vue", "Progressive Web Apps", "E-commerce Platforms", "CMS Development"]
      },
      {
        icon: Database,
        title: "Database Solutions",
        description: "Scalable database design and optimization",
        color: "bg-orange-500 text-white",
        features: ["SQL/NoSQL Design", "Data Migration", "Performance Tuning", "Analytics"]
      },
      {
        icon: Cog,
        title: "API Development",
        description: "RESTful and GraphQL API services",
        color: "bg-indigo-500 text-white",
        features: ["RESTful APIs", "GraphQL", "Microservices", "API Security"]
      },
      {
        icon: Layers,
        title: "Enterprise Solutions",
        description: "Large-scale enterprise system development",
        color: "bg-teal-500 text-white",
        features: ["ERP Systems", "CRM Platforms", "Business Intelligence", "Workflow Automation"]
      }
    ],
    design: [
      {
        icon: Palette,
        title: "UI/UX Design",
        description: "User-centered design for digital products",
        color: "bg-pink-500 text-white",
        features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
      },
      {
        icon: Sparkles,
        title: "Digital Experience Design",
        description: "Comprehensive digital transformation design",
        color: "bg-purple-500 text-white",
        features: ["Customer Journey Mapping", "Service Design", "Brand Experience", "Interaction Design"]
      },
      {
        icon: Monitor,
        title: "Web Design",
        description: "Modern, responsive website designs",
        color: "bg-blue-500 text-white",
        features: ["Responsive Design", "Landing Pages", "E-commerce Design", "Corporate Websites"]
      },
      {
        icon: Smartphone,
        title: "Mobile App Design",
        description: "Intuitive mobile application interfaces",
        color: "bg-green-500 text-white",
        features: ["iOS Design Guidelines", "Material Design", "App Icons", "Animation Design"]
      }
    ],
    cloud: [
      {
        icon: Cloud,
        title: "Cloud Migration",
        description: "Seamless transition to cloud infrastructure",
        color: "bg-blue-500 text-white",
        features: ["AWS/Azure/GCP", "Migration Planning", "Zero Downtime", "Cost Optimization"]
      },
      {
        icon: ShieldCheck,
        title: "DevOps & CI/CD",
        description: "Automated deployment and infrastructure",
        color: "bg-green-500 text-white",
        features: ["Docker/Kubernetes", "Jenkins/GitLab CI", "Infrastructure as Code", "Monitoring"]
      },
      {
        icon: Layers,
        title: "Serverless Architecture",
        description: "Scalable serverless solutions",
        color: "bg-purple-500 text-white",
        features: ["Lambda Functions", "API Gateway", "Event-driven Architecture", "Auto-scaling"]
      },
      {
        icon: Database,
        title: "Cloud Storage Solutions",
        description: "Secure and scalable data storage",
        color: "bg-orange-500 text-white",
        features: ["Data Lakes", "Real-time Analytics", "Backup Solutions", "Disaster Recovery"]
      }
    ],
    ai: [
      {
        icon: Brain,
        title: "AI & Machine Learning",
        description: "Intelligent automation and insights",
        color: "bg-purple-500 text-white",
        features: ["Predictive Analytics", "Natural Language Processing", "Computer Vision", "Recommendation Systems"]
      },
      {
        icon: Zap,
        title: "Process Automation",
        description: "RPA and workflow automation",
        color: "bg-green-500 text-white",
        features: ["Robotic Process Automation", "Workflow Optimization", "Document Processing", "Business Rules Engine"]
      },
      {
        icon: Target,
        title: "Data Analytics",
        description: "Advanced data analysis and visualization",
        color: "bg-blue-500 text-white",
        features: ["Business Intelligence", "Data Visualization", "Statistical Analysis", "Real-time Dashboards"]
      },
      {
        icon: Sparkles,
        title: "Innovation Consulting",
        description: "Emerging technology strategy and implementation",
        color: "bg-pink-500 text-white",
        features: ["Technology Assessment", "Innovation Roadmap", "Proof of Concepts", "Digital Strategy"]
      }
    ],
    support: [
      {
        icon: HeadphonesIcon,
        title: "24/7 Technical Support",
        description: "Round-the-clock technical assistance",
        color: "bg-green-500 text-white",
        features: ["Live Chat Support", "Phone Support", "Email Support", "Emergency Response"]
      },
      {
        icon: Cog,
        title: "System Maintenance",
        description: "Ongoing system optimization and updates",
        color: "bg-blue-500 text-white",
        features: ["Regular Updates", "Performance Monitoring", "Security Patches", "System Optimization"]
      },
      {
        icon: ShieldCheck,
        title: "Quality Assurance",
        description: "Comprehensive testing and validation",
        color: "bg-purple-500 text-white",
        features: ["Automated Testing", "Manual Testing", "Performance Testing", "Security Testing"]
      },
      {
        icon: Users,
        title: "Training & Documentation",
        description: "User training and comprehensive documentation",
        color: "bg-orange-500 text-white",
        features: ["User Manuals", "Video Tutorials", "Live Training", "Knowledge Base"]
      }
    ]
  };

  const products = [
    {
      id: 'crm',
      name: "Global CRM Suite",
      description: "Enterprise-grade customer relationship management platform",
      image: "https://images.unsplash.com/photo-1669023414162-5bb06bbff0ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMHByb2R1Y3RzJTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzU5MjA0ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["360° Customer View", "Sales Pipeline Management", "Marketing Automation", "Advanced Analytics", "Mobile CRM App", "Integration APIs"],
      price: "Starting from $99/month",
      category: "Business Management"
    },
    {
      id: 'hrm',
      name: "Global HRM Platform",
      description: "Comprehensive human resource management solution",
      image: "https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya3xlbnwxfHx8fDE3NTkyMDQ4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Employee Self-Service", "Payroll Management", "Performance Reviews", "Recruitment Portal", "Time & Attendance", "Compliance Management"],
      price: "Starting from $149/month",
      category: "Human Resources"
    },
    {
      id: 'ecommerce',
      name: "Global Commerce",
      description: "Next-generation e-commerce platform",
      image: "https://images.unsplash.com/photo-1688413709025-5f085266935a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYmFja2dyb3VuZCUyMGFic3RyYWN0fGVufDF8fHx8MTc1OTIwNDgwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Multi-vendor Marketplace", "AI-powered Recommendations", "Advanced Analytics", "Mobile Commerce", "Payment Gateway Integration", "Inventory Management"],
      price: "Starting from $299/month",
      category: "E-commerce"
    },
    {
      id: 'ai-platform',
      name: "Global AI Suite",
      description: "Comprehensive AI and machine learning platform",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTkxNTA2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics", "AutoML Capabilities", "Real-time Insights"],
      price: "Custom Pricing",
      category: "Artificial Intelligence"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Modern Hero Section */}
      <section className="min-h-screen flex items-center relative bg-gradient-to-br from-gray-50 via-white to-green-50 overflow-hidden">
        
        {/* Modern Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-bl from-green-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-tr from-blue-100 to-transparent rounded-full blur-3xl opacity-60" />
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, -25, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/6 w-5 h-5 bg-green-400 rounded-full opacity-40"
          />
          <motion.div
            animate={{ y: [0, 20, 0], x: [0, 12, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/2 right-1/6 w-6 h-6 bg-blue-400 rounded-full opacity-30"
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
              <span className="bg-gradient-to-r from-green-600 to-blue-500 bg-clip-text text-transparent font-bold">
                Services
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Comprehensive technology solutions designed to{' '}
              <span className="text-green-600 font-medium">transform your business</span>{' '}
              and drive unprecedented growth in the digital era.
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
                className="group bg-green-600 hover:bg-green-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('contact')}
                data-cursor="pointer"
              >
                Start Your Project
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
          </motion.div>
        </div>
      </section>

      {/* Services Categories Section */}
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
              Service <span className="text-green-600">Categories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Choose from our comprehensive range of technology services tailored to your business needs.
            </p>
          </motion.div>

          {/* Service Category Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {serviceCategories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center px-8 py-4 rounded-2xl transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-green-600 text-white shadow-xl shadow-green-600/30'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                }`}
                data-cursor="pointer"
              >
                <category.icon className="w-5 h-5 mr-3" />
                {category.name}
              </motion.button>
            ))}
          </div>

          {/* Services Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {servicesData[activeCategory as keyof typeof servicesData]?.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedService(selectedService === service.title ? null : service.title)}
                  data-cursor="pointer"
                >
                  <div className="h-full p-8 rounded-3xl hover:bg-gradient-to-br hover:from-green-50 hover:to-gray-50 transition-all duration-500 border border-transparent hover:border-green-100">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 group-hover:scale-110 transition-all duration-300">
                      <service.icon className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                    
                    <AnimatePresence>
                      {selectedService === service.title && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-gray-200 pt-4 mt-4"
                        >
                          <h4 className="text-sm text-green-600 mb-3 font-medium">Key Features:</h4>
                          <div className="space-y-2">
                            {service.features?.map((feature, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-sm text-gray-600 flex items-center"
                              >
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                                {feature}
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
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
              Ready-to-Deploy <span className="text-green-400">Products</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Enterprise-grade software solutions ready for immediate deployment. 
              Accelerate your digital transformation with our proven products.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedProduct(selectedProduct === product.id ? null : product.id)}
                className="group cursor-pointer"
                data-cursor="pointer"
              >
                <div className="relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all duration-500">
                  <div className="aspect-video relative overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-2xl text-white mb-3 group-hover:text-green-400 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{product.description}</p>
                    <div className="text-green-400 mb-6">{product.price}</div>
                    
                    <AnimatePresence>
                      {selectedProduct === product.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-white/20 pt-6 mt-6"
                        >
                          <h4 className="text-green-400 mb-4 font-medium">Product Features:</h4>
                          <div className="grid grid-cols-2 gap-3 mb-6">
                            {product.features.map((feature, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-sm text-gray-300 flex items-center"
                              >
                                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0"></div>
                                {feature}
                              </motion.div>
                            ))}
                          </div>
                          <div className="flex gap-4">
                            <Button 
                              size="sm" 
                              className="bg-green-500 hover:bg-green-600 text-white"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPageChange('contact');
                              }}
                            >
                              Request Demo
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                            <Button 
                              variant="outline"
                              size="sm" 
                              className="border-white/30 text-gray-300 hover:bg-white/10"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPageChange('projects');
                              }}
                            >
                              View Details
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-green-50 to-white relative">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-8">
              Ready to Get <span className="text-green-600">Started?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how our services and products can help you achieve your business goals 
              and drive digital transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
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
                View Case Studies
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}