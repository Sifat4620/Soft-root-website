import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Globe, MessageSquare, Headphones } from 'lucide-react';

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export default function ContactPage({ onPageChange }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    timeline: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Global Headquarters",
      details: ["123 Innovation Drive", "Tech Valley, CA 94000", "United States"],
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Phone,
      title: "Phone Support",
      details: ["+1 (555) 123-4567", "+44 20 7123 4567", "+91 80 1234 5678"],
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Mail,
      title: "Email Contact",
      details: ["hello@softroot.com", "sales@softroot.com", "support@softroot.com"],
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM", "24/7 Emergency Support"],
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const globalOffices = [
    {
      city: "San Francisco",
      country: "USA",
      address: "123 Innovation Drive, CA 94000",
      phone: "+1 (555) 123-4567",
      email: "usa@softroot.com"
    },
    {
      city: "London",
      country: "UK",
      address: "456 Tech Street, London EC1A 1BB",
      phone: "+44 20 7123 4567",
      email: "uk@softroot.com"
    },
    {
      city: "Toronto",
      country: "Canada",
      address: "789 Innovation Blvd, Toronto M5V 3A1",
      phone: "+1 (416) 123-4567",
      email: "canada@softroot.com"
    },
    {
      city: "Singapore",
      country: "Singapore",
      address: "321 Business Park, Singapore 018956",
      phone: "+65 6123 4567",
      email: "singapore@softroot.com"
    },
    {
      city: "Mumbai",
      country: "India",
      address: "654 Tech Hub, Mumbai 400001",
      phone: "+91 80 1234 5678",
      email: "india@softroot.com"
    },
    {
      city: "Sydney",
      country: "Australia",
      address: "987 Digital Ave, Sydney NSW 2000",
      phone: "+61 2 9123 4567",
      email: "australia@softroot.com"
    }
  ];

  const contactMethods = [
    {
      icon: MessageSquare,
      title: "Live Chat",
      description: "Get instant answers to your questions",
      action: "Start Chat",
      available: "Available 24/7"
    },
    {
      icon: Headphones,
      title: "Schedule a Call",
      description: "Book a consultation with our experts",
      action: "Book Now",
      available: "Within 24 hours"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us detailed information about your project",
      action: "Send Email",
      available: "Response in 4 hours"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Height */}
      <section className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-green-50 to-gray-100 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 100, 0],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -120, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-green-200/20 rounded-full blur-3xl"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h1 className="text-6xl md:text-7xl mb-8 text-gray-800 leading-tight">Get In Touch</h1>
            <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Ready to transform your business with cutting-edge software solutions? 
              Let's discuss your project and bring your vision to life.
            </p>
          </motion.div>

          {/* Quick Contact Methods */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <method.icon className="text-green-600" size={32} />
                    </motion.div>
                    <h3 className="text-lg mb-2 text-gray-800">{method.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{method.description}</p>
                    <div className="text-green-600 text-sm mb-3">{method.available}</div>
                    <Button className="bg-green-600 hover:bg-green-700 text-white">
                      {method.action}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-3xl mb-6 text-gray-800">Start Your Project</h2>
                  <p className="text-gray-600 mb-8">
                    Fill out the form below and our team will get back to you within 24 hours.
                  </p>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <CheckCircle className="text-green-600 mx-auto mb-4" size={64} />
                      <h3 className="text-xl text-green-600 mb-2">Thank You!</h3>
                      <p className="text-gray-600">Your message has been sent successfully. We'll be in touch soon!</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">Full Name *</label>
                          <Input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            placeholder="John Smith"
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">Email Address *</label>
                          <Input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="john@company.com"
                            className="w-full"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">Company</label>
                          <Input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({...formData, company: e.target.value})}
                            placeholder="Your Company Name"
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">Phone Number</label>
                          <Input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="+1 (555) 123-4567"
                            className="w-full"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">Service Needed *</label>
                          <Select onValueChange={(value) => setFormData({...formData, service: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="web-development">Web Development</SelectItem>
                              <SelectItem value="mobile-apps">Mobile Applications</SelectItem>
                              <SelectItem value="enterprise-software">Enterprise Software</SelectItem>
                              <SelectItem value="ai-solutions">AI Solutions</SelectItem>
                              <SelectItem value="cloud-services">Cloud Services</SelectItem>
                              <SelectItem value="consultation">Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">Project Budget</label>
                          <Select onValueChange={(value) => setFormData({...formData, budget: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-25k">Under $25k</SelectItem>
                              <SelectItem value="25k-50k">$25k - $50k</SelectItem>
                              <SelectItem value="50k-100k">$50k - $100k</SelectItem>
                              <SelectItem value="100k-250k">$100k - $250k</SelectItem>
                              <SelectItem value="over-250k">Over $250k</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm mb-2 text-gray-700">Project Timeline</label>
                        <Select onValueChange={(value) => setFormData({...formData, timeline: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="asap">ASAP</SelectItem>
                            <SelectItem value="1-3-months">1-3 months</SelectItem>
                            <SelectItem value="3-6-months">3-6 months</SelectItem>
                            <SelectItem value="6-12-months">6-12 months</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="block text-sm mb-2 text-gray-700">Project Details *</label>
                        <Textarea
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          placeholder="Tell us about your project requirements, goals, and any specific features you need..."
                          className="w-full h-32"
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                      >
                        <Send className="mr-2" size={16} />
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl mb-6 text-gray-800">Contact Information</h2>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-4"
                    >
                      <div className={`p-3 rounded-lg ${info.color}`}>
                        <info.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg mb-2 text-gray-800">{info.title}</h3>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gray-100 rounded-lg h-64 flex items-center justify-center"
              >
                <div className="text-center">
                  <Globe className="text-gray-400 mx-auto mb-2" size={48} />
                  <p className="text-gray-600">Interactive Map</p>
                  <p className="text-sm text-gray-500">Global offices locations</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-6 text-gray-800">Global Offices</h2>
            <p className="text-lg text-gray-600">Connect with our teams around the world</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {globalOffices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <MapPin className="text-green-600 mr-2" size={20} />
                      <h3 className="text-lg text-gray-800">{office.city}, {office.country}</h3>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>{office.address}</p>
                      <div className="flex items-center">
                        <Phone size={14} className="mr-2" />
                        {office.phone}
                      </div>
                      <div className="flex items-center">
                        <Mail size={14} className="mr-2" />
                        {office.email}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join 500+ companies who trust us with their digital transformation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Start Your Project
                <Send className="ml-2" size={16} />
              </Button>
              <Button 
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8 py-3"
                onClick={() => onPageChange('projects')}
              >
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}