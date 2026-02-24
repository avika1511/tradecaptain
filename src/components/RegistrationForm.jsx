import { useState } from 'react'

export default function RegistrationForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', amount: '', account: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleReset = () => setForm({ name: '', email: '', phone: '', amount: '', account: '' })

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-navy font-outfit">Full Name</label>
          <input
            type="text" name="name" value={form.name} onChange={handleChange}
            placeholder="Enter your full name"
            className="border-[1.5px] border-gray-200 rounded-lg px-4 py-3 text-sm text-navy outline-none focus:border-navy transition-colors placeholder:text-gray-400"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-navy font-outfit">Email Address</label>
          <input
            type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="Enter your email"
            className="border-[1.5px] border-gray-200 rounded-lg px-4 py-3 text-sm text-navy outline-none focus:border-navy transition-colors placeholder:text-gray-400"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-navy font-outfit">Phone Number</label>
          <input
            type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="Enter your phone number"
            className="border-[1.5px] border-gray-200 rounded-lg px-4 py-3 text-sm text-navy outline-none focus:border-navy transition-colors placeholder:text-gray-400"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-navy font-outfit">Investment Amount (₹)</label>
          <input
            type="text" name="amount" value={form.amount} onChange={handleChange}
            placeholder="e.g. 5,00,000+"
            className="border-[1.5px] border-gray-200 rounded-lg px-4 py-3 text-sm text-navy outline-none focus:border-navy transition-colors placeholder:text-gray-400"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5 mb-6">
        <label className="text-sm font-semibold text-navy font-outfit">Select Account Type</label>
        <select
          name="account" value={form.account} onChange={handleChange}
          className="border-[1.5px] border-gray-200 rounded-lg px-4 py-3 text-sm text-navy outline-none focus:border-navy transition-colors bg-white"
        >
          <option value="">Choose an option</option>
          <option value="classic">Classic Account (₹50,000)</option>
          <option value="pro">Pro Account (₹2,00,000)</option>
          <option value="vip">VIP Account (₹5,00,000)</option>
        </select>
      </div>
      <div className="flex items-center gap-6">
        <button className="flex-1 bg-gold-btn text-white py-3.5 rounded-xl font-outfit font-bold text-base hover:bg-[#b5750d] transition-all">
          Register Now
        </button>
        <button onClick={handleReset} className="text-navy font-outfit font-semibold text-base hover:text-gold transition-colors px-2">
          Reset
        </button>
      </div>
    </div>
  )
}
