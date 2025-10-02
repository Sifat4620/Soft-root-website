import { motion } from 'motion/react';

export default function ClientLogos() {
  const clients = [
    { name: 'TechCorp', industry: 'Technology' },
    { name: 'GlobalBank', industry: 'Financial Services' },
    { name: 'HealthPlus', industry: 'Healthcare' },
    { name: 'RetailMax', industry: 'E-commerce' },
    { name: 'EduLearn', industry: 'Education' },
    { name: 'ManufacturePro', industry: 'Manufacturing' },
    { name: 'LogiFlow', industry: 'Logistics' },
    { name: 'StartupX', industry: 'Startup' },
    { name: 'EnterpriseY', industry: 'Enterprise' },
    { name: 'InnovateZ', industry: 'Innovation' }
  ];

  // Create multiple rows for the grid effect
  const row1 = clients.slice(0, 5);
  const row2 = clients.slice(5, 10);

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-6 text-gray-800">Trusted by Industry Leaders</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Over 500 companies worldwide trust us with their digital transformation journey
          </p>
        </motion.div>

        {/* First Row - Left to Right */}
        <div className="relative mb-8">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>
          
          <motion.div
            className="flex space-x-8"
            animate={{
              x: [0, -100 * row1.length * 2],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 15,
                ease: "linear",
              },
            }}
          >
            {[...row1, ...row1, ...row1].map((client, index) => (
              <motion.div
                key={`row1-${client.name}-${index}`}
                className="flex-shrink-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-48 h-24 bg-white rounded-xl shadow-sm flex flex-col items-center justify-center group hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="text-gray-800 text-lg mb-1 group-hover:text-green-600 transition-colors">
                    {client.name}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {client.industry}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Second Row - Right to Left */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>
          
          <motion.div
            className="flex space-x-8"
            animate={{
              x: [-100 * row2.length * 2, 0],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 18,
                ease: "linear",
              },
            }}
          >
            {[...row2, ...row2, ...row2].map((client, index) => (
              <motion.div
                key={`row2-${client.name}-${index}`}
                className="flex-shrink-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-48 h-24 bg-white rounded-xl shadow-sm flex flex-col items-center justify-center group hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className="text-gray-800 text-lg mb-1 group-hover:text-green-600 transition-colors">
                    {client.name}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {client.industry}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-4 gap-8 text-center"
        >
          {[
            { number: "500+", label: "Happy Clients" },
            { number: "50+", label: "Countries Served" },
            { number: "98%", label: "Client Retention" },
            { number: "24/7", label: "Global Support" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="text-3xl text-green-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}