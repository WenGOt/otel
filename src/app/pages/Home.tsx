import { motion } from "motion/react";
import { Link } from "react-router";
import { Sparkles, Waves, Utensils, Wifi, Car, Shield } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ReviewCard } from "../components/ReviewCard";
import { ReviewForm } from "../components/ReviewForm";
import { useState } from "react";

export function Home() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Анна Петрова",
      date: "15 марта 2026",
      rating: 5,
      comment: "Потрясающий отель! Провели незабываемую неделю. Персонал очень внимательный, номера чистые и комфортные. Обязательно вернёмся снова!",
    },
    {
      id: 2,
      name: "Дмитрий Соколов",
      date: "10 марта 2026",
      rating: 5,
      comment: "Лучший отдых в моей жизни! Пляж прекрасный, еда в ресторане восхитительная. Спа-центр на высшем уровне. Рекомендую всем!",
    },
    {
      id: 3,
      name: "Елена Волкова",
      date: "5 марта 2026",
      rating: 4,
      comment: "Очень хороший отель для семейного отдыха. Детям особенно понравился бассейн. Единственный минус - wi-fi иногда подвисал, но это мелочи.",
    },
    {
      id: 4,
      name: "Сергей Иванов",
      date: "1 марта 2026",
      rating: 5,
      comment: "Идеальное место для романтического отпуска. Вид из номера на океан просто завораживающий. Закаты незабываемые!",
    },
    {
      id: 5,
      name: "Мария Ковалёва",
      date: "28 февраля 2026",
      rating: 5,
      comment: "Превзошло все ожидания! Отель действительно заслуживает названия 'Голубая Лагуна'. Всё продумано до мелочей. Спасибо за гостеприимство!",
    },
    {
      id: 6,
      name: "Александр Морозов",
      date: "25 февраля 2026",
      rating: 4,
      comment: "Отличное соотношение цены и качества. Персонал дружелюбный, территория ухоженная. Приедем ещё!",
    },
  ]);

  const handleNewReview = (review: { name: string; rating: number; comment: string }) => {
    const newReview = {
      id: reviews.length + 1,
      name: review.name,
      date: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }),
      rating: review.rating,
      comment: review.comment,
    };
    setReviews([newReview, ...reviews]);
  };

  const features = [
    { icon: Waves, title: "Частный пляж", description: "Прямой доступ к чистейшему пляжу" },
    { icon: Utensils, title: "Ресторан", description: "Изысканная кухня от шеф-повара" },
    { icon: Wifi, title: "WiFi", description: "Бесплатный высокоскоростной интернет" },
    { icon: Car, title: "Парковка", description: "Бесплатная охраняемая парковка" },
    { icon: Sparkles, title: "СПА", description: "Современный спа-центр" },
    { icon: Shield, title: "Безопасность", description: "Охрана 24/7" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1596458162095-1daa37e973ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbGFnb29uJTIwdHJvcGljYWwlMjB3YXRlcnxlbnwxfHx8fDE3NzM5ODYwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Blue Lagoon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Добро пожаловать в
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Голубую Лагуну
              </span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-8 text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Роскошный отдых в райском уголке планеты
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Link to="/booking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  Забронировать
                </motion.button>
              </Link>
              <Link to="/rooms">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold border-2 border-white/50 hover:bg-white/30 transition-colors duration-300"
                >
                  Наши номера
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Почему выбирают
              <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent"> нас</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Мы создали идеальное место для вашего отдыха
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg"
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Наш
              <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent"> отель</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                src: "https://images.unsplash.com/photo-1707296825230-3f106b3ac450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNoJTIwdHJvcGljYWx8ZW58MXx8fHwxNzczOTg2MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Пляж",
              },
              {
                src: "https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBvY2VhbiUyMHZpZXd8ZW58MXx8fHwxNzczOTY3MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Номера",
              },
              {
                src: "https://images.unsplash.com/photo-1629711129507-d09c820810b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJlc29ydCUyMHBvb2x8ZW58MXx8fHwxNzczOTg2MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Бассейн",
              },
              {
                src: "https://images.unsplash.com/photo-1703565426315-4209c2e88eea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBmaW5lJTIwZGluaW5nfGVufDF8fHx8MTc3MzkxNjIwOXww&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Ресторан",
              },
              {
                src: "https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Mzk0MDA3NHww&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Спа-центр",
              },
              {
                src: "https://images.unsplash.com/photo-1596458162095-1daa37e973ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbGFnb29uJTIwdHJvcGljYWwlMjB3YXRlcnxlbnwxfHx8fDE3NzM5ODYwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Виды",
              },
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <h3 className="text-white text-2xl font-semibold">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Отзывы наших
              <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent"> гостей</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard 
                key={review.id}
                name={review.name}
                date={review.date}
                rating={review.rating}
                comment={review.comment}
                index={index}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto mt-16"
          >
            <ReviewForm onSubmit={handleNewReview} />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Готовы к незабываемому отдыху?
            </h2>
            <p className="text-xl mb-8 text-cyan-100">
              Забронируйте номер сейчас и получите скидку 15%
            </p>
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-cyan-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow duration-300"
              >
                Забронировать сейчас
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}