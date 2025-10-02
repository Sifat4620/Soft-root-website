import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Eye, Code2, Palette, Smartphone, Globe, Database, Cloud, Shield, Sparkles, Star } from 'lucide-react';

export default function GallerySection() {
  const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set());
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });
  
  const galleryItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5MTM1MTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Modern Workspace Solutions',
      category: 'Office Design',
      icon: Code2,
      description: 'Collaborative environments that boost productivity',
      tags: ['Modern', 'Collaborative', 'Productivity'],
      height: 'h-80'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1531535807748-218331acbcb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5MTU5MjkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Team Collaboration Tools',
      category: 'Software',
      icon: Globe,
      description: 'Advanced collaboration platforms for remote teams',
      tags: ['Collaboration', 'Remote', 'Communication'],
      height: 'h-96'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1531498860502-7c67cf02f657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kZXxlbnwxfHx8fDE3NTkxMjIzOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Clean Code Architecture',
      category: 'Development',
      icon: Code2,
      description: 'Well-structured, maintainable software solutions',
      tags: ['Clean Code', 'Architecture', 'Best Practices'],
      height: 'h-72'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1758179760853-af9246edaa89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1OTIwOTE2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'UI/UX Excellence',
      category: 'Design',
      icon: Palette,
      description: 'Beautiful, intuitive user interface designs',
      tags: ['UI/UX', 'Design', 'User Experience'],
      height: 'h-88'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTkxNTA2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Mobile Innovation',
      category: 'Mobile',
      icon: Smartphone,
      description: 'Cutting-edge mobile applications and experiences',
      tags: ['Mobile', 'Innovation', 'Apps'],
      height: 'h-84'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1667984390553-7f439e6ae401?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5MTY3MjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Cloud Infrastructure',
      category: 'Cloud',
      icon: Cloud,
      description: 'Scalable, secure cloud computing solutions',
      tags: ['Cloud', 'Infrastructure', 'Scalability'],
      height: 'h-76'
    }
  ];

  // Distribute items into columns for masonry layout
  const distributeItems = () => {
    const columns = [[], [], []];
    galleryItems.forEach((item, index) => {
      columns[index % 3].push(item);
    });
    return columns;
  };

  const columns = distributeItems();

  const ImageCard = ({ item, index, columnIndex }: { item: typeof galleryItems[0], index: number, columnIndex: number }) => {
    const ref = useRef(null);
    const isCardInView = useInView(ref, { 
      threshold: 0.2,
      triggerOnce: true 
    });

    useEffect(() => {
      if (isCardInView) {
        setVisibleImages(prev => new Set(prev).add(item.id));
      }
    }, [isCardInView, item.id]);

    const isVisible = visibleImages.has(item.id);

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 80, scale: 0.8 }}
        animate={isVisible ? { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          transition: {
            duration: 0.8,
            delay: (columnIndex * 0.2) + (index * 0.1),
            ease: [0.25, 0.46, 0.45, 0.94]
          }
        } : {}}
        whileHover={{ 
          y: -12,
          scale: 1.02,
          transition: { duration: 0.4 }
        }}
        className="group cursor-pointer mb-6"
        data-cursor="pointer"
      >
        <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 bg-white/95 backdrop-blur-sm border-0">
          <div className="relative overflow-hidden">
            <div className={`${item.height} overflow-hidden`}>
              <motion.img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.7 }}
              />
            </div>
            
            {/* Gradient Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
            >
              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileHover={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="w-16 h-16 bg-white/15 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-xl border border-white/20"
                >
                  <Eye size={28} />
                </motion.div>
              </div>

              {/* Floating particles on hover */}
              <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/60 rounded-full"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 60}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <Badge className="bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-white border-0 shadow-md">
                <item.icon size={12} className="mr-1" />
                {item.category}
              </Badge>
            </div>

            {/* Rating Stars */}
            <div className="absolute top-4 right-4 flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Content */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="absolute bottom-0 left-0 right-0 p-6 text-white"
            >
              <h3 className="text-xl mb-3">{item.title}</h3>
              <p className="text-sm opacity-90 mb-4 leading-relaxed">{item.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag, tagIndex) => (
                  <motion.span
                    key={tagIndex}
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ delay: tagIndex * 0.1 }}
                    className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    );
  };

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-br from-white via-blue-50/30 to-green-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.div 
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 text-green-700 rounded-full text-sm mb-8 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles size={18} className="mr-2" />
            Creative Showcase
          </motion.div>
          
          <motion.h2 
            className="text-5xl mb-8 text-gray-800 bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Showcase of Excellence
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Explore our creative journey through visual stories that demonstrate our commitment to innovation, quality, and excellence in every project we deliver.
          </motion.p>
        </motion.div>

        {/* Masonry Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-6">
              {column.map((item, itemIndex) => (
                <ImageCard 
                  key={item.id} 
                  item={item} 
                  index={itemIndex}
                  columnIndex={columnIndex}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Enhanced Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-24 grid md:grid-cols-4 gap-8"
        >
          {[
            { number: '250+', label: 'Projects Completed', icon: Database, color: 'from-green-500 to-emerald-600' },
            { number: '99%', label: 'Client Satisfaction', icon: Shield, color: 'from-blue-500 to-cyan-600' },
            { number: '75+', label: 'Team Members', icon: Globe, color: 'from-purple-500 to-pink-600' },
            { number: '24/7', label: 'Support Available', icon: Cloud, color: 'from-orange-500 to-red-600' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08, y: -8 }}
              className="text-center bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500 group"
            >
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.8 }}
                className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl`}
              >
                <stat.icon className="text-white" size={32} />
              </motion.div>
              
              <motion.div
                className="text-4xl text-gray-800 mb-3"
                initial={{ scale: 1 }}
                whileInView={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {stat.number}
              </motion.div>
              
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}