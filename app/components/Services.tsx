"use client";

import { motion } from "framer-motion";

const Services = () => {
  
  const container = {
   hidden: { opacity: 0 },
   show: {
    opacity: 1,
    tranisition: { staggerChildren: 0.2 }
   }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 40 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-16 px-6 max-w-4xl mx-auto"
      id="services"
    >
      <h2 className="text-3xl font-bold text-center mb-10"> Services & Prices </h2>
      <motion.div variants={container} initial="hidden" whileInView="show" className="grid md:grid-cols-2 gap-6">
        {[
          {name: "Regular Haircut", price: "3,500 NGN"},
          {name: "Beard Trim", price: "1,000 NGN"},
          {name: "Haircut + Beard", price: "4,400 NGN"},
          {name: "Kids Cut", price: "2,000 NGN"},
        ].map(s => (
          <motion.div variants={item} key={s.name} className="bg-white p-6 rounded-xl shadow flex justify-between">
            <span className="font-semibold text-lg"> {s.name} </span>
            <span className="text-yellow-600 font-bold text-lg"> {s.price} </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}

export default Services;