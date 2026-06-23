"use client";

import { IoIosCall } from "react-icons/io";
import { AiOutlineMessage } from "react-icons/ai";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 40 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-black text-white py-20 px-6 scroll-mt-60 text-center"
      style={{
        backgroundImage: "url('/hero-bg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      id="home"
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl font-bold mb:text-7xl"> Demilade's Cuts </h1>
        <p className="text-xl mb-8 text-gray-300"> Clean Cuts. Sharp Style. Abeokuta's #1 Barber Shop </p>
      </div>

      <div className="relative z-10 flex gap-4 justify-center flex-wrap">
        <motion.a
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          href="tel:+2349137177160"
          className="bg-yellow-500 text0black px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400"
          style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "5px"}}
        >
          <IoIosCall size={18} /> Call Now
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
          href="https://wa.me/2349137177160" target="_blank"
          className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-500"
          style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "5px"}}
        >
          <AiOutlineMessage size={18} /> Book on WhatsApp
        </motion.a>
      </div>
    </motion.section>
  );
}

export default Hero;