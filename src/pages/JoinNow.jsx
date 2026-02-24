import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import RegistrationForm from '../components/RegistrationForm'

const plans = [
  {
    level: 'BEGINNER', levelColor: 'text-teal-500',
    name: 'Classic Account', nameColor: 'text-navy',
    desc: 'Essential research and portfolio management tools tailored for individual investors starting their journey.',
    capital: '₹50,000', capitalColor: 'text-teal-500',
    capitalBoxBg: 'bg-gray-50', labelColor: 'text-gray-400',
    features: ['Equity Trades', 'Daily Market Calls', 'Basic Research Reports', 'Email & Chat Support', 'Market Newsletter'],
    checkColor: 'text-teal-500', popular: false,
    btnClass: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
  },
  {
    level: 'MIDDLE', levelColor: 'text-white/70',
    name: 'Pro Account', nameColor: 'text-gold-light',
    desc: 'Advanced analytics and personalized strategies designed for serious traders seeking higher returns.',
    capital: '₹2,00,000', capitalColor: 'text-gold-light',
    capitalBoxBg: 'bg-white/10', labelColor: 'text-white/60',
    features: ['Equity & F&O Trades', 'Daily Premium Calls', 'Advanced Research Reports', 'Dedicated RM Services', 'Portfolio Review (Monthly)', 'Priority Support'],
    checkColor: 'text-gold-light', popular: true,
    btnClass: 'bg-gold-btn text-white hover:bg-[#b5750d]',
  },
  {
    level: 'EXPERT', levelColor: 'text-purple-500',
    name: 'VIP Account', nameColor: 'text-navy',
    desc: 'Exclusive access to premium research and expert consultations for high-net-worth investors.',
    capital: '₹5,00,000', capitalColor: 'text-purple-500',
    capitalBoxBg: 'bg-gray-50', labelColor: 'text-gray-400',
    features: ['All Market Segments', 'Real-time Trade Alerts', 'Full Portfolio Management', 'Dedicated Senior RM', 'Weekly Strategy Sessions', 'Custom Investment Plans'],
    checkColor: 'text-purple-500', popular: false,
    btnClass: 'border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white',
  },
]

export default function JoinNow() {
  return (
    <div className="min-h-screen bg-white text-navy font-dm">
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-br from-navy via-navy-mid to-navy py-24 px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-semibold px-5 py-2 rounded-full mb-8">
          🚀 Accelerate Your Wealth
        </div>
        <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
          Start Your <span className="text-gold-light">Investment Journey</span> Today
        </h1>
        <p className="text-white/80 text-lg max-w-lg mx-auto mb-9">
          Choose a plan that fits your goals, fill out the registration form, or reach out to us directly on WhatsApp for expert guidance.
        </p>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 bg-[#25d366] text-white px-9 py-4 rounded-full font-outfit font-bold text-lg hover:bg-[#1ebe5d] transition-all"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.115.549 4.1 1.513 5.828L.055 23.516a.5.5 0 0 0 .612.612l5.69-1.459A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.012-1.373l-.36-.213-3.727.956.973-3.634-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
          </svg>
          Chat on WhatsApp
        </a>
      </section>

      {/* PRICING PLANS */}
      <section className="bg-gray-50 py-20 px-6 md:px-12 text-center">
        <div className="flex items-center justify-center gap-3 text-gold text-xs font-bold tracking-[2px] uppercase mb-5">
          <span className="block w-8 h-0.5 bg-gold rounded" />
          PRICING PLANS
          <span className="block w-8 h-0.5 bg-gold rounded" />
        </div>
        <h2 className="font-outfit text-4xl md:text-5xl font-black text-navy mb-3">
          Choose the <span className="text-gold underline">Right Account</span>
        </h2>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-14">
          Whether you're just starting out or a seasoned trader, we have a plan perfectly suited to your investment goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <div key={i} className={`rounded-2xl p-8 relative ${p.popular ? 'bg-[#1e3a8a] text-white md:scale-[1.04] md:z-10 shadow-2xl shadow-blue-900/35' : 'bg-white border-[1.5px] border-gray-200'}`}>
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-300 text-navy text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap font-outfit">
                  ⭐ MOST POPULAR
                </div>
              )}
              <div className={`text-[11px] font-bold tracking-[2px] uppercase mb-2 ${p.levelColor}`}>{p.level}</div>
              <h3 className={`font-outfit font-extrabold mb-3 ${p.popular ? 'text-3xl text-gold-light' : 'text-2xl text-navy'}`}>{p.name}</h3>
              <p className={`text-sm leading-relaxed mb-6 ${p.popular ? 'text-white/80' : 'text-gray-500'}`}>{p.desc}</p>
              <div className={`rounded-xl p-4 mb-6 ${p.capitalBoxBg}`}>
                <div className={`text-[11px] font-semibold tracking-widest uppercase mb-1.5 ${p.labelColor}`}>MIN. CAPITAL</div>
                <div className={`font-outfit text-3xl font-black ${p.capitalColor}`}>{p.capital}</div>
              </div>
              <div className={`h-px mb-6 ${p.popular ? 'bg-white/20' : 'bg-gray-100'}`} />
              <ul className="flex flex-col gap-3 mb-8 text-left">
                {p.features.map((f, j) => (
                  <li key={j} className={`flex items-center gap-2.5 text-sm ${p.popular ? 'text-white/90' : 'text-navy'}`}>
                    <i className={`fas fa-check text-xs ${p.checkColor}`} /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full font-outfit font-bold text-sm transition-all ${p.btnClass}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* COMPLETE REGISTRATION */}
      <section className="bg-white py-20 px-6 md:px-12 text-center">
        <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy mb-3">Complete Your Registration</h2>
        <p className="text-gray-500 mb-12">Fill in your details and our experts will get in touch shortly.</p>

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 text-left">
          {/* Left Info */}
          <div>
            <h3 className="font-outfit text-2xl font-extrabold text-navy mb-3">About TradeCaptain</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              TradeCaptain is a premier investment advisory platform empowering India's traders and investors with expert insights, personalized strategies, and secure trading solutions. We are committed to helping you achieve maximum financial growth.
            </p>
            {[
              ['Address:', 'TradeCaptain Financial Services, Kolkata, West Bengal, India'],
              ['Email:', 'MrktCaptain@gmail.com'],
              ['Phone:', '+91 98765 43210'],
              ['Hours:', 'Mon – Fri, 9:00 AM – 6:00 PM IST'],
            ].map(([label, val]) => (
              <div key={label} className="mb-4">
                <span className="font-bold text-navy text-sm block mb-0.5">{label}</span>
                <span className="text-gray-500 text-sm">{val}</span>
              </div>
            ))}
            <iframe
              className="w-full h-52 rounded-xl mt-4 border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235527.38834148988!2d88.18473!3d22.5354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908f667%3A0x43e330e68f6c2cbc!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000"
              loading="lazy"
              title="TradeCaptain Location"
            />
          </div>

          {/* Right Form */}
          <div>
            <h3 className="font-outfit text-2xl font-extrabold text-navy mb-2">Registration Form</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Take the first step towards smarter trading. Fill out the form below and our experts will guide you.
            </p>
            <RegistrationForm />
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-12">
        <div className="bg-amber-50 border border-yellow-400/30 rounded-xl p-6 flex gap-3 items-start">
          <span className="text-red-500 text-lg shrink-0 mt-0.5">⚠️</span>
          <div>
            <h3 className="text-red-500 font-extrabold text-base mb-2 font-outfit">Risk Disclaimer</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Investment in the securities market is subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI and certification from NISM in no way guarantee the performance of the intermediary or provide any assurance of returns to investors. The content on this platform is for educational and informational purposes only and does not constitute financial advice. Past performance is not indicative of future results. Please consult with a professional financial advisor before making any investment decisions.
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Float */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-7 right-7 w-14 h-14 bg-[#25d366] rounded-full flex items-center justify-center text-white shadow-xl hover:bg-[#1ebe5d] transition-all z-[200]"
        aria-label="Chat on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.115.549 4.1 1.513 5.828L.055 23.516a.5.5 0 0 0 .612.612l5.69-1.459A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.012-1.373l-.36-.213-3.727.956.973-3.634-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
        </svg>
      </a>

      <Footer />
      <ScrollTop />
    </div>
  )
}
