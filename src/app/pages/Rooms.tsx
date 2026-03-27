import { motion } from "motion/react";
import { Link } from "react-router";
import { Users, Maximize, Wifi, Coffee, Wind, Tv } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ReviewCard } from "../components/ReviewCard";
import { useState } from "react";

const rooms = [
  {
    id: 1,
    name: "Стандартный номер",
    price: "5,000",
    image: "https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBvY2VhbiUyMHZpZXd8ZW58MXx8fHwxNzczOTY3MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 2,
    size: 25,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар"],
    description: "Уютный номер с видом на сад",
  },
  {
    id: 2,
    name: "Делюкс с видом на море",
    price: "8,500",
    image: "https://images.unsplash.com/photo-1707296825230-3f106b3ac450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNoJTIwdHJvcGljYWx8ZW58MXx8fHwxNzczOTg2MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 2,
    size: 35,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар", "Балкон", "Сейф"],
    description: "Роскошный номер с панорамным видом на океан",
  },
  {
    id: 3,
    name: "Семейный люкс",
    price: "12,000",
    image: "https://images.unsplash.com/photo-1629711129507-d09c820810b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJlc29ydCUyMHBvb2x8ZW58MXx8fHwxNzczOTg2MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 4,
    size: 50,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар", "Кухня", "Терраса"],
    description: "Просторный люкс для всей семьи",
  },
  {
    id: 4,
    name: "Президентский люкс",
    price: "25,000",
    image: "https://images.unsplash.com/photo-1596458162095-1daa37e973ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbGFnb29uJTIwdHJvcGljYWwlMjB3YXRlcnxlbnwxfHx8fDE3NzM5ODYwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 6,
    size: 120,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар", "Джакузи", "Личный пляж", "Консьерж"],
    description: "Эксклюзивный люкс с частным бассейном",
  },
];

export function Rooms() {
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBvY2VhbiUyMHZpZXd8ZW58MXx8fHwxNzczOTY3MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Rooms"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Наши <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Номера</span>
          </h1>
          <p className="text-xl text-gray-200">Выберите идеальный номер для вашего отдыха</p>
        </motion.div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onHoverStart={() => setHoveredRoom(room.id)}
                onHoverEnd={() => setHoveredRoom(null)}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <motion.div
                    animate={{ scale: hoveredRoom === room.id ? 1.1 : 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <ImageWithFallback
                      src={room.image}
                      alt={room.name}
                      className="w-full h-72 object-cover"
                    />
                  </motion.div>
                  <div className="absolute top-4 right-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 + 0.3 }}
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-lg"
                    >
                      {room.price} ₽/ночь
                    </motion.div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{room.name}</h3>
                  <p className="text-gray-600 mb-6">{room.description}</p>

                  <div className="flex gap-6 mb-6">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users className="w-5 h-5 text-cyan-600" />
                      <span>{room.guests} гостей</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Maximize className="w-5 h-5 text-cyan-600" />
                      <span>{room.size} м²</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-gray-800">Удобства:</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.amenities.map((amenity, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 rounded-full text-sm"
                        >
                          {amenity}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <Link to="/booking" state={{ room: room.name }}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                      Забронировать
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              В наших номерах имеются
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-12">
              {[
                { icon: Wifi, label: "WiFi" },
                { icon: Coffee, label: "Завтрак" },
                { icon: Wind, label: "Кондиционер" },
                { icon: Tv, label: "Телевизор" },
                { icon: Users, label: "Консьерж" },
                { icon: Maximize, label: "Просторно" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <span className="font-semibold">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}