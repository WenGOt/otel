import { motion } from "motion/react";
import { Waves, Utensils, Dumbbell, Wine, Palmtree, Heart } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const services = [
  {
    icon: Waves,
    title: "Спа-центр",
    description: "Расслабьтесь в нашем современном спа-центре с массажами, саунами и джакузи",
    image: "https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Mzk0MDA3NHww&ixlib=rb-4.1.0&q=80&w=1080",
    features: ["Массаж", "Сауна", "Джакузи", "Йога"],
    hours: "09:00 - 21:00",
  },
  {
    icon: Utensils,
    title: "Ресторан",
    description: "Изысканная кухня от шеф-повара, свежие морепродукты и панорамный вид",
    image: "https://images.unsplash.com/photo-1703565426315-4209c2e88eea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBmaW5lJTIwZGluaW5nfGVufDF8fHx8MTc3MzkxNjIwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    features: ["Завтраки", "Ужины", "Бар", "Терраса"],
    hours: "07:00 - 23:00",
  },
  {
    icon: Dumbbell,
    title: "Фитнес-центр",
    description: "Современный тренажерный зал с профессиональным оборудованием",
    image: "https://images.unsplash.com/photo-1629711129507-d09c820810b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJlc29ydCUyMHBvb2x8ZW58MXx8fHwxNzczOTg2MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    features: ["Тренажеры", "Бассейн", "Тренер", "Групповые занятия"],
    hours: "06:00 - 22:00",
  },
  {
    icon: Wine,
    title: "Бар у бассейна",
    description: "Освежающие коктейли и легкие закуски у кристально чистого бассейна",
    image: "https://images.unsplash.com/photo-1596458162095-1daa37e973ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbGFnb29uJTIwdHJvcGljYWwlMjB3YXRlcnxlbnwxfHx8fDE3NzM5ODYwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    features: ["Коктейли", "Снеки", "Шезлонги", "Музыка"],
    hours: "10:00 - 20:00",
  },
  {
    icon: Palmtree,
    title: "Частный пляж",
    description: "Эксклюзивный доступ к чистейшему пляжу с белым песком",
    image: "https://images.unsplash.com/photo-1707296825230-3f106b3ac450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNoJTIwdHJvcGljYWx8ZW58MXx8fHwxNzczOTg2MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    features: ["Шезлонги", "Зонтики", "Полотенца", "Водные виды спорта"],
    hours: "06:00 - 19:00",
  },
  {
    icon: Heart,
    title: "Консьерж-сервис",
    description: "Персональная помощь в организации экскурсий и развлечений",
    image: "https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBvY2VhbiUyMHZpZXd8ZW58MXx8fHwxNzczOTY3MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    features: ["Трансфер", "Экскурсии", "Бронирование", "24/7"],
    hours: "24/7",
  },
];

export function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1604161926875-bb58f9a0d81b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHNwYSUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Mzk0MDA3NHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Наши <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Услуги</span>
          </h1>
          <p className="text-xl text-gray-200">Все для вашего комфорта и удовольствия</p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-56 object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                      whileHover={{ rotate: 360 }}
                      className="absolute top-4 left-4 w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg"
                    >
                      <service.icon className="w-7 h-7 text-white" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    
                    {/* Features */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
                            className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 rounded-full text-sm"
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-500">
                        <span className="font-semibold text-gray-700">Часы работы:</span> {service.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Дополнительные услуги
            </h2>
            <p className="text-xl mb-8 text-cyan-100">
              Мы предлагаем широкий спектр дополнительных услуг для вашего комфорта
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {[
                "Трансфер из/в аэропорт",
                "Аренда автомобилей",
                "Организация экскурсий",
                "Услуги няни",
                "Прачечная и химчистка",
                "Конференц-залы",
                "Свадебные церемонии",
                "Дайвинг и снорклинг",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4"
                >
                  <div className="w-2 h-2 bg-cyan-300 rounded-full" />
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
