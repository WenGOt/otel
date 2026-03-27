import { motion } from "motion/react";
import { MapPin, Phone, Mail, Check } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const copyToClipboard = (text: string, itemName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(itemName);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Контакты */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Контакты
            </h3>
            <div className="space-y-3">
              {/* Адрес */}
              <div
                className="relative flex items-start gap-3 group cursor-pointer"
                onClick={() =>
                  copyToClipboard(
                    "ул. Морская, 123, Тропический остров, 12345",
                    "address"
                  )
                }
              >
                <MapPin className="w-5 h-5 text-cyan-400 mt-1 group-hover:scale-110 transition-transform duration-200" />
                <div className="flex-1">
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-200">
                    ул. Морская, 123<br />
                    Тропический остров, 12345
                  </p>
                  <span className="absolute left-8 -top-8 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                    {copiedItem === "address" ? (
                      <span className="flex items-center gap-1">
                        <Check className="w-3 h-3" /> Скопировано!
                      </span>
                    ) : (
                      "Нажмите, чтобы скопировать адрес"
                    )}
                  </span>
                </div>
              </div>

              {/* Телефон */}
              <div
                className="relative flex items-center gap-3 group cursor-pointer"
                onClick={() => copyToClipboard("+7 (800) 555-35-35", "phone")}
              >
                <Phone className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-200" />
                <div className="flex-1">
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-200">
                    +7 (800) 555-35-35
                  </p>
                  <span className="absolute left-8 -top-8 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                    {copiedItem === "phone" ? (
                      <span className="flex items-center gap-1">
                        <Check className="w-3 h-3" /> Скопировано!
                      </span>
                    ) : (
                      "Нажмите, чтобы скопировать телефон"
                    )}
                  </span>
                </div>
              </div>

              {/* Email */}
              <div
                className="relative flex items-center gap-3 group cursor-pointer"
                onClick={() => copyToClipboard("info@bluelagoon.hotel", "email")}
              >
                <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-200" />
                <div className="flex-1">
                  <p className="text-gray-300 group-hover:text-white transition-colors duration-200">
                    info@bluelagoon.hotel
                  </p>
                  <span className="absolute left-8 -top-8 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                    {copiedItem === "email" ? (
                      <span className="flex items-center gap-1">
                        <Check className="w-3 h-3" /> Скопировано!
                      </span>
                    ) : (
                      "Нажмите, чтобы скопировать почту"
                    )}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Часы работы */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Режим работы
            </h3>
            <div className="space-y-2 text-gray-300">
              <p>Регистрация: 24/7</p>
              <p>Ресторан: 07:00 - 23:00</p>
              <p>Спа-центр: 09:00 - 21:00</p>
              <p>Бассейн: 06:00 - 22:00</p>
            </div>
          </motion.div>

          {/* Социальные сети */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Мы в соцсетях
            </h3>
            <div className="flex gap-4">
              {/* VK */}
              <motion.a
                href="https://vk.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label="ВКонтакте"
              >
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.574-1.496c.586-.19 1.341 1.26 2.138 1.816.605.422 1.064.329 1.064.329l2.137-.03s1.117-.071.587-.968c-.044-.073-.31-.665-1.597-1.88-1.349-1.273-1.168-1.067.456-3.267 1.002-1.338 1.397-2.155 1.273-2.503-.118-.332-.848-.244-.848-.244l-2.406.015s-.178-.025-.31.056c-.13.08-.213.265-.213.265s-.382 1.038-.89 1.92c-1.068 1.859-1.496 1.957-1.67 1.841-.405-.268-.304-1.075-.304-1.648 0-1.792.266-2.536-.518-2.73-.261-.064-.453-.107-1.12-.114-.857-.009-1.583.003-1.994.208-.273.137-.484.441-.356.458.16.022.52.099.711.365.247.344.238 1.118.238 1.118s.142 2.109-.331 2.371c-.324.18-.768-.187-1.722-1.862-.488-.865-.857-1.82-.857-1.82s-.071-.177-.198-.272c-.155-.114-.371-.151-.371-.151l-2.286.015s-.343.01-.469.162c-.112.135-.009.413-.009.413s1.797 4.287 3.831 6.447c1.867 1.98 3.985 1.85 3.985 1.85h.959z"/>
                </svg>
              </motion.a>
              
              {/* OK (Odnoklassniki) */}
              <motion.a
                href="https://ok.ru"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 bg-orange-500 hover:bg-orange-400 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label="Одноклассники"
              >
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0zm0 3.5c2.07 0 3.75 1.679 3.75 3.75S14.07 11 12 11s-3.75-1.679-3.75-3.75S9.93 3.5 12 3.5zm0 14.5c-2.547 0-4.75-.967-6.086-2.426l1.414-1.414c.918.918 2.43 1.59 4.672 1.59 2.242 0 3.754-.672 4.672-1.59l1.414 1.414C16.75 17.033 14.547 18 12 18zm0-9c-1.242 0-2.25-1.008-2.25-2.25S10.758 4.5 12 4.5s2.25 1.008 2.25 2.25S13.242 9 12 9z"/>
                </svg>
              </motion.a>
              
              {/* Telegram */}
              <motion.a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-300 hover:to-blue-500 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label="Telegram"
              >
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.015-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.752-.244-1.349-.374-1.297-.789.027-.216.324-.437.892-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.122.098.155.23.171.324.016.094.036.308.02.474z"/>
                </svg>
              </motion.a>
            </div>
            <p className="mt-6 text-gray-400 text-sm">
              Подпишитесь на наши новости и получайте эксклюзивные предложения!
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2026 Отель "Голубая Лагуна". Все права защищены.</p>
        </motion.div>
      </div>
    </footer>
  );
}