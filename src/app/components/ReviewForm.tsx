import { motion } from "motion/react";
import { useState } from "react";
import { Star, Send, Check, Loader2 } from "lucide-react";

interface ReviewFormProps {
  onSubmit?: (review: { name: string; rating: number; comment: string }) => void;
}

export function ReviewForm({ onSubmit }: ReviewFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  });
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      if (onSubmit) {
        onSubmit({
          name: formData.name,
          rating,
          comment: formData.comment,
        });
      }

      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: "", email: "", comment: "" });
        setRating(0);
      }, 2000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden"
    >
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-8 text-white">
        <h3 className="text-3xl font-bold mb-2">Оставьте отзыв</h3>
        <p className="text-cyan-100">Поделитесь впечатлениями о вашем отдыхе</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        {/* Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <label className="block text-gray-700 font-semibold mb-3">
            Ваша оценка *
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="focus:outline-none"
              >
                <Star
                  className={`w-10 h-10 transition-all duration-200 ${
                    star <= (hoveredRating || rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              </motion.button>
            ))}
          </div>
          {rating > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-gray-600 mt-2"
            >
              {rating === 5 && "Превосходно! ⭐"}
              {rating === 4 && "Отлично! 👍"}
              {rating === 3 && "Хорошо 👌"}
              {rating === 2 && "Удовлетворительно"}
              {rating === 1 && "Плохо"}
            </motion.p>
          )}
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <label className="block text-gray-700 font-semibold mb-2">
            Ваше имя *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200"
            placeholder="Иван Иванов"
          />
        </motion.div>

        {/* Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <label className="block text-gray-700 font-semibold mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200"
            placeholder="ivan@example.com"
          />
          <p className="text-xs text-gray-500 mt-1">Email не будет опубликован</p>
        </motion.div>

        {/* Comment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <label className="block text-gray-700 font-semibold mb-2">
            Ваш отзыв *
          </label>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200 resize-none"
            placeholder="Расскажите о вашем опыте..."
          />
        </motion.div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting || isSuccess || rating === 0}
          whileHover={{ scale: isSubmitting || isSuccess ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting || isSuccess ? 1 : 0.98 }}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 ${
            isSuccess
              ? "bg-green-500 text-white"
              : rating === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-xl"
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              Отправка...
            </span>
          ) : isSuccess ? (
            <span className="flex items-center justify-center gap-2">
              <Check className="w-6 h-6" />
              Отзыв отправлен!
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Send className="w-6 h-6" />
              Отправить отзыв
            </span>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}
