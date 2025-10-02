import { motion } from 'motion/react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowRight, Linkedin, Github, Mail, MapPin, Award, Users, Globe, Code2 } from 'lucide-react';

interface TeamPageProps {
  onPageChange: (page: string) => void;
}

export default function TeamPage({ onPageChange }: TeamPageProps) {
  const teamStats = [
    { number: "50+", label: "Expert Developers", icon: Code2 },
    { number: "15+", label: "Countries Represented", icon: Globe },
    { number: "100+", label: "Certifications", icon: Award },
    { number: "8", label: "Years Average Experience", icon: Users }
  ];

  const leadership = [
    {
      name: "David Johnson",
      position: "Chief Executive Officer",
      experience: "15+ years",
      specialization: "Digital Strategy & Leadership",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTkxNDk1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Visionary leader driving global expansion and innovation in software development. Former VP at Fortune 500 tech companies.",
      achievements: ["Built 3 successful startups", "Led teams of 200+ developers", "Generated $50M+ in revenue"]
    },
    {
      name: "Sarah Chen",
      position: "Chief Technology Officer",
      experience: "12+ years",
      specialization: "AI & Cloud Architecture",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTkxNDk1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Technology expert specializing in AI-powered solutions and scalable cloud architectures. PhD in Computer Science from MIT.",
      achievements: ["20+ AI patents", "Google Cloud Architect", "Published 15 research papers"]
    },
    {
      name: "Michael Rodriguez",
      position: "VP of Engineering",
      experience: "10+ years",
      specialization: "Full-Stack Development",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTkxNDk1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Full-stack development expert with deep expertise in modern frameworks and development methodologies.",
      achievements: ["Led 50+ successful projects", "AWS Solutions Architect", "Open source contributor"]
    },
    {
      name: "Emily Wang",
      position: "Head of Design",
      experience: "8+ years",
      specialization: "UI/UX & Product Design",
      image: "https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NTkxNDk1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      bio: "Creative design leader focused on user-centered design and creating intuitive digital experiences.",
      achievements: ["Design award winner", "UX certified professional", "Mentor to 20+ designers"]
    }
  ];

  const departments = [
    {
      name: "Frontend Development",
      team_size: "12",
      technologies: ["React", "Vue.js", "Angular", "TypeScript"],
      specialization: "Modern web interfaces and user experiences"
    },
    {
      name: "Backend Development",
      team_size: "15",
      technologies: ["Node.js", "Python", "Java", "Go"],
      specialization: "Scalable server architectures and APIs"
    },
    {
      name: "Mobile Development",
      team_size: "8",
      technologies: ["React Native", "Flutter", "iOS", "Android"],
      specialization: "Cross-platform and native mobile applications"
    },
    {
      name: "DevOps & Cloud",
      team_size: "6",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
      specialization: "Infrastructure automation and deployment"
    },
    {
      name: "Data & AI",
      team_size: "7",
      technologies: ["Python", "TensorFlow", "PyTorch", "Hadoop"],
      specialization: "Machine learning and data analytics solutions"
    },
    {
      name: "Quality Assurance",
      team_size: "5",
      technologies: ["Selenium", "Jest", "Cypress", "Postman"],
      specialization: "Comprehensive testing and quality validation"
    }
  ];

  const values = [
    {
      title: "Innovation First",
      description: "We embrace cutting-edge technologies and methodologies to deliver exceptional solutions.",
      icon: "🚀"
    },
    {
      title: "Collaborative Culture",
      description: "Our diverse, global team works together to achieve extraordinary results.",
      icon: "🤝"
    },
    {
      title: "Continuous Learning",
      description: "We invest in our team's growth through ongoing training and skill development.",
      icon: "📚"
    },
    {
      title: "Work-Life Balance",
      description: "We believe in maintaining a healthy balance that enables peak performance.",
      icon: "⚖️"
    }
  ];

  const globalOffices = [
    { city: "San Francisco", country: "USA", team: "15 members" },
    { city: "London", country: "UK", team: "12 members" },
    { city: "Toronto", country: "Canada", team: "8 members" },
    { city: "Singapore", country: "Singapore", team: "10 members" },
    { city: "Mumbai", country: "India", team: "25 members" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Height */}
      <section className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-green-50 to-gray-100 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            animate={{
              x: [0, 90, 0],
              y: [0, -110, 0],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/3 left-1/4 w-72 h-72 bg-green-200/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -140, 0],
              y: [0, 90, 0],
            }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-1/3 right-1/4 w-88 h-88 bg-purple-200/20 rounded-full blur-3xl"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h1 className="text-6xl md:text-7xl mb-8 text-gray-800 leading-tight">Meet Our Team</h1>
            <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our global team of experts combines deep technical knowledge with creative problem-solving 
              to deliver world-class software solutions.
            </p>
          </motion.div>

          {/* Team Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {teamStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <stat.icon className="text-green-600" size={32} />
                </motion.div>
                <div className="text-3xl text-green-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-6 text-gray-800">Leadership Team</h2>
            <p className="text-lg text-gray-600">Meet the visionaries who guide our company's direction and growth</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="relative mb-6"
                    >
                      <img 
                        src={leader.image} 
                        alt={leader.name}
                        className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-green-100"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                        <Award className="text-white" size={16} />
                      </div>
                    </motion.div>
                    
                    <h3 className="text-lg mb-1 text-gray-800">{leader.name}</h3>
                    <p className="text-green-600 mb-2">{leader.position}</p>
                    <p className="text-sm text-gray-500 mb-4">{leader.experience} experience</p>
                    <p className="text-sm text-gray-600 mb-4">{leader.bio}</p>
                    
                    <div className="space-y-2 mb-4">
                      {leader.achievements.map((achievement, idx) => (
                        <div key={idx} className="text-xs text-gray-500 flex items-center">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                          {achievement}
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors"
                      >
                        <Linkedin className="text-blue-600" size={16} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.2 }}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                      >
                        <Mail className="text-gray-600" size={16} />
                      </motion.button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Teams */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-6 text-gray-800">Our Development Teams</h2>
            <p className="text-lg text-gray-600">Specialized teams with deep expertise in cutting-edge technologies</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg text-gray-800">{dept.name}</h3>
                      <div className="text-2xl text-green-600">{dept.team_size}</div>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">{dept.specialization}</p>
                    <div className="flex flex-wrap gap-2">
                      {dept.technologies.map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-green-100 text-green-600 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-6 text-gray-800">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that drive our team culture and success</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-6">Global Presence</h2>
            <p className="text-xl opacity-90">Our team spans across continents, delivering 24/7 support and local expertise</p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
            {globalOffices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
                >
                  <MapPin className="text-white" size={24} />
                </motion.div>
                <div className="text-lg mb-1">{office.city}</div>
                <div className="text-sm opacity-75 mb-2">{office.country}</div>
                <div className="text-xs opacity-90">{office.team}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button 
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3"
              onClick={() => onPageChange('contact')}
            >
              Join Our Team
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}