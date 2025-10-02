import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight, Play, Monitor, Smartphone, Globe, Database, Cloud, Shield, Code2, Zap } from 'lucide-react';

export default function ProductsSection() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const products = [
    {
      id: 'crm',
      title: 'Enterprise CRM',
      category: 'Business Solutions',
      description: 'AI-powered customer relationship management platform',
      icon: Database,
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=400&h=300&fit=crop',
      price: 'Starting at $299/month',
      features: ['AI Lead Scoring', 'Sales Automation', 'Customer Analytics', 'Mobile App'],
      technologies: ['React', 'Node.js', 'AI/ML', 'MongoDB'],
      demoAvailable: true,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'hrm',
      title: 'Smart HRM Suite',
      category: 'HR Solutions',
      description: 'Complete human resource management system',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=400&h=300&fit=crop',
      price: 'Starting at $199/month',
      features: ['Employee Management', 'Payroll System', 'Performance Tracking', 'Recruitment'],
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'AWS'],
      demoAvailable: true,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Platform',
      category: 'Digital Commerce',
      description: 'Multi-vendor marketplace solution',
      icon: Globe,
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=400&h=300&fit=crop',
      price: 'Starting at $499/month',
      features: ['Multi-vendor Support', 'Payment Gateway', 'Inventory Management', 'Analytics'],
      technologies: ['Next.js', 'Stripe', 'Redis', 'Docker'],
      demoAvailable: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'pos',
      title: 'Smart POS System',
      category: 'Retail Solutions',
      description: 'Cloud-based point of sale system',
      icon: Monitor,
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=400&h=300&fit=crop',
      price: 'Starting at $99/month',
      features: ['Inventory Control', 'Sales Reports', 'Customer Management', 'Multi-location'],
      technologies: ['React Native', 'Express', 'MySQL', 'Flutter'],
      demoAvailable: true,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'mobile',
      title: 'Mobile App Builder',
      category: 'Development Tools',
      description: 'No-code mobile application builder',
      icon: Smartphone,
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=400&h=300&fit=crop',
      price: 'Starting at $149/month',
      features: ['Drag & Drop Builder', 'Real-time Preview', 'App Store Publishing', 'Push Notifications'],
      technologies: ['Flutter', 'Firebase', 'GraphQL', 'TypeScript'],
      demoAvailable: true,
      color: 'from-indigo-500 to-blue-500'
    },
    {
      id: 'cloud',
      title: 'Cloud Management',
      category: 'Infrastructure',
      description: 'Multi-cloud management platform',
      icon: Cloud,
      image: 'https://images.unsplash.com/photo-1554306274-f23873d9a26c?w=400&h=300&fit=crop',
      price: 'Starting at $399/month',
      features: ['Multi-cloud Support', 'Cost Optimization', 'Security Monitoring', 'Auto-scaling'],
      technologies: ['Kubernetes', 'Terraform', 'Grafana', 'Prometheus'],
      demoAvailable: true,
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  const categories = ['All', 'Business Solutions', 'HR Solutions', 'Digital Commerce', 'Retail Solutions', 'Development Tools', 'Infrastructure'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm mb-4">
            <Zap size={16} className="mr-2" />
            Our Products
          </div>
          <h2 className="text-4xl mb-6 text-gray-800">Ready-to-Deploy Solutions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful, scalable products designed to accelerate your business growth with enterprise-grade features
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-green-600 text-white shadow-lg shadow-green-600/30'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
              data-cursor="pointer"
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProduct(selectedProduct === product.id ? null : product.id)}
                data-cursor="pointer"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-500 overflow-hidden border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                      {product.category}
                    </div>
                    
                    {/* Demo Button */}
                    {product.demoAvailable && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white"
                      >
                        <Play size={16} />
                      </motion.div>
                    )}

                    {/* Product Icon */}
                    <div className="absolute bottom-4 left-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-12 h-12 bg-gradient-to-r ${product.color} rounded-lg flex items-center justify-center shadow-lg`}
                      >
                        <product.icon className="text-white" size={24} />
                      </motion.div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl mb-2 text-gray-800 group-hover:text-green-600 transition-colors">
                        {product.title}
                      </h3>
                      <div className="text-right">
                        <div className="text-lg text-green-600">{product.price}</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                          {tech}
                        </span>
                      ))}
                      {product.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-green-100 text-green-600 text-xs rounded-md">
                          +{product.technologies.length - 3} more
                        </span>
                      )}
                    </div>

                    <AnimatePresence>
                      {selectedProduct === product.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t pt-4 space-y-4"
                        >
                          <div>
                            <h4 className="text-sm text-green-600 mb-3">Key Features:</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {product.features.map((feature, idx) => (
                                <motion.div
                                  key={idx}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="text-sm text-gray-600 flex items-center"
                                >
                                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                                  {feature}
                                </motion.div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 pt-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1">
                              <Play size={14} className="mr-1" />
                              Live Demo
                            </Button>
                            <Button size="sm" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                              <Code2 size={14} className="mr-1" />
                              Details
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {selectedProduct !== product.id && (
                      <Button 
                        variant="outline" 
                        className="w-full border-green-600 text-green-600 hover:bg-green-50 group-hover:bg-green-600 group-hover:text-white transition-all duration-300"
                      >
                        Learn More
                        <ArrowRight className="ml-2" size={14} />
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl text-white"
        >
          <h3 className="text-2xl mb-4">Need a Custom Solution?</h3>
          <p className="text-lg opacity-90 mb-6">
            Can't find what you're looking for? We build custom products tailored to your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-white text-green-600 hover:bg-gray-100 px-8"
              data-cursor="pointer"
            >
              Request Custom Product
              <ArrowRight className="ml-2" size={16} />
            </Button>
            <Button 
              variant="outline"
              className="border-white text-white hover:bg-white/10 px-8"
              data-cursor="pointer"
            >
              Schedule Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}