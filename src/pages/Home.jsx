import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import RegistrationForm from '../components/RegistrationForm'
import tradeimage from '../data/tradeimage.jpg'

const insightCards = [
  { icon: 'fa-chart-line', title: 'Expert Research', desc: 'Get access to in-depth market analysis, stock reports, and sector-wise research crafted by seasoned financial experts.', color: 'gold' },
  { icon: 'fa-chart-bar', title: 'Robust Portfolio Management', desc: 'Build & rebalance a high-performing portfolio tailored to your risk appetite and long-term financial goals.', color: 'navy' },
  { icon: 'fa-crosshairs', title: 'Deep Market Knowledge', desc: 'Leverage years of trading expertise and live market intelligence to stay ahead of trends and seize the right opportunities.', color: 'gold' },
  { icon: 'fa-shield-alt', title: 'Risk Management', desc: 'Protect your capital with disciplined stop-loss strategies, hedging techniques, and diversified exposure across market segments.', color: 'navy' },
]

const services = [
  { tag: 'EQUITY', icon: 'fa-chart-line', title: 'Equity Advisory Services', desc: 'Expert guidance on equity investments to help you build a high-performing, long-term wealth portfolio.', tagColor: 'gold' },
  { tag: 'PORTFOLIO', icon: 'fa-chart-bar', title: 'Portfolio Management Services', desc: 'Comprehensive portfolio construction, monitoring, and rebalancing aligned with your financial goals.', tagColor: 'navy' },
  { tag: 'RESEARCH', icon: 'fa-search-dollar', title: 'Market Research', desc: 'In-depth market research and sector analysis to keep you informed and ahead of every market move.', tagColor: 'gold' },
  { tag: 'OPTIONS', icon: 'fa-project-diagram', title: 'Options Strategies', desc: 'Advanced F&O strategies crafted by derivatives experts to maximise gains and limit downside risk.', tagColor: 'navy' },
]

const features = [
  { badge: 'ANALYTICS', icon: 'fa-chart-line', title: 'Advanced Market Insights', desc: 'Leverage expert analysis and AI-powered signals to make well-informed, profitable trades across all market segments.', color: 'gold' },
  { badge: 'LIVE', icon: 'fa-clock', title: 'Real-time Data', desc: 'Stay ahead with live market feeds, instant price alerts, and second-by-second tracking of your portfolio performance.', color: 'navy' },
  { badge: 'PROTECTION', icon: 'fa-shield-alt', title: 'Risk Analysis', desc: 'Advanced risk assessment tools to identify, measure, and mitigate exposure — keeping your capital protected at all times.', color: 'gold' },
  { badge: 'ADVISORY', icon: 'fa-user-tie', title: 'Expert Recommendations', desc: 'Receive curated buy/sell recommendations from SEBI-registered analysts with proven track records across diverse market conditions.', color: 'navy' },
  { badge: 'TRACKING', icon: 'fa-lock', title: 'Portfolio Tracking', desc: 'Monitor your entire investment portfolio in one unified dashboard — P&L, allocation, returns, and holdings at a glance.', color: 'gold' },
  { badge: 'SUPPORT', icon: 'fa-headset', title: 'RM Support', desc: 'Get dedicated Relationship Manager support for personalised consultation, portfolio reviews, and priority trade execution assistance.', color: 'navy' },
]

const benefits = [
  { icon: 'fa-check-circle', title: 'High Accuracy Research', desc: 'Data-driven insights to maximize your trading potential.', color: 'gold' },
  { icon: 'fa-users', title: 'Trusted Advisors', desc: 'Expert guidance from SEBI-registered professionals.', color: 'gold' },
  { icon: 'fa-eye', title: 'Transparent Process', desc: 'No hidden charges, clear strategies, and honest advice.', color: 'gold' },
  { icon: 'fa-lock', title: 'Secure Platform', desc: 'Industry-leading security for your peace of mind.', color: 'navy' },
]

const accounts = [
  {
    level: 'BEGINNER', levelColor: 'text-teal-500', dot: 'bg-green-500 border-green-700',
    name: 'Classic Account', nameColor: 'text-navy',
    desc: 'Essential research and portfolio management tools tailored for individual investors starting their journey.',
    capital: '₹50,000', capitalColor: 'text-teal-500', popular: false,
    features: ['Equity Trades', 'Daily Market Calls', 'Basic Research Reports'],
    btn: 'btn-outline-navy', checkColor: 'text-teal-500',
  },
  {
    level: 'MIDDLE', levelColor: 'text-white/70', dot: 'bg-white border-white/50',
    name: 'Pro Account', nameColor: 'text-gold-light',
    desc: 'Advanced analytics and personalized strategies designed for serious traders seeking higher returns.',
    capital: '₹2,00,000', capitalColor: 'text-gold-light', popular: true,
    features: ['Equity & F&O Trades', 'Daily Premium Calls', 'Advanced Research Reports', 'Portfolio Tracking'],
    btn: 'btn-gold', checkColor: 'text-gold-light',
  },
  {
    level: 'EXPERT', levelColor: 'text-purple-500', dot: 'bg-red-500 border-red-600',
    name: 'VIP Account', nameColor: 'text-navy',
    desc: 'Exclusive access to premium research and expert consultations for high-net-worth investors.',
    capital: '₹5,00,000', capitalColor: 'text-purple-500', popular: false,
    features: ['All Market Segments', 'Real-time Trade Alerts', 'Full Portfolio Management', 'Dedicated RM'],
    btn: 'btn-outline-purple', checkColor: 'text-purple-500',
  },
]

const testimonials = [
  { returns: '+42%', stars: 5, text: '"TradeCaptain ne meri trading bilkul badal di! Unki expert tips se maine sirf teen mahino mein bahut achha return banaya. Highly accurate calls aur dedicated RM — bilkul best service hai."', earnings: '+₹1.8L in 3 months', initials: 'RS', avatarBg: 'bg-gold-btn', name: 'Rajesh Sharma', location: 'Mumbai, Maharashtra', plan: 'PRO ACCOUNT', highlighted: true },
  { returns: '+78%', stars: 5, text: '"VIP Account lene ke baad mera portfolio completely transform ho gaya. Weekly strategy sessions se mujhe bahut confidence mila. Sach mein India ka best advisory platform!"', earnings: '+₹4.2L in 6 months', initials: 'PM', avatarBg: 'bg-navy-light', name: 'Priya Mehta', location: 'Ahmedabad, Gujarat', plan: 'VIP ACCOUNT', highlighted: false },
  { returns: '+38%', stars: 5, text: '"F&O strategies ekdum sahi hoti hain. Maine pehle kai jagah try kiya lekin TradeCaptain jaisi accuracy kaheen nahin mili. Daily calls bahut timely aur precise hoti hain. 100% recommend karunga!"', earnings: '+₹90K in 45 days', initials: 'AG', avatarBg: 'bg-teal-500', name: 'Anil Gupta', location: 'Delhi, NCR', plan: 'PRO ACCOUNT', highlighted: false },
  { returns: '+31%', stars: 5, text: '"Beginner hone ke bawajood TradeCaptain ki team ne mujhe step-by-step guide kiya. Daily calls milti hain aur research reports bahut helpful hain. Ab main khud confident hoon!"', earnings: '+₹55K in 2 months', initials: 'SP', avatarBg: 'bg-purple-500', name: 'Sunita Patel', location: 'Pune, Maharashtra', plan: 'CLASSIC ACCOUNT', highlighted: false },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-navy font-dm">
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-br from-navy via-navy-mid to-navy min-h-[560px] flex items-center justify-center text-center px-6 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage:`url(${tradeimage})`}} />
        <div className="relative z-10 max-w-3xl">
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
            Aapka Investment,<br /><span className="text-gold-light">Hamari Expertise!</span>
          </h1>
          <p className="text-white/85 text-lg mb-9 font-medium">Secure & profitable trading with expert insights.</p>
          <div className="flex gap-4 justify-center flex-wrap mb-8">
            <Link to="/join-now" className="bg-gold-btn text-white px-8 py-3.5 rounded-full font-outfit font-bold text-base hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold-btn/40 transition-all flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400" /> Start Investing
            </Link>
            <Link to="/join-now" className="bg-transparent border-2 border-white/50 text-white px-8 py-3.5 rounded-full font-outfit font-bold text-base hover:border-white hover:bg-white/10 transition-all flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" /> Register Now
            </Link>
          </div>
          <div className="flex gap-6 justify-center flex-wrap">
            {['No hidden charges', 'SEBI Registered', 'Free Consultation'].map((b, i) => (
              <span key={i} className="text-white/85 text-sm flex items-center gap-2 font-medium">
                <i className="fas fa-check-square text-green-400" /> {b}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-xl animate-bounce-custom">
          <i className="fas fa-chevron-down" />
        </div>
      </section>

      {/* WHY TRADECAPTAIN */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">WHY TRADECAPTAIN</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-4">
            Invest with <span className="text-gold">Highly Accurate</span> Insights
          </h2>
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            We combine expert research, disciplined risk management, and deep market intelligence to help you grow your wealth with confidence.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {insightCards.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 text-center shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl ${c.color === 'gold' ? 'bg-gold/10 text-gold' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${c.icon}`} />
                </div>
                <h3 className="font-outfit font-bold text-navy text-base mb-3">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
                <div className={`w-9 h-0.5 rounded mx-auto mt-5 ${c.color === 'gold' ? 'bg-gold' : 'bg-navy'}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <div className="bg-navy py-7 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-around gap-6 flex-wrap">
          {[
            ['fa-check-square text-green-400', 'SEBI Registered Advisory'],
            ['fa-chart-bar text-gold-light', '10,000+ Happy Investors'],
            ['fa-trophy text-gold-light', '98% Accuracy Rate'],
            ['fa-lock text-gold-light', '100% Secure Platform'],
          ].map(([icon, label], i) => (
            <div key={i} className="flex items-center gap-2.5 text-white text-sm font-medium">
              <i className={`fas ${icon} text-lg`} /> {label}
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">WHAT WE OFFER</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            Trading Assets & <span className="text-gold">Services</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            From equity advisory to advanced options strategies — we provide end-to-end trading solutions designed to maximise your returns with precision.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 border border-transparent hover:border-gold hover:bg-white hover:shadow-md transition-all">
                <span className={`inline-block text-xs font-bold tracking-[1.5px] uppercase mb-5 px-2.5 py-1 border rounded text-[11px] ${s.tagColor === 'gold' ? 'text-gold border-gold/30' : 'text-navy border-navy/30'}`}>
                  {s.tag}
                </span>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 text-xl ${s.tagColor === 'gold' ? 'bg-gold/10 text-gold' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${s.icon}`} />
                </div>
                <h3 className="font-outfit font-bold text-navy text-base mb-2.5">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM FEATURES */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">PLATFORM FEATURES</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-4">
            Smart Features <span className="text-gold">for Investors</span>
          </h2>
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            Our platform is engineered with powerful tools that give you a decisive edge — whether you're a first-time investor or a seasoned trader.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-gray-100 rounded-2xl p-8 hover:shadow-md hover:-translate-y-1 transition-all">
                <span className={`inline-block text-[11px] font-bold tracking-[1.5px] uppercase px-3 py-1 rounded-full mb-5 ${f.color === 'gold' ? 'bg-gold/10 text-gold border border-gold/20' : 'bg-navy/10 text-navy border border-navy/15'}`}>
                  {f.badge}
                </span>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 text-xl ${f.color === 'gold' ? 'bg-gold/10 text-gold' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${f.icon}`} />
                </div>
                <h3 className="font-outfit font-bold text-navy text-lg mb-2.5">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <div className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto bg-navy rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-outfit font-extrabold text-white text-2xl mb-2">Ready to experience smarter trading?</h3>
            <p className="text-white/65 text-sm">Join 10,000+ investors already growing with TradeCaptain.</p>
          </div>
          <Link to="/join-now" className="bg-gold-btn text-white px-8 py-3.5 rounded-xl font-outfit font-bold text-base hover:bg-[#b5750d] hover:-translate-y-px transition-all flex items-center gap-2.5 whitespace-nowrap">
            Start for Free <i className="fas fa-arrow-right" />
          </Link>
        </div>
      </div>

      {/* BENEFITS */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">BENEFITS</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-4">Why TradeCaptain?</h2>
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">Discover why thousands of traders trust us with their financial journey.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="bg-gray-100 rounded-2xl p-9 text-center border border-black/5 hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl ${b.color === 'gold' ? 'bg-gold/10 text-gold' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${b.icon}`} />
                </div>
                <h3 className="font-outfit font-bold text-navy text-base mb-2.5">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACCOUNTS */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            Choose the <span className="text-gold">Right Account</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            Whether you're just starting out or a seasoned trader, we have a plan perfectly suited to your investment goals.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto items-start">
            {accounts.map((a, i) => (
              <div key={i} className={`rounded-2xl p-8 relative ${a.popular ? 'bg-[#1e4fa3] text-white md:-translate-y-3 shadow-2xl shadow-blue-800/30 z-10' : 'bg-white shadow-sm'}`}>
                {a.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold-light text-navy text-xs font-bold py-1.5 px-4 rounded-full flex items-center gap-1.5 whitespace-nowrap font-outfit">
                    <i className="far fa-star" /> MOST POPULAR
                  </div>
                )}
                <div className={`w-5 h-5 rounded-full border-2 mb-4 ${a.dot}`} />
                <div className={`text-[11px] font-bold tracking-[1.5px] uppercase mb-2 ${a.levelColor}`}>{a.level}</div>
                <div className={`font-outfit text-2xl font-extrabold mb-3 ${a.nameColor}`}>{a.name}</div>
                <p className={`text-sm leading-relaxed mb-6 ${a.popular ? 'text-white/80' : 'text-gray-500'}`}>{a.desc}</p>
                <div className={`rounded-xl p-4 mb-6 ${a.popular ? 'bg-white/10' : 'bg-gray-50'}`}>
                  <div className={`text-[11px] font-semibold tracking-wide uppercase mb-1.5 ${a.popular ? 'text-white/60' : 'text-gray-400'}`}>MIN. CAPITAL</div>
                  <div className={`font-outfit text-3xl font-black ${a.capitalColor}`}>{a.capital}</div>
                </div>
                <div className={`h-px mb-5 ${a.popular ? 'bg-white/20' : 'bg-gray-100'}`} />
                <ul className="flex flex-col gap-2.5 mb-7">
                  {a.features.map((f, j) => (
                    <li key={j} className={`flex items-center gap-2.5 text-sm ${a.popular ? 'text-white/90' : 'text-navy'}`}>
                      <i className={`fas fa-check text-xs ${a.checkColor}`} /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/join-now" className={`w-full py-3 rounded-full font-outfit font-bold text-sm transition-all text-center block ${
                  a.popular ? 'bg-gold-btn text-white hover:bg-[#b5750d]'
                  : i === 2 ? 'bg-transparent border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white'
                  : 'bg-transparent border-2 border-navy text-navy hover:bg-navy hover:text-white'
                }`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS NUMBERS */}
      <div className="bg-white px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto bg-navy rounded-2xl p-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[['5000+', 'Active Traders'], ['98%', 'Client Satisfaction'], ['10+', 'Years Experience']].map(([num, label], i) => (
            <div key={i} className="text-center">
              <div className="font-outfit text-5xl font-black text-gold-light mb-2">{num}</div>
              <div className="text-white/80 text-sm font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <section className="bg-gradient-to-b from-[#0f2a52] to-navy py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag" style={{ '--tw-text-opacity': 1, color: '#f0a832' }}>
            <span className="flex items-center justify-center gap-3 text-gold-light text-xs font-bold tracking-[2px] uppercase mb-0">
              <span className="block w-8 h-0.5 bg-gold-light rounded" />
              CLIENT SUCCESS STORIES
              <span className="block w-8 h-0.5 bg-gold-light rounded" />
            </span>
          </div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-white text-center mb-4 mt-4">
            Trusted by <span className="text-gold-light">India's Traders</span> & Investors
          </h2>
          <p className="text-center text-white/65 max-w-xl mx-auto mb-12 leading-relaxed">
            Real results from real investors — see how TradeCaptain has transformed financial journeys across India.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {testimonials.map((t, i) => (
              <div key={i} className={`rounded-2xl p-6 relative transition-all ${t.highlighted ? 'bg-gold/8 border border-gold' : 'bg-white/5 border border-transparent hover:bg-white/10 hover:border-gold/40'}`}>
                <span className="absolute top-4 right-4 bg-green-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-md">
                  {t.returns} RETURNS
                </span>
                <div className="text-white/20 text-3xl mb-3"><i className="fas fa-quote-left" /></div>
                <div className="text-gold-light text-sm mb-3">{'★'.repeat(t.stars)}</div>
                <p className="text-white/80 text-xs leading-relaxed mb-5 italic">{t.text}</p>
                <span className="inline-flex items-center gap-1.5 bg-green-500/15 text-green-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                  <i className="fas fa-arrow-trend-up" /> {t.earnings}
                </span>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-outfit font-bold text-sm text-white shrink-0 ${t.avatarBg}`}>{t.initials}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/50 flex items-center gap-1"><i className="fas fa-map-marker-alt text-[10px]" /> {t.location}</div>
                    <div className="text-[11px] font-bold text-gold-light uppercase tracking-wide">{t.plan}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white/5 rounded-2xl p-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[['10,000+', 'HAPPY INVESTORS'], ['98%', 'POSITIVE REVIEWS'], ['4.9 ★', 'AVERAGE RATING'], ['₹500Cr+', 'PROFITS GENERATED']].map(([num, label], i) => (
              <div key={i} className="text-center">
                <div className="font-outfit text-3xl font-black text-gold-light mb-1">{num}</div>
                <div className="text-white/60 text-[11px] font-bold tracking-wide uppercase">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-br from-navy to-navy-mid py-20 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 30 L60 30 M30 0 L30 60' stroke='white' stroke-width='1'/%3E%3C/svg%3E\")" }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-semibold px-5 py-2 rounded-full mb-7">
            <i className="fas fa-gift text-gold-light" /> Limited Offer — Register Now & Get a Free Consultation
          </div>
          <h2 className="font-outfit text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
            Start Your Journey to<br /><span className="text-gold-light">Financial Growth</span> Today
          </h2>
          <p className="text-white/75 text-base leading-relaxed mb-8 max-w-lg mx-auto">
            Unlock expert insights, personalised strategies, and secure trading solutions designed to maximise your investments. Join 10,000+ investors who trust TradeCaptain.
          </p>
          <div className="flex gap-3 justify-center flex-wrap mb-8">
            {[['fa-check-square text-green-400', 'SEBI Registered'], ['fa-lock text-gold-light', '100% Secure'], ['fa-chart-bar text-gold-light', '98% Accuracy'], ['fa-coins text-gold-light', 'No Hidden Fees']].map(([icon, label], i) => (
              <span key={i} className="flex items-center gap-2 bg-white/8 border border-white/15 text-white/85 text-xs font-medium px-4 py-2 rounded-full">
                <i className={`fas ${icon}`} /> {label}
              </span>
            ))}
          </div>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/join-now" className="bg-gold-btn text-white px-8 py-3.5 rounded-full font-outfit font-bold text-base flex items-center gap-2.5 hover:-translate-y-0.5 transition-all">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400" /> Register Now →
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white/40 text-white px-8 py-3.5 rounded-full font-outfit font-bold text-base flex items-center gap-2.5 hover:border-white hover:bg-white/10 transition-all">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" /> Get Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-outfit text-3xl font-extrabold text-navy mb-4">About TradeCaptain</h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              TradeCaptain is a premier investment advisory platform empowering India's traders and investors with expert insights, personalized strategies, and secure trading solutions. We are committed to helping you achieve maximum financial growth.
            </p>
            {[['Address:', 'TradeCaptain Financial Services, Patna, Bihar, India'], ['Email:', 'MrktCaptain@gmail.com'], ['Phone:', '+91 98765 43210'], ['Hours:', 'Mon – Fri, 9:00 AM – 6:00 PM IST']].map(([label, val]) => (
              <div key={label} className="flex gap-3 mb-4">
                <strong className="text-navy font-semibold min-w-[70px] shrink-0">{label}</strong>
                <span className="text-gray-500 text-base">{val}</span>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-md">
            <h3 className="font-outfit font-extrabold text-navy text-2xl mb-2">Registration Form</h3>
            <p className="text-gray-500 text-sm mb-7 leading-relaxed">Take the first step towards smarter trading. Fill out the form below and our experts will guide you.</p>
            <RegistrationForm />
          </div>
        </div>
      </section>

      <Footer />
      <ScrollTop />
    </div>
  )
}
