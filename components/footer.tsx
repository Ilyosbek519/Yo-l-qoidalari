import { FaTelegram, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Upper section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Logo + description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/c3611853-1690-4169-920e-ed20a8b52556-Photoroom.png"
                alt="Mashrapov Logo"
                width={50}
                className="rounded-full"
              />
              <h3 className="text-2xl font-bold">Mashrapov</h3>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Xavfsiz va mas'uliyatli yo'l harakati uchun to'liq o'quv manbai.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Tezkor havolalar</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="/" className="hover:text-secondary transition-colors duration-200">
                  Belgilar
                </a>
              </li>
              <li>
                <a href="/rules" className="hover:text-secondary transition-colors duration-200">
                  Qoidalar
                </a>
              </li>
              <li>
                <a href="/test" className="hover:text-secondary transition-colors duration-200">
                  Test
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Ijtimoiy tarmoqlar</h4>
            <div className="flex gap-4">
              <a href="https://t.me/ilyosbek_mashrabjonov" target="_blank" rel="noopener noreferrer">
                <FaTelegram className="text-xl cursor-pointer hover:text-secondary transition-colors duration-200" />
              </a>
              <a href="https://www.instagram.com/mashrabjonovv.4?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="text-xl cursor-pointer hover:text-secondary transition-colors duration-200" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/70 space-y-2">
  <p>© 2026 Yo'l Qoidalari - Barcha huquqlar himoyalangan.</p>
  <p>
    Agar saytimizda qandaydir kamchiliklar bo‘lsa, oldindan uzr so‘raymiz.
    Iltimos, tepada keltirilgan ommaviy aloqa vositalarimiz orqali bizga xabar bering.
    Tez orada muammo bartaraf etiladi.
  </p>
</div>
      </div>
    </footer>
  );
}
