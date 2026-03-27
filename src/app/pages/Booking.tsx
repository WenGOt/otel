import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Calendar, Users, CreditCard, Check, Loader2, ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

// Данные номеров
const roomsData = [
  {
    id: 1,
    name: "Стандартный номер",
    price: 5000,
    image: "https://images.unsplash.com/photo-1605538032432-a9f0c8d9baac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb20lMjBvY2VhbiUyMHZpZXd8ZW58MXx8fHwxNzczOTY3MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 2,
    size: 25,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар"],
    description: "Уютный номер с видом на сад",
    available: 3,
  },
  {
    id: 2,
    name: "Делюкс с видом на море",
    price: 8500,
    image: "https://images.unsplash.com/photo-1707296825230-3f106b3ac450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGJlYWNoJTIwdHJvcGljYWx8ZW58MXx8fHwxNzczOTg2MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 2,
    size: 35,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар", "Балкон", "Сейф"],
    description: "Роскошный номер с панорамным видом на океан",
    available: 5,
  },
  {
    id: 3,
    name: "Семейный люкс",
    price: 12000,
    image: "https://images.unsplash.com/photo-1629711129507-d09c820810b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJlc29ydCUyMHBvb2x8ZW58MXx8fHwxNzczOTg2MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 4,
    size: 50,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар", "Кухня", "Терраса"],
    description: "Просторный люкс для всей семьи",
    available: 2,
  },
  {
    id: 4,
    name: "Президентский люкс",
    price: 25000,
    image: "https://images.unsplash.com/photo-1596458162095-1daa37e973ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbGFnb29uJTIwdHJvcGljYWwlMjB3YXRlcnxlbnwxfHx8fDE3NzM5ODYwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    guests: 6,
    size: 120,
    amenities: ["WiFi", "Кондиционер", "ТВ", "Мини-бар", "Джакузи", "Личный пляж", "Консьерж"],
    description: "Эксклюзивный люкс с частным бассейном",
    available: 1,
  },
];

type BookingStep = "dates" | "rooms" | "details";

export function Booking() {
  const [currentStep, setCurrentStep] = useState<BookingStep>("dates");
  const [dates, setDates] = useState({
    checkIn: "",
    checkOut: "",
    guests: 2,
  });
  const [selectedRoom, setSelectedRoom] = useState<typeof roomsData[0] | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Вычисляем количество ночей
  const calculateNights = () => {
    if (!dates.checkIn || !dates.checkOut) return 0;
    const start = new Date(dates.checkIn);
    const end = new Date(dates.checkOut);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = calculateNights();
  const totalPrice = selectedRoom ? selectedRoom.price * nights : 0;

  // Фильтруем доступные номера по количеству гостей
  const availableRooms = roomsData.filter(room => room.guests >= dates.guests && room.available > 0);

  const handleDateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dates.checkIn && dates.checkOut && dates.checkIn < dates.checkOut) {
      setCurrentStep("rooms");
    }
  };

  const handleRoomSelect = (room: typeof roomsData[0]) => {
    setSelectedRoom(room);
    setCurrentStep("details");
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setCurrentStep("dates");
        setDates({ checkIn: "", checkOut: "", guests: 2 });
        setSelectedRoom(null);
        setFormData({ name: "", email: "", phone: "", specialRequests: "" });
      }, 3000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1596458162095-1daa37e973ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbGFnb29uJTIwdHJvcGljYWwlMjB3YXRlcnxlbnwxfHx8fDE3NzM5ODYwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Booking"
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
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Бронирование</span>
          </h1>
          <p className="text-xl text-gray-200">Забронируйте номер в райском уголке</p>
        </motion.div>
      </section>

      {/* Progress Bar */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between">
              {[
                { step: "dates", label: "Даты", number: 1 },
                { step: "rooms", label: "Номер", number: 2 },
                { step: "details", label: "Данные", number: 3 },
              ].map((item, index) => (
                <div key={item.step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <motion.div
                      animate={{
                        scale: currentStep === item.step ? 1.1 : 1,
                        backgroundColor:
                          currentStep === item.step
                            ? "rgb(6 182 212)"
                            : index < ["dates", "rooms", "details"].indexOf(currentStep)
                            ? "rgb(34 197 94)"
                            : "rgb(229 231 235)",
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-300`}
                    >
                      {index < ["dates", "rooms", "details"].indexOf(currentStep) ? (
                        <Check className="w-6 h-6" />
                      ) : (
                        item.number
                      )}
                    </motion.div>
                    <span className="mt-2 text-sm font-medium text-gray-700">{item.label}</span>
                  </div>
                  {index < 2 && (
                    <div className="flex-1 h-1 bg-gray-200 mx-2">
                      <motion.div
                        className="h-full bg-cyan-500"
                        initial={{ width: "0%" }}
                        animate={{
                          width: index < ["dates", "rooms", "details"].indexOf(currentStep) ? "100%" : "0%",
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            {/* Step 1: Date Selection */}
            {currentStep === "dates" && (
              <motion.div
                key="dates"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto"
              >
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-8 text-white">
                    <h2 className="text-3xl font-bold mb-2">Выберите даты</h2>
                    <p className="text-cyan-100">Укажите даты вашего пребывания</p>
                  </div>

                  <form onSubmit={handleDateSubmit} className="p-8">
                    <div className="space-y-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <label className="block text-gray-700 font-semibold mb-2">
                          <Calendar className="inline w-5 h-5 mr-2" />
                          Дата заезда *
                        </label>
                        <input
                          type="date"
                          value={dates.checkIn}
                          onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
                          min={new Date().toISOString().split("T")[0]}
                          required
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200 text-lg"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <label className="block text-gray-700 font-semibold mb-2">
                          <Calendar className="inline w-5 h-5 mr-2" />
                          Дата выезда *
                        </label>
                        <input
                          type="date"
                          value={dates.checkOut}
                          onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
                          min={dates.checkIn || new Date().toISOString().split("T")[0]}
                          required
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200 text-lg"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <label className="block text-gray-700 font-semibold mb-2">
                          <Users className="inline w-5 h-5 mr-2" />
                          Количество гостей *
                        </label>
                        <select
                          value={dates.guests}
                          onChange={(e) => setDates({ ...dates, guests: parseInt(e.target.value) })}
                          className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200 text-lg"
                        >
                          <option value={1}>1 гость</option>
                          <option value={2}>2 гостя</option>
                          <option value={3}>3 гостя</option>
                          <option value={4}>4 гостя</option>
                          <option value={5}>5 гостей</option>
                          <option value={6}>6+ гостей</option>
                        </select>
                      </motion.div>

                      {nights > 0 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 text-center"
                        >
                          <p className="text-gray-700">
                            <span className="text-2xl font-bold text-cyan-600">{nights}</span>
                            <span className="ml-2">
                              {nights === 1 ? "ночь" : nights < 5 ? "ночи" : "ночей"}
                            </span>
                          </p>
                        </motion.div>
                      )}

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        Показать доступные номера
                        <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* Step 2: Room Selection */}
            {currentStep === "rooms" && (
              <motion.div
                key="rooms"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="max-w-6xl mx-auto"
              >
                <div className="mb-8">
                  <motion.button
                    onClick={() => setCurrentStep("dates")}
                    whileHover={{ x: -5 }}
                    className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-semibold"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Изменить даты
                  </motion.button>
                </div>

                <div className="bg-white rounded-2xl p-6 mb-8 shadow-lg">
                  <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div>
                      <p className="text-gray-600">Заезд: <span className="font-semibold text-gray-800">{new Date(dates.checkIn).toLocaleDateString("ru-RU")}</span></p>
                      <p className="text-gray-600">Выезд: <span className="font-semibold text-gray-800">{new Date(dates.checkOut).toLocaleDateString("ru-RU")}</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600">{dates.guests} {dates.guests === 1 ? "гость" : "гостя"}</p>
                      <p className="text-cyan-600 font-bold text-xl">{nights} {nights === 1 ? "ночь" : nights < 5 ? "ночи" : "ночей"}</p>
                    </div>
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-6 text-center">
                  Доступные номера
                  <span className="text-gray-400 text-xl ml-2">({availableRooms.length})</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {availableRooms.map((room, index) => (
                    <motion.div
                      key={room.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -8 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                      onClick={() => handleRoomSelect(room)}
                    >
                      <div className="relative h-56">
                        <ImageWithFallback
                          src={room.image}
                          alt={room.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                          {room.price.toLocaleString()} ₽/ночь
                        </div>
                        {room.available <= 2 && (
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                            Осталось {room.available}!
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">{room.name}</h3>
                        <p className="text-gray-600 mb-4">{room.description}</p>

                        <div className="flex gap-4 mb-4 text-sm text-gray-700">
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4 text-cyan-600" />
                            <span>{room.guests} гостей</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Maximize className="w-4 h-4 text-cyan-600" />
                            <span>{room.size} м²</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.amenities.slice(0, 3).map((amenity, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 rounded-full text-xs"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>

                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-gray-600">За {nights} {nights === 1 ? "ночь" : nights < 5 ? "ночи" : "ночей"}:</span>
                            <span className="text-2xl font-bold text-cyan-600">
                              {(room.price * nights).toLocaleString()} ₽
                            </span>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                          >
                            Выбрать номер
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Personal Details */}
            {currentStep === "details" && selectedRoom && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
              >
                <div className="mb-8">
                  <motion.button
                    onClick={() => setCurrentStep("rooms")}
                    whileHover={{ x: -5 }}
                    className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-semibold"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Выбрать другой номер
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Booking Summary */}
                  <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
                      <h3 className="text-xl font-bold mb-4">Ваше бронирование</h3>
                      
                      <div className="aspect-video rounded-xl overflow-hidden mb-4">
                        <ImageWithFallback
                          src={selectedRoom.image}
                          alt={selectedRoom.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <h4 className="font-bold text-lg mb-2">{selectedRoom.name}</h4>
                      
                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Заезд:</span>
                          <span className="font-semibold">{new Date(dates.checkIn).toLocaleDateString("ru-RU")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Выезд:</span>
                          <span className="font-semibold">{new Date(dates.checkOut).toLocaleDateString("ru-RU")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Гостей:</span>
                          <span className="font-semibold">{dates.guests}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Ночей:</span>
                          <span className="font-semibold">{nights}</span>
                        </div>
                      </div>

                      <div className="border-t pt-4 mb-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">{selectedRoom.price.toLocaleString()} ₽ × {nights}</span>
                          <span>{totalPrice.toLocaleString()} ₽</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-cyan-600">
                          <span>Итого:</span>
                          <span>{totalPrice.toLocaleString()} ₽</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Personal Details Form */}
                  <div className="lg:col-span-2">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-8 text-white">
                        <h2 className="text-3xl font-bold mb-2">Ваши данные</h2>
                        <p className="text-cyan-100">Заполните форму для завершения бронирования</p>
                      </div>

                      <form onSubmit={handleFinalSubmit} className="p-8">
                        <div className="space-y-6">
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                          >
                            <label className="block text-gray-700 font-semibold mb-2">
                              Имя и Фамилия *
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

                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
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
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            <label className="block text-gray-700 font-semibold mb-2">
                              Телефон *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200"
                              placeholder="+7 (900) 123-45-67"
                            />
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                          >
                            <label className="block text-gray-700 font-semibold mb-2">
                              Особые пожелания
                            </label>
                            <textarea
                              name="specialRequests"
                              value={formData.specialRequests}
                              onChange={handleChange}
                              rows={4}
                              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-cyan-500 focus:outline-none transition-colors duration-200 resize-none"
                              placeholder="Напишите ваши пожелания здесь..."
                            />
                          </motion.div>

                          <motion.button
                            type="submit"
                            disabled={isSubmitting || isSuccess}
                            whileHover={{ scale: isSubmitting || isSuccess ? 1 : 1.02 }}
                            whileTap={{ scale: isSubmitting || isSuccess ? 1 : 0.98 }}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 ${
                              isSuccess
                                ? "bg-green-500 text-white"
                                : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-xl"
                            }`}
                          >
                            {isSubmitting ? (
                              <span className="flex items-center justify-center gap-2">
                                <Loader2 className="w-6 h-6 animate-spin" />
                                Обработка...
                              </span>
                            ) : isSuccess ? (
                              <span className="flex items-center justify-center gap-2">
                                <Check className="w-6 h-6" />
                                Бронирование подтверждено!
                              </span>
                            ) : (
                              <span className="flex items-center justify-center gap-2">
                                <CreditCard className="w-6 h-6" />
                                Подтвердить бронирование
                              </span>
                            )}
                          </motion.button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-12 bg-white border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Check,
                title: "Гарантия",
                text: "Лучшая цена",
              },
              {
                icon: Calendar,
                title: "Гибкость",
                text: "Бесплатная отмена",
              },
              {
                icon: CreditCard,
                title: "Безопасность",
                text: "Защищенная оплата",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 text-center"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4"
                >
                  <item.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
