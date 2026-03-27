import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  name: string;
  date: string;
  rating: number;
  comment: string;
  avatar?: string;
  index: number;
}

export function ReviewCard({ name, date, rating, comment, index }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 relative"
    >
      {/* Quote Icon */}
      <div className="absolute top-4 right-4 text-cyan-100">
        <Quote className="w-12 h-12" fill="currentColor" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
          >
            <Star
              className={`w-5 h-5 ${
                i < rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Comment */}
      <p className="text-gray-700 mb-6 leading-relaxed relative z-10">
        "{comment}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-gray-800">{name}</p>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
      </div>
    </motion.div>
  );
}
