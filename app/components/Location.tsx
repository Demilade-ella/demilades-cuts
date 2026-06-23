"use client";

import { GrLocation } from "react-icons/gr";
import { LuClock } from "react-icons/lu";
import { motion } from "framer-motion";

const Location = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 40 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-16 px-6 max-w-4xl mx-auto text-center"
      id="visit"
    >
      <h2 className="text-3xl font-bold mb-8"> Visit Us </h2>
      <div className="bg-white p-8 rounded-xl shadow mb-6 flex flex-col gap-10" style={{ minHeight: "70px", height: "auto" }}>
        <p className="text-xl mb-2 font-semibold" style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: "24px"}}> <GrLocation size={22} /> 15 Challenge Road, Abeokuta, Ogun State </p>
        <p className="text-lg text-gray-600 mb-4" style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: "24px"}}> <LuClock size={18} /> Mon - Sat: 9:00 AM - 8:00 PM </p>
        <p className="text-lg text-gray-600" style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: "24px"}}> <LuClock size={18} /> Sunday: 12:00 PM - 6:00 PM </p>
      </div>
      <iframe
        src="https://www.google.com/maps/embed?pd=!1m18!1m12!1m3!1d3956.0!2d3.9!3d7.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjQnMDAuMCJOIDPCsDUOJzAwLjAiRQ!5e0!3m2!1sen!2sng!4v123456"
        width="100%"
        height="300"
        style={{border:0}}
        loading="lazy"
        className="rounded-xl"
      />
    </motion.section>
  );
}

export default Location;