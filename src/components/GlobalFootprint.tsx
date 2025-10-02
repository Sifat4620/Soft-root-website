import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Users, Building, Globe } from 'lucide-react';

export default function GlobalFootprint() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const regions = [
    {
      id: 'north-america',
      name: 'North America',
      position: { x: '25%', y: '30%' },
      clients: '150+',
      projects: '200+',
      offices: '3',
      countries: ['USA', 'Canada', 'Mexico'],
      description: 'Leading technology hub with Fortune 500 clients',
      color: 'bg-blue-500'
    },
    {
      id: 'europe',
      name: 'Europe',
      position: { x: '50%', y: '25%' },
      clients: '120+',
      projects: '180+',
      offices: '4',
      countries: ['UK', 'Germany', 'France', 'Netherlands'],
      description: 'Innovation center with focus on fintech solutions',
      color: 'bg-green-500'
    },
    {
      id: 'asia-pacific',
      name: 'Asia Pacific',
      position: { x: '75%', y: '35%' },
      clients: '200+',
      projects: '300+',
      offices: '5',
      countries: ['Singapore', 'India', 'Australia', 'Japan', 'South Korea'],
      description: 'Fastest growing region with emerging tech solutions',
      color: 'bg-purple-500'
    },
    {
      id: 'middle-east-africa',
      name: 'Middle East & Africa',
      position: { x: '55%', y: '50%' },
      clients: '50+',
      projects: '80+',
      offices: '2',
      countries: ['UAE', 'South Africa'],
      description: 'Emerging markets with digital transformation focus',
      color: 'bg-orange-500'
    },
    {
      id: 'south-america',
      name: 'South America',
      position: { x: '30%', y: '65%' },
      clients: '30+',
      projects: '50+',
      offices: '1',
      countries: ['Brazil'],
      description: 'Growing presence in e-commerce and fintech',
      color: 'bg-red-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-6">Our Global Footprint</h2>
          <p className="text-xl opacity-90 mb-8">
            Select a region on the map to explore our global presence
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Interactive World Map */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative bg-gradient-to-b from-blue-900/50 to-transparent rounded-2xl p-8 h-96 overflow-hidden"
            >
              {/* Simplified World Map Background */}
              <div className="absolute inset-0 opacity-30">
                <svg viewBox="0 0 400 200" className="w-full h-full">
                  <path
                    d="M50,80 Q80,60 120,70 Q160,80 200,75 Q240,70 280,80 Q320,90 350,85"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="opacity-40"
                  />
                  <path
                    d="M30,120 Q70,110 110,115 Q150,120 190,118 Q230,115 270,120 Q310,125 360,120"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    className="opacity-40"
                  />
                </svg>
              </div>

              {/* Region Markers */}
              {regions.map((region) => (
                <motion.div
                  key={region.id}
                  className="absolute cursor-pointer group"
                  style={{
                    left: region.position.x,
                    top: region.position.y,
                    transform: 'translate(-50%, -50%)',
                  }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setSelectedRegion(region.id)}
                >
                  <motion.div
                    className={`w-4 h-4 ${region.color} rounded-full relative`}
                    animate={{
                      scale: selectedRegion === region.id ? [1, 1.5, 1] : 1,
                    }}
                    transition={{
                      duration: 1,
                      repeat: selectedRegion === region.id ? Infinity : 0,
                    }}
                  >
                    {/* Pulse Effect */}
                    <motion.div
                      className={`absolute inset-0 ${region.color} rounded-full opacity-30`}
                      animate={{
                        scale: [1, 2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  </motion.div>
                  
                  {/* Tooltip */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none"
                  >
                    {region.name}
                  </motion.div>
                </motion.div>
              ))}

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {selectedRegion && regions.map((region, index) => {
                  if (region.id === selectedRegion) return null;
                  const selected = regions.find(r => r.id === selectedRegion);
                  if (!selected) return null;
                  
                  return (
                    <motion.line
                      key={index}
                      x1={selected.position.x}
                      y1={selected.position.y}
                      x2={region.position.x}
                      y2={region.position.y}
                      stroke="url(#gradient)"
                      strokeWidth="1"
                      opacity="0.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  );
                })}
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          </div>

          {/* Region Details */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedRegion ? (
                <motion.div
                  key={selectedRegion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6"
                >
                  {regions
                    .filter(region => region.id === selectedRegion)
                    .map((region) => (
                      <div key={region.id}>
                        <h3 className="text-2xl mb-4 text-green-400">{region.name}</h3>
                        <p className="text-gray-300 mb-6">{region.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-2">
                              <Users className="text-blue-400" size={20} />
                            </div>
                            <div className="text-2xl text-blue-400">{region.clients}</div>
                            <div className="text-sm text-gray-400">Clients</div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center mb-2">
                              <Building className="text-green-400" size={20} />
                            </div>
                            <div className="text-2xl text-green-400">{region.projects}</div>
                            <div className="text-sm text-gray-400">Projects</div>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className="text-lg mb-3 text-white">Countries</h4>
                          <div className="flex flex-wrap gap-2">
                            {region.countries.map((country, index) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-white/20 rounded-full text-sm"
                              >
                                {country}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center text-orange-400">
                          <MapPin size={16} className="mr-2" />
                          <span>{region.offices} Offices</span>
                        </div>
                      </div>
                    ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center"
                >
                  <Globe className="mx-auto mb-4 text-green-400" size={48} />
                  <h3 className="text-xl mb-4">Explore Our Global Presence</h3>
                  <p className="text-gray-300">
                    Click on any region marker to learn more about our operations and impact in that area.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Global Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-4 gap-8 text-center"
        >
          {[
            { number: "550+", label: "Global Clients", icon: Users },
            { number: "810+", label: "Projects Delivered", icon: Building },
            { number: "15", label: "Global Offices", icon: MapPin },
            { number: "50+", label: "Countries Served", icon: Globe }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
            >
              <stat.icon className="mx-auto mb-3 text-green-400" size={32} />
              <div className="text-3xl mb-2">{stat.number}</div>
              <div className="text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}