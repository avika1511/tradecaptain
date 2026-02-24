import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'

const services = [
  {
    id: 'equity',
    pill: 'EQUITY ADVISORY',
    title: 'Strategic Equity Advisory for Wealth Creation',
    desc: 'Our Equity Advisory services are designed for investors seeking research-backed stock recommendations for short-term gains and long-term portfolio growth. We combine deep fundamental analysis with technical expertise to deliver high-conviction ideas.',
    benefits: [
      'Rigorous 3-step research process for stock selection.',
      'Real-time entry, target, and stop-loss notifications.',
      'Coverage across Large-cap, Mid-cap, and Small-cap stocks.',
      'Dedicated relationship manager for portfolio review.',
    ],
    risk: 'Equity investments are subject to market volatility. While we aim for high accuracy, capital loss is possible depending on market conditions.',
    cta: 'START INVESTING',
    ctaStyle: 'navy',
    alt: false,
  },
  {
    id: 'portfolio',
    pill: 'PORTFOLIO MANAGEMENT',
    title: 'Personalized Portfolio Management Solutions',
    desc: "We offer comprehensive Portfolio Management Services (PMS) tailored to your financial goals and risk appetite. Our experts actively manage your assets to ensure optimal allocation and consistent returns over the long term.",
    benefits: [
      'Customized asset allocation based on your risk profile.',
      'Continuous monitoring and periodic rebalancing.',
      'Direct access to fund managers and research desk.',
      'Transparent reporting and performance tracking.',
    ],
    risk: 'Portfolio returns depend on asset allocation and market performance. Diversification does not guarantee profits or prevent losses in a falling market.',
    cta: 'OPTIMIZE PORTFOLIO',
    ctaStyle: 'navy',
    alt: true,
  },
  {
    id: 'research',
    pill: 'MARKET RESEARCH',
    title: 'Actionable Insights through Deep Research',
    desc: 'Stay ahead of the curve with our in-depth market research reports. From sectoral analysis to macroeconomic trends, we provide the data and insights you need to make informed investment decisions.',
    benefits: [
      'Daily pre-market reports and post-market analysis.',
      'In-depth sectoral insights and thematic reports.',
      'Real-time data on institutional flows (FII/DII).',
      'Macroeconomic trend analysis and impact assessments.',
    ],
    risk: 'Research insights are based on historical data and current market trends. Future market movements may deviate from past patterns.',
    cta: 'ACCESS RESEARCH',
    ctaStyle: 'navy',
    alt: false,
  },
  {
    id: 'options',
    pill: 'OPTIONS STRATEGIES',
    title: 'Advanced Derivatives & Hedging Strategies',
    desc: 'Our Options Strategies are built for traders who want to capitalize on volatility or hedge their existing portfolios. We use quantitative models to design strategies that work in Bull, Bear, and Sideways markets.',
    benefits: [
      'Structured option spreads (Bull Call, Bear Put, Iron Condor).',
      'Quantitative models to identify low-risk, high-reward entries.',
      'Effective hedging techniques for portfolio protection.',
      'Live webinars and coaching on derivative strategies.',
    ],
    risk: 'Trading in derivatives (F&O) involves high risk and may lead to substantial capital loss. It is suitable only for experienced traders with a high risk tolerance.',
    cta: 'EXPLORE STRATEGIES',
    ctaStyle: 'gold',
    alt: true,
  },
]

const tabs = [
  { id: 'equity', icon: 'fa-chart-line', label: 'Equity Advisory' },
  { id: 'portfolio', icon: 'fa-chart-bar', label: 'Portfolio Management' },
  { id: 'research', icon: 'fa-search-dollar', label: 'Market Research' },
  { id: 'options', icon: 'fa-project-diagram', label: 'Options Strategies' },
]

export default function Services() {
  const [activeTab, setActiveTab] = useState('equity')

  const scrollTo = (id) => {
    setActiveTab(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-white text-navy font-dm">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[480px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#2d2d44] to-[#1a1a1a]" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/68 to-navy/80 z-10" />
        <div className="relative z-20 max-w-3xl px-6 py-16">
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
            Expert Investment Services<br />Designed for Smarter Trading
          </h1>
          <p className="text-white/82 text-lg leading-relaxed font-medium">
            At TradeCaptain, we offer research-driven investment solutions tailored to meet the unique goals of every investor.
          </p>
        </div>
      </section>

      {/* STICKY TABS */}
      <div className="bg-white border-b-2 border-gray-200 sticky top-16 z-[90]">
        <div className="max-w-4xl mx-auto flex overflow-x-auto scrollbar-hide">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => scrollTo(t.id)}
              className={`px-5 md:px-7 py-4 font-outfit font-semibold text-sm whitespace-nowrap flex items-center gap-2 border-b-[3px] -mb-0.5 transition-colors ${activeTab === t.id ? 'text-gold border-gold' : 'text-gray-500 border-transparent hover:text-navy'}`}
            >
              <i className={`fas ${t.icon} text-xs`} /> {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* INTRO STRIP */}
      <div className={`relative px-6 md:px-12 py-16 text-center bg-gradient-to-r from-gray-50 to-blue-50`}>
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-gold to-navy rounded-r" />
        <p className="max-w-3xl mx-auto text-gray-500 text-lg leading-loose font-medium">
          At TradeCaptain, we bridge the gap between complex markets and profitable trading. From the casual investor building long-term wealth to the active trader managing complex derivative strategies, we provide tools and insights to succeed.
        </p>
      </div>

      {/* SERVICE SECTIONS */}
      {services.map((s) => (
        <section
          key={s.id}
          id={s.id}
          className={`py-20 px-6 md:px-12 border-b border-gray-100 ${s.alt ? 'bg-gray-50' : 'bg-white'}`}
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <span className="inline-block text-xs font-bold tracking-[2px] uppercase text-gold bg-gold/10 border border-gold/25 px-5 py-2 rounded-full">
                {s.pill}
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-4xl font-black text-navy text-center leading-tight mb-5">{s.title}</h2>
            <p className="text-center text-gray-500 text-base leading-relaxed max-w-3xl mx-auto mb-11">{s.desc}</p>

            {/* Key Benefits */}
            <div className="flex items-center gap-4 mb-5">
              <div className="w-1 h-7 bg-gold rounded shrink-0" />
              <span className="font-outfit text-xl font-extrabold text-navy">Key Benefits</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
              {s.benefits.map((b, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 flex items-start gap-3.5 hover:border-gold/40 hover:shadow-md hover:shadow-gold/10 transition-all">
                  <div className="w-7 h-7 bg-gold-btn rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <i className="fas fa-check text-white text-xs" />
                  </div>
                  <span className="text-navy text-sm leading-relaxed font-medium">{b}</span>
                </div>
              ))}
            </div>

            {/* Risk Note */}
            <div className="border-l-4 border-red-600 bg-red-600/3 rounded-r-lg px-6 py-4 mb-9">
              <p className="text-red-600 text-sm leading-relaxed font-medium text-center">
                <strong>⚠ Risk Note:</strong> {s.risk}
              </p>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Link
                to="/join-now"
                className={`inline-flex items-center gap-3 px-10 py-4 rounded-full font-outfit font-bold text-sm tracking-widest uppercase transition-all hover:-translate-y-0.5 ${s.ctaStyle === 'gold' ? 'bg-gold-btn text-white hover:bg-[#b5750d] hover:shadow-xl hover:shadow-gold-btn/30' : 'bg-navy text-white hover:bg-navy-mid hover:shadow-xl hover:shadow-navy/25'}`}
              >
                {s.cta} &nbsp;→
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* FINAL CTA */}
      <section className="bg-navy py-20 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M0 30 L60 30 M30 0 L30 60' stroke='white' stroke-width='1'/%3E%3C/svg%3E\")" }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-outfit text-4xl md:text-5xl font-black text-white mb-3 leading-tight">
            Ready to take your trading<br />to the <span className="text-gold-light">next level?</span>
          </h2>
          <p className="text-white/70 text-base leading-relaxed mb-9">
            Join thousands of investors growing with expert guidance, transparent strategies, and data-driven insights from TradeCaptain.
          </p>
          <Link
            to="/join-now"
            className="inline-block bg-gold-btn text-white px-12 py-4.5 py-[18px] rounded-full font-outfit font-bold text-base tracking-[1.5px] uppercase hover:bg-[#b5750d] hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-gold-btn/40 transition-all"
          >
            GET STARTED TODAY
          </Link>
        </div>
      </section>

      <Footer />
      <ScrollTop />
    </div>
  )
}
