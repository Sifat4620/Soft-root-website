import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/ui/button';
import { ArrowRight, MapPin, Clock, Users, Award, Coffee, Heart, Zap, Globe, Code, Briefcase, DollarSign, Calendar, Mail, Search, Filter, ChevronDown } from 'lucide-react';

interface CareerPageProps {
  onPageChange: (page: string) => void;
}

export default function CareerPage({ onPageChange }: CareerPageProps) {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const departments = [
    { id: 'all', name: 'All Departments', count: 15 },
    { id: 'engineering', name: 'Engineering', count: 8 },
    { id: 'design', name: 'Design & UX', count: 3 },
    { id: 'product', name: 'Product Management', count: 2 },
    { id: 'sales', name: 'Sales & Marketing', count: 2 }
  ];

  const locations = [
    { id: 'all', name: 'All Locations' },
    { id: 'remote', name: 'Remote' },
    { id: 'usa', name: 'USA' },
    { id: 'uk', name: 'United Kingdom' },
    { id: 'canada', name: 'Canada' }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs",
      features: ["Medical, Dental, Vision", "Mental Health Support", "Gym Membership", "Wellness Stipend"]
    },
    {
      icon: Coffee,
      title: "Work-Life Balance",
      description: "Flexible schedules, unlimited PTO, and remote work options",
      features: ["Flexible Hours", "Unlimited PTO", "Remote Work", "4-Day Work Week Option"]
    },
    {
      icon: Zap,
      title: "Growth & Learning",
      description: "Professional development opportunities and continuous learning support",
      features: ["Learning Budget", "Conference Attendance", "Certification Support", "Mentorship Program"]
    },
    {
      icon: Award,
      title: "Compensation & Equity",
      description: "Competitive salaries, equity options, and performance bonuses",
      features: ["Competitive Salary", "Equity Options", "Performance Bonuses", "Annual Reviews"]
    },
    {
      icon: Users,
      title: "Team & Culture",
      description: "Collaborative environment with diverse, talented teams worldwide",
      features: ["Team Events", "Diversity Programs", "Open Communication", "Innovation Time"]
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Work on projects that make a difference for clients around the world",
      features: ["Global Projects", "Client Impact", "Innovation Focus", "Social Responsibility"]
    }
  ];

  const jobs = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      department: "engineering",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $160k",
      description: "Join our engineering team to build scalable web applications and APIs that serve millions of users worldwide.",
      requirements: [
        "5+ years of experience with React, Node.js, and TypeScript",
        "Experience with cloud platforms (AWS, Azure, or GCP)",
        "Strong understanding of database design and optimization",
        "Experience with microservices architecture",
        "Excellent communication and collaboration skills"
      ],
      responsibilities: [
        "Design and develop high-quality, scalable web applications",
        "Collaborate with cross-functional teams to deliver features",
        "Mentor junior developers and contribute to code reviews",
        "Participate in architecture decisions and technical planning",
        "Ensure code quality and maintain documentation"
      ],
      benefits: ["Remote work", "Equity package", "Learning budget", "Flexible hours"]
    },
    {
      id: 2,
      title: "UX/UI Designer",
      department: "design",
      location: "USA",
      type: "Full-time",
      salary: "$90k - $130k",
      description: "Create beautiful, intuitive user experiences for our enterprise software products and client projects.",
      requirements: [
        "3+ years of experience in UX/UI design",
        "Proficiency in Figma, Adobe Creative Suite, and prototyping tools",
        "Strong portfolio demonstrating user-centered design process",
        "Experience with design systems and component libraries",
        "Understanding of front-end development principles"
      ],
      responsibilities: [
        "Design user interfaces for web and mobile applications",
        "Conduct user research and usability testing",
        "Create and maintain design systems",
        "Collaborate with developers to ensure design implementation",
        "Present design concepts to stakeholders"
      ],
      benefits: ["Health insurance", "401k matching", "Creative tools budget", "Conference attendance"]
    },
    {
      id: 3,
      title: "DevOps Engineer",
      department: "engineering",
      location: "UK",
      type: "Full-time",
      salary: "£80k - £110k",
      description: "Help us scale our infrastructure and improve deployment processes for our global client base.",
      requirements: [
        "4+ years of experience with AWS/Azure cloud platforms",
        "Strong knowledge of Docker, Kubernetes, and CI/CD pipelines",
        "Experience with Infrastructure as Code (Terraform, CloudFormation)",
        "Proficiency in scripting languages (Python, Bash, PowerShell)",
        "Experience with monitoring and logging tools"
      ],
      responsibilities: [
        "Design and maintain cloud infrastructure",
        "Implement and improve CI/CD pipelines",
        "Monitor system performance and ensure reliability",
        "Automate deployment and scaling processes",
        "Collaborate with development teams on best practices"
      ],
      benefits: ["Flexible working", "Pension scheme", "Training budget", "Team events"]
    },
    {
      id: 4,
      title: "Product Manager",
      department: "product",
      location: "Canada",
      type: "Full-time",
      salary: "CAD $110k - $150k",
      description: "Drive product strategy and execution for our enterprise software solutions and client projects.",
      requirements: [
        "5+ years of product management experience in B2B software",
        "Strong analytical and problem-solving skills",
        "Experience with agile development methodologies",
        "Excellent communication and presentation skills",
        "Technical background or strong technical understanding"
      ],
      responsibilities: [
        "Define product roadmap and strategy",
        "Work closely with engineering and design teams",
        "Gather and analyze customer feedback",
        "Manage product launches and feature releases",
        "Coordinate with stakeholders across the organization"
      ],
      benefits: ["Health benefits", "Stock options", "Professional development", "Remote flexibility"]
    },
    {
      id: 5,
      title: "Sales Development Representative",
      department: "sales",
      location: "Remote",
      type: "Full-time",
      salary: "$60k - $80k + Commission",
      description: "Help grow our client base by identifying and qualifying potential customers for our software development services.",
      requirements: [
        "2+ years of experience in B2B sales or lead generation",
        "Strong communication and interpersonal skills",
        "Experience with CRM tools (Salesforce, HubSpot, etc.)",
        "Self-motivated with a results-oriented mindset",
        "Interest in technology and software development"
      ],
      responsibilities: [
        "Generate and qualify leads through various channels",
        "Conduct initial discovery calls with prospects",
        "Manage and update CRM with accurate information",
        "Collaborate with sales team to close deals",
        "Participate in sales and marketing campaigns"
      ],
      benefits: ["Commission structure", "Remote work", "Sales training", "Career growth"]
    },
    {
      id: 6,
      title: "Mobile App Developer (React Native)",
      department: "engineering",
      location: "Remote",
      type: "Full-time",
      salary: "$100k - $140k",
      description: "Build cutting-edge mobile applications using React Native for iOS and Android platforms.",
      requirements: [
        "4+ years of mobile development experience",
        "Strong proficiency in React Native and JavaScript/TypeScript",
        "Experience with native iOS or Android development",
        "Knowledge of mobile app deployment processes",
        "Understanding of mobile UI/UX principles"
      ],
      responsibilities: [
        "Develop cross-platform mobile applications",
        "Optimize app performance and user experience",
        "Integrate with APIs and third-party services",
        "Collaborate with designers and backend developers",
        "Maintain and update existing mobile applications"
      ],
      benefits: ["Remote work", "Equity options", "Device allowance", "Conference budget"]
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const departmentMatch = selectedDepartment === 'all' || job.department === selectedDepartment;
    const locationMatch = selectedLocation === 'all' || 
      (selectedLocation === 'remote' && job.location === 'Remote') ||
      (selectedLocation === 'usa' && job.location === 'USA') ||
      (selectedLocation === 'uk' && job.location === 'UK') ||
      (selectedLocation === 'canada' && job.location === 'Canada');
    
    return departmentMatch && locationMatch;
  });

  const stats = [
    { number: "50+", label: "Team Members", icon: Users },
    { number: "25+", label: "Countries", icon: Globe },
    { number: "98%", label: "Employee Satisfaction", icon: Heart },
    { number: "15+", label: "Open Positions", icon: Briefcase }
  ];

  return (
    <div className="min-h-screen">
      {/* Modern Hero Section */}
      <section className="min-h-screen flex items-center relative bg-gradient-to-br from-gray-50 via-white to-purple-50 overflow-hidden">
        
        {/* Modern Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-bl from-purple-100 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-tr from-green-100 to-transparent rounded-full blur-3xl opacity-60" />
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, -25, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/6 w-5 h-5 bg-purple-400 rounded-full opacity-40"
          />
          <motion.div
            animate={{ y: [0, 20, 0], x: [0, 12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/2 right-1/6 w-6 h-6 bg-green-400 rounded-full opacity-30"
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
              Join{' '}
              <span className="bg-gradient-to-r from-purple-600 to-green-500 bg-clip-text text-transparent font-bold">
                Global
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Build the future of technology with a{' '}
              <span className="text-purple-600 font-medium">world-class team</span>{' '}
              that values innovation, collaboration, and personal growth.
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
                className="group bg-purple-600 hover:bg-purple-700 text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' })}
                data-cursor="pointer"
              >
                View Open Positions
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('contact')}
                data-cursor="pointer"
              >
                Contact HR Team
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group text-center"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 group-hover:scale-110 transition-all duration-300">
                    <stat.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-2xl md:text-3xl text-purple-600 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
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
              Why Choose <span className="text-purple-600">Global?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe that happy, healthy, and motivated employees create the best work. Here's what we offer to support your success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group"
              >
                <div className="h-full p-8 rounded-3xl hover:bg-gradient-to-br hover:from-purple-50 hover:to-gray-50 transition-all duration-500 border border-transparent hover:border-purple-100">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-200 group-hover:scale-110 transition-all duration-300">
                    <benefit.icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{benefit.description}</p>
                  <ul className="space-y-2">
                    {benefit.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-500 flex items-center">
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions" className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl text-gray-900 mb-6">
              Open <span className="text-purple-600">Positions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Find your next opportunity and join our mission to transform businesses through innovative technology solutions.
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            <div className="flex gap-2">
              <span className="text-sm text-gray-600 flex items-center mr-4">
                <Filter className="w-4 h-4 mr-2" />Filter by:
              </span>
            </div>
            
            {/* Department Filter */}
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedDepartment === dept.id
                      ? 'bg-purple-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                  }`}
                >
                  {dept.name} ({dept.count})
                </button>
              ))}
            </div>
            
            {/* Location Filter */}
            <div className="flex flex-wrap gap-2">
              {locations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => setSelectedLocation(location.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedLocation === location.id
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            <AnimatePresence>
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div 
                    className="p-8 cursor-pointer"
                    onClick={() => setSelectedJob(selectedJob === job.id.toString() ? null : job.id.toString())}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <h3 className="text-2xl font-semibold text-gray-900">{job.title}</h3>
                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm capitalize">
                            {job.department}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-4">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            {job.type}
                          </div>
                          <div className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-2" />
                            {job.salary}
                          </div>
                        </div>
                        
                        <p className="text-gray-700 leading-relaxed mb-4">{job.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                          {job.benefits.slice(0, 3).map((benefit, benefitIndex) => (
                            <span key={benefitIndex} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              {benefit}
                            </span>
                          ))}
                          {job.benefits.length > 3 && (
                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              +{job.benefits.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-6 lg:mt-0">
                        <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                          Apply Now
                        </Button>
                        <motion.div
                          animate={{ rotate: selectedJob === job.id.toString() ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                  
                  <AnimatePresence>
                    {selectedJob === job.id.toString() && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-gray-200 bg-gray-50"
                      >
                        <div className="p-8 space-y-8">
                          <div className="grid md:grid-cols-2 gap-8">
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900 mb-4">Requirements:</h4>
                              <ul className="space-y-3">
                                {job.requirements.map((req, reqIndex) => (
                                  <li key={reqIndex} className="text-gray-700 flex items-start">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                                    {req}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900 mb-4">Responsibilities:</h4>
                              <ul className="space-y-3">
                                {job.responsibilities.map((resp, respIndex) => (
                                  <li key={respIndex} className="text-gray-700 flex items-start">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                                    {resp}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          
                          <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
                              Apply for this Position
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="lg" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                              <Mail className="mr-2 w-4 h-4" />
                              Email to a Friend
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl text-gray-600 mb-2">No positions found</h3>
              <p className="text-gray-500">Try adjusting your filters or check back later for new opportunities.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-purple-900 via-purple-800 to-green-900 relative overflow-hidden">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl text-white mb-8 leading-tight">
              Don't See Your <br />
              <span className="text-green-400">Perfect Role?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              We're always looking for exceptional talent. Send us your resume and tell us 
              how you'd like to contribute to our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="bg-green-500 hover:bg-green-400 text-gray-900 px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('contact')}
                data-cursor="pointer"
              >
                Send Your Resume
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 text-gray-300 hover:bg-white hover:text-gray-900 px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                onClick={() => onPageChange('about')}
                data-cursor="pointer"
              >
                Learn About Our Culture
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}