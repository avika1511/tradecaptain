import { useState, useEffect } from 'react'

export default function ScrollTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-7 right-7 w-12 h-12 bg-gold-btn rounded-full flex items-center justify-center text-white shadow-lg shadow-gold-btn/40 hover:bg-[#b5750d] hover:-translate-y-1 transition-all z-[100]"
      aria-label="Scroll to top"
    >
      <i className="fas fa-chevron-up text-base" />
    </button>
  )
}
