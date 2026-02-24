import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import RegistrationForm from '../components/RegistrationForm'

export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-navy font-dm">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[500px] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.55)), url(https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80) center/cover no-repeat',
          }}
        />
        <div className="relative z-10 px-6 py-20 max-w-3xl">
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
            Get in Touch with Our<br />Investment Experts
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about our services or need personalized investment guidance? Our team at TradeCaptain is here to help.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="bg-gray-50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: About + Contact */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">
            <h2 className="font-outfit text-3xl font-extrabold text-navy mb-4">About TradeCaptain</h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              TradeCaptain is a premier investment advisory platform empowering India's traders and investors with expert insights, personalized strategies, and secure trading solutions. We are committed to helping you achieve maximum financial growth.
            </p>
            {[
              ['Address:', 'TradeCaptain Financial Services, Patna, Bihar, India'],
              ['Email:', 'MrktCaptain@gmail.com'],
              ['Phone:', '+91 98765 43210'],
              ['Hours:', 'Mon – Fri, 9:00 AM – 6:00 PM IST'],
            ].map(([label, val]) => (
              <div key={label} className="flex gap-4 mb-5">
                <strong className="font-extrabold text-navy min-w-[72px] shrink-0">{label}</strong>
                <span className="text-gray-500">{val}</span>
              </div>
            ))}
            {/* Map */}
            <iframe
              className="w-full h-64 rounded-xl mt-6 border-0"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114873.0!2d85.0875!3d25.5941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5844f0bb06f1%3A0x720a5a4c08477df3!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TradeCaptain Location"
            />
          </div>

          {/* RIGHT: Form */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm">
            <h2 className="font-outfit text-3xl font-extrabold text-navy mb-2">Registration Form</h2>
            <p className="text-gray-500 leading-relaxed mb-7">
              Take the first step towards smarter trading. Fill out the form below and our experts will guide you.
            </p>
            <RegistrationForm />
          </div>
        </div>
      </div>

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

      <Footer />
      <ScrollTop />
    </div>
  )
}
