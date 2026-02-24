import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import aboutimage from '../data/aboutimage.jpg'

const values = [
  { num: '01', title: 'Transparency & Trust', desc: 'We believe in complete transparency in all our advisory services. Every recommendation is backed by rigorous research, and we never compromise on the trust our investors place in us.' },
  { num: '02', title: 'Accuracy Above All', desc: 'Our commitment to delivering highly accurate trading calls is unwavering. We combine deep market analysis, technical expertise, and real-time data to ensure our insights are reliable and profitable.' },
  { num: '03', title: 'Investor Empowerment', desc: 'We believe every investor deserves the tools and knowledge to make informed decisions. Our platform is designed to educate, guide, and empower investors at every stage of their journey.' },
  { num: '04', title: 'Personalized Strategies', desc: "No two investors are the same. We tailor our strategies to match each client's unique risk appetite, financial goals, and investment timeline — because personalized guidance delivers the best results." },
]

const stats = [
  { num: '10,000+', label: 'Active Investors' },
  { num: '98%', label: 'Accuracy Rate %' },
  { num: '₹500Cr+', label: 'Crore Assets Managed' },
  { num: '10+', label: 'Years of Expertise' },
]

const goals = [
  { icon: 'fa-flask', color: 'gold', title: 'Build Research Infrastructure', goalText: 'Strengthen our in-house market research team with sector specialists and data analysts.', milestone: 'Publish 500+ research reports and market analyses annually by 2026.', highlighted: false },
  { icon: 'fa-graduation-cap', color: 'teal', title: 'Investor Education Initiative', goalText: 'Launch a comprehensive investor education program covering equity, F&O, and portfolio management.', milestone: 'Train 1,00,000 investors through webinars, workshops, and online courses by 2027.', highlighted: true },
  { icon: 'fa-microchip', color: 'navy', title: 'Technology & Platform Growth', goalText: 'Develop a cutting-edge trading insights platform with real-time alerts and AI-powered recommendations.', milestone: 'Launch the TradeCaptain Pro app with 25,000+ active users by 2026.', highlighted: false },
]

const team = [
  { initials: 'AK', bg: 'from-navy to-navy-mid', name: 'Arjun Kapoor', role: 'Founder & CEO', desc: '15+ years of experience in equity markets and F&O trading. Former portfolio manager at a leading Indian brokerage. SEBI-registered Investment Advisor.' },
  { initials: 'PS', bg: 'from-gold-btn to-gold-light', name: 'Priya Sharma', role: 'Head of Research', desc: 'NISM-certified research analyst with a decade of deep expertise in fundamental & technical analysis across Nifty, midcap, and sectoral indices.' },
  { initials: 'RV', bg: 'from-teal-500 to-navy-mid', name: 'Rohan Verma', role: 'Chief Risk Officer', desc: 'Specialist in derivatives and risk management frameworks. Ensures every strategy is designed to protect capital while maximising growth for all investor profiles.' },
]

const wwd = [
  { icon: 'fa-magnifying-glass-chart', color: 'gold', title: 'Market Research', desc: 'Conduct in-depth fundamental and technical analysis across sectors, delivering actionable insights and timely market reports to our clients.' },
  { icon: 'fa-shield-halved', color: 'navy', title: 'Risk Management', desc: 'Implement robust risk management frameworks for every strategy, ensuring capital protection and sustainable growth for all investor profiles.' },
  { icon: 'fa-handshake', color: 'teal', title: 'Investor Relations', desc: 'Maintain strong, transparent relationships with all clients through dedicated relationship managers, regular performance reviews, and proactive communication.' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-white text-navy font-dm">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[520px] flex items-center justify-center text-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutimage} alt="About Hero" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-navy/85 to-navy/70 z-10" />
        <div className="relative z-20 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 text-white/80 text-xs font-medium px-4 py-1.5 rounded-full mb-7">
            <i className="fas fa-circle text-gold text-[8px]" /> Home <i className="fas fa-chevron-right text-[10px]" /> About Us
          </div>
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            India's Trusted Partner in<br /><span className="text-gold-light">Smart & Secure Investing</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">TradeCaptain is built on the foundation of trust, accuracy, and disciplined trading strategies.</p>
        </div>
      </section>

      {/* WELCOME */}
      <section className="bg-gradient-to-b from-[#0f2952] to-navy py-20 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 30 L60 30 M30 0 L30 60' stroke='white' stroke-width='1'/%3E%3C/svg%3E\")" }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-outfit text-3xl md:text-4xl font-black text-white mb-7">Welcome to TradeCaptain</h2>
          <p className="text-white/75 text-lg leading-loose">
            At TradeCaptain, we bridge the gap between complex markets and profitable trading. As your dedicated financial partner, we provide high-accuracy insights and personalized strategies to help you navigate India's financial landscape with confidence.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">OUR PURPOSE</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            Mission & <span className="text-gold">Vision</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            We exist to democratize smart investing for every Indian trader and investor — from beginners to seasoned professionals.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: 'fa-bullseye', color: 'gold', title: 'Our Mission', border: 'border-l-gold', desc: "To empower India's investors with world-class research, SEBI-compliant advisory, and personalized strategies that translate into real, measurable financial growth — making expert trading guidance accessible to all." },
              { icon: 'fa-eye', color: 'navy', title: 'Our Vision', border: 'border-l-navy', desc: "To become India's most trusted investment advisory platform, fostering a financially empowered nation where every investor has the tools, knowledge, and confidence to build lasting wealth with discipline and clarity." },
            ].map((m, i) => (
              <div key={i} className={`bg-white rounded-2xl p-10 border-l-4 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all ${m.border}`}>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-2xl ${m.color === 'gold' ? 'bg-gold/10 text-gold' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${m.icon}`} />
                </div>
                <h3 className="font-outfit text-2xl font-extrabold text-navy mb-3.5">{m.title}</h3>
                <p className="text-gray-500 text-base leading-loose">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">WHAT DRIVES US</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            Our Core <span className="text-gold">Values</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            The principles that guide every recommendation, every strategy, and every interaction with our clients.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="value-card border-[1.5px] border-gray-200 rounded-2xl p-9 text-center hover:-translate-y-1 hover:shadow-xl hover:border-transparent transition-all relative overflow-hidden">
                <div className={`value-card-bar absolute top-0 left-0 right-0 h-0.5 ${i === 0 ? 'bg-gold' : i === 1 ? 'bg-navy' : i === 2 ? 'bg-teal-500' : 'bg-gold'}`} />
                <div className="font-outfit text-5xl font-black text-navy/6 leading-none mb-4">{v.num}</div>
                <h3 className="font-outfit text-xl font-extrabold text-navy mb-4">{v.title}</h3>
                <p className="text-gray-500 text-base leading-loose">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center py-12 px-6 bg-white rounded-2xl shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
              <span className="font-outfit text-5xl font-black text-gold block leading-none mb-3">{s.num}</span>
              <div className="text-[11px] font-bold tracking-[1.5px] uppercase text-navy">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE GOALS */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">WHERE WE'RE HEADED</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            Our <span className="text-gold">Future Goals</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            Ambitious milestones guiding TradeCaptain's growth journey through 2027 and beyond.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {goals.map((g, i) => (
              <div key={i} className={`rounded-2xl p-10 text-center hover:-translate-y-1 transition-all border-[1.5px] ${g.highlighted ? 'border-gold shadow-lg shadow-gold/10' : 'border-transparent hover:border-gold hover:shadow-lg hover:shadow-gold/10'}`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6 ${g.color === 'gold' ? 'bg-gold/10 text-gold' : g.color === 'teal' ? 'bg-teal-100 text-teal-500' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${g.icon}`} />
                </div>
                <h3 className="font-outfit text-xl font-extrabold text-navy mb-7">{g.title}</h3>
                <div className="text-[11px] font-bold tracking-[1.5px] uppercase text-gold mb-2">GOAL:</div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{g.goalText}</p>
                <div className="text-[11px] font-bold tracking-[1.5px] uppercase text-navy mb-2">MILESTONE:</div>
                <p className="text-gray-500 text-sm leading-relaxed">{g.milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="bg-gray-50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-bold tracking-[2px] uppercase text-gray-500 mb-10">Trusted & Recognised By</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: 'fa-check-circle text-green-500', name: 'SEBI', sub: 'Registered Advisory' },
              { icon: 'fa-certificate text-gold', name: 'NISM', sub: 'Certified Professionals' },
              { icon: 'fa-shield-halved text-navy', name: 'NSE / BSE', sub: 'Compliant Platform' },
            ].map((p, i) => (
              <div key={i} className="bg-white rounded-xl p-8 flex items-center justify-center border-[1.5px] border-gray-200 hover:border-navy hover:shadow-sm transition-all">
                <div className="text-center opacity-60 hover:opacity-100 transition-opacity">
                  <i className={`fas ${p.icon} text-3xl mb-2 block`} />
                  <div className="font-outfit font-bold text-navy text-base">{p.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{p.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            Our <span className="text-gold">Leadership</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">Dedicated experts driving your financial growth.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {team.map((m, i) => (
              <div key={i} className="border-[1.5px] border-gray-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:border-gold transition-all text-center">
                <div className={`h-40 flex items-center justify-center font-outfit text-5xl font-black text-white bg-gradient-to-br ${m.bg}`}>
                  {m.initials}
                </div>
                <div className="p-7">
                  <div className="font-outfit text-xl font-extrabold text-navy mb-1.5">{m.name}</div>
                  <div className="text-xs font-bold text-gold uppercase tracking-wide mb-3.5">{m.role}</div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{m.desc}</p>
                  <div className="flex gap-2.5 justify-center">
                    {['fa-linkedin-in', 'fa-x-twitter'].map(icon => (
                      <a key={icon} href="#" className="w-9 h-9 rounded-lg border-[1.5px] border-gray-200 flex items-center justify-center text-navy hover:bg-navy hover:text-white hover:border-navy transition-all text-sm">
                        <i className={`fab ${icon}`} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-gray-50 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="section-tag">OUR OPERATIONS</div>
          <h2 className="font-outfit text-3xl md:text-4xl font-extrabold text-navy text-center mb-3">
            What <span className="text-gold">We Do</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold rounded mx-auto mb-4" />
          <p className="text-center text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed">
            A comprehensive suite of operations that power every decision we make for our clients.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {wwd.map((w, i) => (
              <div key={i} className={`bg-white rounded-2xl p-10 border-b-4 border-transparent shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all ${i === 0 ? 'hover:border-b-gold' : i === 1 ? 'hover:border-b-navy' : 'hover:border-b-teal-500'}`}>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-xl ${w.color === 'gold' ? 'bg-gold/10 text-gold' : w.color === 'teal' ? 'bg-teal-100 text-teal-500' : 'bg-navy/10 text-navy'}`}>
                  <i className={`fas ${w.icon}`} />
                </div>
                <h3 className="font-outfit text-xl font-extrabold text-navy mb-3.5">{w.title}</h3>
                <p className="text-gray-500 text-base leading-loose">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-navy to-navy-mid py-16 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 30 L60 30 M30 0 L30 60' stroke='white' stroke-width='1'/%3E%3C/svg%3E\")" }} />
        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="font-outfit text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
            Ready to Start Your<br /><span className="text-gold-light">Investment Journey?</span>
          </h2>
          <p className="text-white/75 text-base leading-relaxed mb-8">
            Join 10,000+ investors who trust TradeCaptain to grow their wealth with expert guidance, transparent strategies, and unmatched accuracy.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/join-now" className="bg-gold-btn text-white px-8 py-3.5 rounded-full font-outfit font-bold text-base flex items-center gap-2.5 hover:bg-[#b5750d] hover:-translate-y-px transition-all">
              <i className="fas fa-rocket" /> Start Investing
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white/40 text-white px-8 py-3.5 rounded-full font-outfit font-bold text-base flex items-center gap-2.5 hover:border-white hover:bg-white/10 transition-all">
              <i className="fas fa-phone" /> Get Free Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollTop />
    </div>
  )
}
