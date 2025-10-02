import { motion } from 'motion/react';

export default function PartnerSlider() {
  const partners = [
    { name: 'Microsoft', logo: 'https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=200&h=100&fit=crop' },
    { name: 'Google', logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=200&h=100&fit=crop' },
    { name: 'Amazon', logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&h=100&fit=crop' },
    { name: 'IBM', logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop' },
    { name: 'Oracle', logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=200&h=100&fit=crop' },
    { name: 'Salesforce', logo: 'https://images.unsplash.com/photo-1599305445739-5f4aec8d0172?w=200&h=100&fit=crop' },
    { name: 'Adobe', logo: 'https://images.unsplash.com/photo-1611095973763-414019e72400?w=200&h=100&fit=crop' },
    { name: 'SAP', logo: 'https://images.unsplash.com/photo-1516387938699-a93567ec168e?w=200&h=100&fit=crop' }
  ];

  // Duplicate the partners array for seamless loop
  const extendedPartners = [...partners, ...partners];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl mb-4 text-gray-800">Our Technology Partners</h2>
          <p className="text-gray-600">Collaborating with industry leaders to deliver exceptional solutions</p>
        </motion.div>

        <div className="relative">
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          {/* Slider */}
          <motion.div
            className="flex space-x-12"
            animate={{
              x: [0, -100 * partners.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {extendedPartners.map((partner, index) => (
              <motion.div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-32 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden group hover:shadow-lg transition-all duration-300">
                  <div className="text-gray-600 text-sm font-medium group-hover:text-green-600 transition-colors">
                    {partner.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}