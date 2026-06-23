"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const Gallery = () => {
  const galleryImages = [
    "/work-one.jpeg",
    "/work-two.jpeg",
    "/work-three.jpeg",
    "/work-four.jpeg",
    "/work-five.jpeg",
    "/work-six.jpeg",
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 40 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="py-16 px-6 bg-white"
      id="works"
    >
      <h2 className="text-3xl font-bold text-center mb-10"> Our Work </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {galleryImages.map((src, i) => (
          <div key={i} className="relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src={src}
              alt={`Barber cut ${i + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className=" object-cover hover:scale-110 transition-transform duration-500 rounded-lg object-cover w-full h-64"
          />
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Gallery;