import { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award, Users, Globe, Zap, Calendar, TrendingUp, Sparkles, Shield, Clock, Code, Download, BookOpen, Mail, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import RealisticFlipbook from '../components/RealisticFlipbook';

interface AboutPageProps {
  onPageChange?: (page: string) => void;
}

export default function AboutPage({ onPageChange }: AboutPageProps) {

  const values = [
    {
      icon: Target,
      title: "Mission Driven",
      description: "Delivering innovative solutions that drive business success and create measurable impact"
    },
    {
      icon: Eye,
      title: "Visionary Leadership",
      description: "Leading the future of software development with cutting-edge technologies"
    },
    {
      icon: Award,
      title: "Excellence First",
      description: "Maintaining the highest standards in every project we undertake"
    },
    {
      icon: Users,
      title: "Client Partnership",
      description: "Building long-term partnerships focused on mutual success and growth"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Serving clients across continents with localized expertise"
    },
    {
      icon: Zap,
      title: "Innovation Core",
      description: "Embracing emerging technologies to solve tomorrow's challenges today"
    }
  ];

  const timeline = [
    { year: "2009", event: "Company Founded", desc: "Started with a vision to transform businesses through innovative technology solutions" },
    { year: "2012", event: "First Enterprise Success", desc: "Delivered first major enterprise solution achieving 100% client satisfaction and industry recognition" },
    { year: "2015", event: "Global Expansion", desc: "Expanded operations to serve Fortune 500 clients across USA, UK, Canada, and Australia" },
    { year: "2018", event: "AI & Cloud Pioneer", desc: "Pioneered AI-powered solutions and cloud-native architectures for enterprise transformation" },
    { year: "2021", event: "300+ Projects Milestone", desc: "Completed over 300 successful projects with 99.5% client retention rate and industry awards" },
    { year: "2024", event: "Industry Recognition", desc: "Recognized as Top 10 Software Development Company globally by leading technology publications" }
  ];

  const achievements = [
    { number: "300+", label: "Projects Delivered", icon: Code },
    { number: "75+", label: "Global Clients", icon: Users },
    { number: "99.5%", label: "Client Retention", icon: Award },
    { number: "15+", label: "Years Excellence", icon: Clock },
    { number: "25+", label: "Countries Served", icon: Globe },
    { number: "50+", label: "Team Members", icon: Users }
  ];

  const leadership = [
    {
      name: "Alexander Thompson",
      role: "Chief Executive Officer & Founder",
      experience: "15+ years in enterprise software & digital transformation",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMG1hbnxlbnwxfHx8fDE3NTkyMDU4NjF8MA&ixlib=rb-4.1.0&q=80&w=400",
      quote: "Technology is not just about code; it's about creating solutions that fundamentally transform how businesses operate and grow.",
      bio: "Alexander founded Soft Root with a mission to bridge the gap between cutting-edge technology and real business value. Under his leadership, the company has grown from a startup to an internationally recognized software development firm.",
      expertise: ["Strategic Leadership", "Digital Transformation", "Enterprise Architecture", "Business Development"],
      education: "MBA from Stanford, MS Computer Science from MIT",
      achievements: ["Led 300+ successful projects", "Founded 3 tech startups", "Technology Innovation Award 2023"],
      social: {
        linkedin: "https://linkedin.com/in/alexthompson",
        twitter: "https://twitter.com/alexthompson",
        email: "alex@softroot.com"
      }
    },
    {
      name: "Dr. Sarah Chen",
      role: "Chief Technology Officer",
      experience: "12+ years in AI, cloud technologies & system architecture",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFufGVufDF8fHx8MTc1OTIwNTg2NHww&ixlib=rb-4.1.0&q=80&w=400",
      quote: "The future belongs to organizations that can seamlessly blend artificial intelligence with human creativity to solve complex challenges.",
      bio: "Dr. Chen leads Soft Root's technology vision and innovation initiatives. She has pioneered several breakthrough AI solutions and cloud architectures that have revolutionized how our clients operate.",
      expertise: ["AI & Machine Learning", "Cloud Architecture", "DevOps Excellence", "Innovation Strategy"],
      education: "PhD in Computer Science from Carnegie Mellon, MS from UC Berkeley",
      achievements: ["Published 25+ research papers", "AI Innovation Leader 2023", "Cloud Architecture Expert Certification"],
      social: {
        linkedin: "https://linkedin.com/in/sarahchen",
        twitter: "https://twitter.com/sarahchen",
        email: "sarah@softroot.com"
      }
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Innovation & Strategy",
      experience: "10+ years in emerging technologies & product innovation",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU5MjA1ODY3fDA&ixlib=rb-4.1.0&q=80&w=400",
      quote: "Innovation isn't just about adopting new technologies; it's about reimagining what's possible and turning vision into reality.",
      bio: "Michael drives Soft Root's innovation initiatives and emerging technology adoption. He has successfully led the development of cutting-edge solutions that have positioned Soft Root at the forefront of industry trends.",
      expertise: ["Emerging Technologies", "Product Strategy", "Innovation Management", "Market Research"],
      education: "MS in Innovation Management from Northwestern, BS Computer Engineering",
      achievements: ["Led 50+ innovation projects", "Technology Trend Predictor Award", "Innovation Summit Keynote Speaker"],
      social: {
        linkedin: "https://linkedin.com/in/michaelrodriguez",
        twitter: "https://twitter.com/michaelrodriguez",
        email: "michael@softroot.com"
      }
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Modern Hero Section */}
      <section className="min-h-screen flex items-center relative bg-gradient-to-br from-gray-50 via-white to-green-50 overflow-hidden">
        
        {/* Modern Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-bl from-green-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-tr from-gray-100 to-transparent rounded-full blur-3xl opacity-60" />
          
          {/* Floating geometric elements */}
          <motion.div
            animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/5 w-6 h-6 bg-green-400 rounded-full opacity-40"
          />
          <motion.div
            animate={{ y: [0, 25, 0], x: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/2 right-1/5 w-4 h-4 bg-gray-400 rounded-full opacity-30"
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
              About{' '}
              <span className="bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent font-bold">
                Soft Root
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              A global software development company committed to delivering{' '}
              <span className="text-green-600 font-medium">innovative solutions</span>{' '}
              that empower businesses to achieve their digital transformation goals.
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
                onClick={() => onPageChange?.('contact')}
                data-cursor="pointer"
              >
                <Target className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
                Start Your Project
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange?.('careers')}
                data-cursor="pointer"
              >
                <Users className="mr-3 w-5 h-5 group-hover:scale-110 transition-transform" />
                Join Our Team
              </Button>
            </motion.div>
          </motion.div>

          {/* Modern Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-16 max-w-6xl mx-auto"
          >
            {achievements.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="group text-center p-6"
              >
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-2xl md:text-3xl text-green-600 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Leadership Team Section - Modern Design */}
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
              Meet Our <span className="text-green-600">Leadership</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Visionary leaders with decades of combined experience driving innovation and excellence in technology solutions.
            </p>
          </motion.div>

          <div className="space-y-20">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Leader Image */}
                <div className="lg:w-1/3">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative group"
                  >
                    <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-green-100 to-gray-100 p-2">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>

                {/* Leader Info */}
                <div className="lg:w-2/3 space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                    <div className="text-xl text-green-600 mb-2">{leader.role}</div>
                    <div className="text-gray-500">{leader.experience}</div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-gray-50 rounded-2xl p-6 border border-green-100">
                    <p className="text-gray-700 italic text-lg leading-relaxed">"{leader.quote}"</p>
                  </div>

                  <p className="text-gray-600 leading-relaxed">{leader.bio}</p>

                  {/* Expertise Tags */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Core Expertise:</h4>
                    <div className="flex flex-wrap gap-2">
                      {leader.expertise.map((skill, skillIndex) => (
                        <span key={skillIndex} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Education & Achievements */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Education:</h4>
                      <p className="text-gray-600 text-sm">{leader.education}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Achievements:</h4>
                      <ul className="text-gray-600 text-sm space-y-1">
                        {leader.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-4">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Twitter className="w-4 h-4" />
                      Twitter
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-white mb-8">
              Our Foundation
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Built on strong values and guided by clear vision, we create the future of technology.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="relative p-10 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 h-full">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl text-white mb-6">Our Vision</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  To be the global leader in innovative software solutions, transforming 
                  businesses worldwide through cutting-edge technology and unparalleled expertise.
                </p>
                <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                  <p className="text-green-400 italic text-center">
                    "Shaping the future of digital transformation"
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="relative p-10 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 h-full">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl text-white mb-6">Our Mission</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  To deliver exceptional software solutions that drive business growth, 
                  enhance operational efficiency, and create lasting value for our clients through innovation and excellence.
                </p>
                <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
                  <p className="text-green-400 italic text-center">
                    "Excellence in every solution we deliver"
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-6">
              Our Core <span className="text-green-600">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These fundamental principles guide everything we do and shape our approach to technology and client relationships.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.03 }}
                className="group"
              >
                <div className="h-full p-8 text-center rounded-3xl hover:bg-gradient-to-br hover:from-green-50 hover:to-gray-50 transition-all duration-500">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Revolutionary Journey Roadmap Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 via-white to-green-50/30 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="inline-flex items-center bg-green-100 text-green-700 px-6 py-3 rounded-full mb-8 border border-green-200"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              <span className="font-medium">Our Evolution Story</span>
            </motion.div>
            
            <h2 className="text-5xl md:text-7xl text-gray-900 mb-8 tracking-tight">
              The <span className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 bg-clip-text text-transparent">Roadmap</span> to Excellence
            </h2>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
              From ambitious startup to global technology leader - witness our transformation through 
              <span className="text-green-600 font-medium"> innovation</span>, <span className="text-blue-600 font-medium">dedication</span>, and 
              <span className="text-purple-600 font-medium"> relentless pursuit of excellence</span>.
            </p>
          </motion.div>
          
          {/* Modern Roadmap */}
          <div className="relative">
            {/* Dynamic Roadmap Path */}
            <div className="absolute inset-0 hidden lg:block">
              <svg 
                className="w-full h-full" 
                viewBox="0 0 1200 800" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Animated Path */}
                <motion.path
                  d="M100 400 Q300 200 500 400 T900 200 Q1000 300 1100 400"
                  stroke="url(#gradient)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
                />
                
                {/* Gradient Definition */}
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: "#10b981" }} />
                    <stop offset="50%" style={{ stopColor: "#3b82f6" }} />
                    <stop offset="100%" style={{ stopColor: "#8b5cf6" }} />
                  </linearGradient>
                </defs>
                
                {/* Animated Dots on Path */}
                <motion.circle
                  cx="100"
                  cy="400"
                  r="3"
                  fill="#10b981"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [1, 1.5, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />
                <motion.circle
                  cx="500"
                  cy="400"
                  r="3"
                  fill="#3b82f6"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [1, 1.5, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                />
                <motion.circle
                  cx="900"
                  cy="200"
                  r="3"
                  fill="#8b5cf6"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [1, 1.5, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                />
              </svg>
            </div>
            
            {/* Roadmap Milestones */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
              {timeline.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -12,
                    transition: { duration: 0.3 }
                  }}
                  className={`relative ${index % 2 === 1 ? 'lg:mt-24' : ''}`}
                >
                  {/* Milestone Card */}
                  <div className="group relative">
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500" />
                    
                    {/* Main Card */}
                    <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group-hover:shadow-2xl transition-all duration-500 cursor-pointer" data-cursor="pointer">
                      
                      {/* Year Badge */}
                      <motion.div
                        className={`absolute -top-6 left-8 px-6 py-3 rounded-full text-white font-bold shadow-lg ${
                          index < 2 ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                          index < 4 ? 'bg-gradient-to-r from-blue-500 to-cyan-600' :
                          'bg-gradient-to-r from-purple-500 to-pink-600'
                        }`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Calendar className="w-4 h-4 mr-2 inline" />
                        {milestone.year}
                      </motion.div>
                      
                      {/* Milestone Icon */}
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                        index < 2 ? 'bg-green-100 text-green-600' :
                        index < 4 ? 'bg-blue-100 text-blue-600' :
                        'bg-purple-100 text-purple-600'
                      } group-hover:scale-110 transition-transform duration-300`}>
                        {index === 0 && <Sparkles className="w-8 h-8" />}
                        {index === 1 && <Award className="w-8 h-8" />}
                        {index === 2 && <Globe className="w-8 h-8" />}
                        {index === 3 && <Zap className="w-8 h-8" />}
                        {index === 4 && <Target className="w-8 h-8" />}
                        {index === 5 && <TrendingUp className="w-8 h-8" />}
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                        {milestone.event}
                      </h3>
                      <p className="text-gray-600 leading-relaxed font-light">
                        {milestone.desc}
                      </p>
                      
                      {/* Enhanced Progress Indicator with Stats */}
                      <div className="mt-6 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-500 font-medium">Milestone {index + 1} of {timeline.length}</span>
                          <div className="flex items-center gap-2">
                            {/* Achievement Badge */}
                            <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                              index < 2 ? 'bg-green-100 text-green-700' :
                              index < 4 ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {index === 0 && "FOUNDED"}
                              {index === 1 && "BREAKTHROUGH"}
                              {index === 2 && "EXPANSION"}
                              {index === 3 && "INNOVATION"}
                              {index === 4 && "EXCELLENCE"}
                              {index === 5 && "LEADERSHIP"}
                            </div>
                          </div>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${
                              index < 2 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                              index < 4 ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                              'bg-gradient-to-r from-purple-400 to-purple-600'
                            }`}
                            initial={{ width: '0%' }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: index * 0.2 + 0.5, ease: "easeOut" }}
                          />
                        </div>
                        
                        {/* Impact Metrics */}
                        <div className="mt-3 grid grid-cols-2 gap-4 text-xs">
                          <div className="text-center">
                            <div className="font-bold text-gray-900">
                              {index === 0 && "3"}
                              {index === 1 && "25"}
                              {index === 2 && "4"}
                              {index === 3 && "50+"}
                              {index === 4 && "300+"}
                              {index === 5 && "Top 10"}
                            </div>
                            <div className="text-gray-500">
                              {index === 0 && "Co-founders"}
                              {index === 1 && "Employees"}
                              {index === 2 && "Countries"}
                              {index === 3 && "AI Projects"}
                              {index === 4 && "Projects"}
                              {index === 5 && "Global Rank"}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-gray-900">
                              {index === 0 && "$50K"}
                              {index === 1 && "100%"}
                              {index === 2 && "Fortune 500"}
                              {index === 3 && "Cloud Native"}
                              {index === 4 && "99.5%"}
                              {index === 5 && "Award Winner"}
                            </div>
                            <div className="text-gray-500">
                              {index === 0 && "Initial Investment"}
                              {index === 1 && "Client Satisfaction"}
                              {index === 2 && "Clients Acquired"}
                              {index === 3 && "Architecture"}
                              {index === 4 && "Retention Rate"}
                              {index === 5 && "Industry Recognition"}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Enhanced Hover Stats */}
                      <motion.div
                        className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10"
                        initial={{ y: 10, scale: 0.9 }}
                        animate={{ 
                          y: 0, 
                          scale: 1,
                          transition: { duration: 0.3 }
                        }}
                      >
                        <div className="flex items-center gap-2">
                          {index === 0 && <><Sparkles className="w-3 h-3" /> Company Foundation</>}
                          {index === 1 && <><Award className="w-3 h-3" /> First Major Win</>}
                          {index === 2 && <><Globe className="w-3 h-3" /> Global Presence</>}
                          {index === 3 && <><Zap className="w-3 h-3" /> Tech Innovation</>}
                          {index === 4 && <><Target className="w-3 h-3" /> Major Milestone</>}
                          {index === 5 && <><TrendingUp className="w-3 h-3" /> Industry Leader</>}
                        </div>
                        {/* Tooltip Arrow */}
                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* Connection Lines for Mobile */}
                  {index < timeline.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-8">
                      <motion.div
                        className="w-1 h-16 bg-gradient-to-b from-green-500 to-blue-500 rounded-full"
                        initial={{ height: 0 }}
                        whileInView={{ height: 64 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Future Vision */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-center mt-20"
            >
              <div className="relative inline-block">
                {/* Animated Glow */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-full blur-xl opacity-50"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                <div className="relative bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 text-white px-12 py-6 rounded-full shadow-2xl">
                  <div className="flex items-center gap-4">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-6 h-6" />
                    </motion.div>
                    <span className="text-xl font-bold">The Journey Continues...</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                  </div>
                </div>
              </div>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="text-lg text-gray-600 mt-8 max-w-2xl mx-auto font-light"
              >
                Our roadmap extends beyond today, driven by innovation, powered by passion, 
                and guided by our commitment to transform the digital landscape.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Realistic Flipbook Brochure */}
      <RealisticFlipbook />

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
              Ready to Work <span className="text-green-600">With Us?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Join our growing family of satisfied clients and experience the Soft Root difference in software development excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange?.('contact')}
                data-cursor="pointer"
              >
                Start Your Project
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange?.('careers')}
                data-cursor="pointer"
              >
                Join Our Team
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}