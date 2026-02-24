import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="font-outfit text-navy text-xl font-black tracking-tight block mb-4">
              TradeCaptain
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              TradeCaptain is a premier investment advisory platform dedicated to empowering traders and investors with expert insights, tailored strategies, and secure trading solutions for long-term wealth creation.
            </p>
            <div className="flex gap-3">
              {[['fab fa-facebook-f', '#'], ['fab fa-x-twitter', '#'], ['fab fa-instagram', '#'], ['fab fa-linkedin-in', '#']].map(([icon, href], i) => (
                <a key={i} href={href} className="w-10 h-10 rounded-lg border-[1.5px] border-gray-200 flex items-center justify-center text-navy hover:bg-navy hover:text-white hover:border-navy transition-all text-sm">
                  <i className={icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-outfit text-navy font-bold text-base mb-5">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {[['Home', '/'], ['About Us', '/about'], ['Contact Us', '/contact'], ['Registration', '/join-now']].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-gray-500 text-sm hover:text-navy transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-outfit text-navy font-bold text-base mb-5">Our Services</h4>
            <ul className="flex flex-col gap-3">
              {[['Equity Advisory', '/services#equity'], ['Portfolio Management', '/services#portfolio'], ['Market Research', '/services#research'], ['Options Strategies', '/services#options']].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-gray-500 text-sm hover:text-navy transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-outfit text-navy font-bold text-base mb-5">Contact Info</h4>
            <div className="flex flex-col gap-2">
              {[
                ['Address:', 'TradeCaptain Financial Services, Patna, Bihar, India'],
                ['Email:', 'MrktCaptain@gmail.com'],
                ['Phone:', '+91 98765 43210'],
                ['Hours:', 'Mon – Fri, 9 AM – 6 PM'],
              ].map(([label, val]) => (
                <p key={label} className="text-gray-500 text-sm flex gap-2 items-start">
                  <strong className="text-navy font-semibold min-w-[55px] shrink-0">{label}</strong>
                  {val}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Disclaimer */}
        <div className="bg-amber-50 border border-gold/20 rounded-xl p-5 flex gap-3 items-start mb-6">
          <i className="fas fa-triangle-exclamation text-red-500 text-lg mt-0.5 shrink-0" />
          <div>
            <h5 className="text-red-500 font-bold text-sm font-outfit mb-1.5">Risk Disclaimer</h5>
            <p className="text-gray-500 text-xs leading-relaxed">
              Investment in the securities market is subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI and certification from NISM in no way guarantee the performance of the intermediary or provide any assurance of returns to investors. The content on this platform is for educational and informational purposes only and does not constitute financial advice. Past performance is not indicative of future results. Please consult with a professional financial advisor before making any investment decisions.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © 2026 TradeCaptain. All Rights Reserved. Made with <span className="text-red-500">❤</span> by Avika Adarsh.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 text-sm hover:text-navy transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 text-sm hover:text-navy transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
