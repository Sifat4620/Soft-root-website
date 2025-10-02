import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/ui/button';
import { ArrowRight, ExternalLink, Github, Calendar, Users, Globe, Code2, Smartphone, Database, Cloud, Award, TrendingUp, Zap, Target } from 'lucide-react';

interface ProjectsPageProps {
  onPageChange: (page: string) => void;
}

export default function ProjectsPage({ onPageChange }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'All Projects', icon: Globe },
    { id: 'web', name: 'Web Applications', icon: Code2 },
    { id: 'mobile', name: 'Mobile Apps', icon: Smartphone },
    { id: 'enterprise', name: 'Enterprise Solutions', icon: Database },
    { id: 'ecommerce', name: 'E-commerce', icon: TrendingUp },
    { id: 'ai', name: 'AI & ML', icon: Zap }
  ];

  const projects = [
    {
      id: 1,
      title: "Global E-commerce Marketplace",
      category: "ecommerce",
      description: "Next-generation multi-vendor marketplace with AI-powered recommendations and real-time analytics",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwbGF0Zm9ybXxlbnwxfHx8fDE3NTkyMDU4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React", "Node.js", "MongoDB", "AWS", "Redis", "Elasticsearch"],
      duration: "10 months",
      team: "15 specialists",
      client: "RetailTech Global",
      budget: "$2.5M",
      results: ["400% increase in sales volume", "75M+ active users globally", "99.9% system uptime", "150+ integrated vendors"],
      features: [
        "Multi-vendor marketplace architecture",
        "AI-powered product recommendations",
        "Real-time inventory synchronization",
        "Advanced payment gateway integration",
        "Comprehensive analytics dashboard",
        "Mobile-first responsive design",
        "Multi-language & currency support",
        "Advanced search with filters"
      ],
      testimonial: "Global transformed our business completely. The platform exceeded all expectations and delivered phenomenal results.",
      clientRole: "CTO, RetailTech Global"
    },
    {
      id: 2,
      title: "Healthcare Management Ecosystem",
      category: "enterprise",
      description: "Comprehensive patient management system with telemedicine capabilities and AI diagnostics",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkyMDU4NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Vue.js", "Python", "PostgreSQL", "Docker", "Kubernetes", "TensorFlow"],
      duration: "12 months",
      team: "18 specialists",
      client: "MediCare Solutions",
      budget: "$3.2M",
      results: ["85% reduction in patient wait times", "10M+ patient records managed", "50+ healthcare facilities connected", "95% patient satisfaction rate"],
      features: [
        "Electronic Health Records (EHR)",
        "Telemedicine video consultations",
        "AI-powered diagnostic assistance",
        "Appointment scheduling system",
        "Prescription management",
        "Insurance claims processing",
        "Real-time patient monitoring",
        "HIPAA compliant security"
      ],
      testimonial: "The system revolutionized our patient care delivery and operational efficiency beyond our expectations.",
      clientRole: "Chief Medical Officer, MediCare Solutions"
    },
    {
      id: 3,
      title: "FinTech Trading Platform",
      category: "web",
      description: "Real-time cryptocurrency and stock trading platform with advanced analytics and portfolio management",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwdHJhZGluZ3xlbnwxfHx8fDE3NTkyMDU4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Angular", "Java Spring", "Redis", "Apache Kafka", "MySQL", "WebSocket"],
      duration: "14 months",
      team: "20 specialists",
      client: "TradeTech Pro",
      budget: "$4.1M",
      results: ["$50B+ trading volume processed", "500K+ active traders", "0.1s average execution time", "99.99% platform reliability"],
      features: [
        "Real-time market data streaming",
        "Advanced charting and analytics",
        "Portfolio management tools",
        "Risk assessment algorithms",
        "Multi-asset trading support",
        "Social trading features",
        "Mobile trading applications",
        "Regulatory compliance tools"
      ],
      testimonial: "Global delivered a world-class trading platform that positioned us as a market leader in fintech innovation.",
      clientRole: "CEO, TradeTech Pro"
    },
    {
      id: 4,
      title: "Smart IoT Agriculture System",
      category: "ai",
      description: "AI-driven precision agriculture platform with IoT sensors and predictive analytics",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc1OTIwNTg1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React Native", "Python", "AWS IoT", "TensorFlow", "InfluxDB", "Grafana"],
      duration: "8 months",
      team: "12 specialists",
      client: "AgriTech Innovations",
      budget: "$1.8M",
      results: ["40% increase in crop yields", "60% reduction in water usage", "1M+ acres monitored", "500+ farms connected"],
      features: [
        "IoT sensor network integration",
        "Weather prediction algorithms",
        "Crop health monitoring",
        "Automated irrigation control",
        "Pest detection using computer vision",
        "Yield prediction models",
        "Resource optimization tools",
        "Farmer mobile applications"
      ],
      testimonial: "The AI-powered insights transformed our farming operations and significantly improved our sustainability metrics.",
      clientRole: "Director of Operations, AgriTech Innovations"
    },
    {
      id: 5,
      title: "Global Logistics Management",
      category: "enterprise",
      description: "End-to-end supply chain and logistics management platform with real-time tracking",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBtYW5hZ2VtZW50fGVufDF8fHx8MTc1OTIwNTg2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["React", "Microservices", "Kubernetes", "MongoDB", "RabbitMQ", "GPS APIs"],
      duration: "16 months",
      team: "25 specialists",
      client: "LogiFlow Corporation",
      budget: "$5.5M",
      results: ["35% reduction in delivery times", "90% improvement in tracking accuracy", "10M+ shipments processed", "200+ global partners integrated"],
      features: [
        "Real-time shipment tracking",
        "Route optimization algorithms",
        "Warehouse management system",
        "Automated inventory control",
        "Vendor management portal",
        "Analytics and reporting dashboard",
        "Mobile driver applications",
        "Customer notification system"
      ],
      testimonial: "Global's logistics platform revolutionized our supply chain operations and dramatically improved customer satisfaction.",
      clientRole: "VP of Operations, LogiFlow Corporation"
    },
    {
      id: 6,
      title: "Social Learning Mobile App",
      category: "mobile",
      description: "Interactive educational platform with gamification, live streaming, and peer-to-peer learning",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBhcHB8ZW58MXx8fHwxNzU5MjA1ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      technologies: ["Flutter", "Firebase", "Node.js", "WebRTC", "Redis", "Google Cloud"],
      duration: "9 months",
      team: "14 specialists",
      client: "EduConnect Global",
      budget: "$2.1M",
      results: ["5M+ app downloads", "95% user retention rate", "2M+ hours of learning content", "150+ countries reached"],
      features: [
        "Interactive video lessons",
        "Gamified learning experience",
        "Live streaming capabilities",
        "Peer-to-peer mentoring",
        "Progress tracking and analytics",
        "Offline content download",
        "Multi-language support",
        "Social learning communities"
      ],
      testimonial: "The app transformed online education with its innovative approach to social learning and engagement.",
      clientRole: "Founder & CEO, EduConnect Global"
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const stats = [
    { number: "300+", label: "Projects Completed", icon: Target },
    { number: "98%", label: "Client Satisfaction", icon: Award },
    { number: "$50M+", label: "Value Delivered", icon: TrendingUp },
    { number: "50+", label: "Industries Served", icon: Globe }
  ];

  return (
    <div className="min-h-screen">
      {/* Modern Hero Section */}
      <section className="min-h-screen flex items-center relative bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
        
        {/* Modern Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-bl from-blue-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-tr from-green-100 to-transparent rounded-full blur-3xl opacity-60" />
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/5 w-4 h-4 bg-blue-400 rounded-full opacity-40"
          />
          <motion.div
            animate={{ y: [0, 25, 0], x: [0, 10, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/2 right-1/5 w-6 h-6 bg-green-400 rounded-full opacity-30"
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
              <span className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent font-bold">
                Projects
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Explore our portfolio of{' '}
              <span className="text-blue-600 font-medium">transformative digital solutions</span>{' '}
              that have driven success for businesses across the globe.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group text-center"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                    <stat.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-2xl md:text-3xl text-blue-600 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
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
              Featured <span className="text-blue-600">Case Studies</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover how we've helped businesses transform their operations and achieve remarkable growth through innovative technology solutions.
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wraph justify-center gap-4 mb-16">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center px-6 py-3 rounded-2xl transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/30'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                }`}
                data-cursor="pointer"
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-12"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedProject(selectedProject === project.id.toString() ? null : project.id.toString())}
                  data-cursor="pointer"
                >
                  <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                    <div className="aspect-video relative overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.5 }}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm capitalize">
                          {project.category}
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                          <ExternalLink className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <h3 className="text-xl text-gray-900 mb-3 group-hover:text-blue-600 transition-colors font-semibold">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {project.duration}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {project.team}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                            +{project.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                      
                      <AnimatePresence>
                        {selectedProject === project.id.toString() && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border-t border-gray-200 pt-6 mt-6 space-y-6"
                          >
                            {/* Client & Budget */}
                            <div>
                              <h4 className="text-blue-600 mb-3 font-medium">Project Details:</h4>
                              <div className="space-y-2 text-sm text-gray-600">
                                <div><strong>Client:</strong> {project.client}</div>
                                <div><strong>Budget:</strong> {project.budget}</div>
                                <div><strong>Technologies:</strong> {project.technologies.join(', ')}</div>
                              </div>
                            </div>

                            {/* Results */}
                            <div>
                              <h4 className="text-blue-600 mb-3 font-medium">Key Results:</h4>
                              <div className="grid grid-cols-1 gap-2">
                                {project.results.map((result, idx) => (
                                  <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="text-sm text-gray-600 flex items-center"
                                  >
                                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                                    {result}
                                  </motion.div>
                                ))}
                              </div>
                            </div>

                            {/* Testimonial */}
                            <div className="bg-gradient-to-r from-blue-50 to-gray-50 rounded-2xl p-6">
                              <p className="text-gray-700 italic mb-3">"{project.testimonial}"</p>
                              <div className="text-sm text-blue-600">— {project.clientRole}</div>
                            </div>

                            <div className="flex gap-3">
                              <Button 
                                size="sm" 
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onPageChange('contact');
                                }}
                              >
                                Start Similar Project
                                <ArrowRight className="ml-2 w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline"
                                size="sm" 
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                                onClick={(e) => {
                                  e.stopPropagation();
                                }}
                              >
                                View Details
                                <ExternalLink className="ml-2 w-4 h-4" />
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-green-900 relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl text-white mb-8 leading-tight">
              Ready to Create Your <br />
              <span className="text-green-400">Success Story?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how we can help you achieve similar transformative results 
              and drive your business to new heights of success.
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
                onClick={() => onPageChange('services')}
                data-cursor="pointer"
              >
                Explore Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}