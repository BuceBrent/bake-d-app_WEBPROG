import { useEffect, useState } from 'react'
import { showcase } from '../data/products'

const slides = [
  { eyebrow: 'FRESHLY MADE WITH LOVE', title: ['Sweet Moments', 'Begin Here.'], text: 'Discover delicious treats made to make your day sweeter.', cta: 'Explore Our Menu', href: '#menu' },
  { eyebrow: 'MADE FOR EVERY OCCASION', title: ['A Little Treat,', 'A Lot of Happiness.'], text: 'Find something special for yourself and your loved ones.', cta: 'View Products', href: '#menu' },
  { eyebrow: 'YOUR FAVORITE SWEET TREATS', title: ['Made to Be', 'Shared and Loved.'], text: 'Browse our selection of delightful pastries.', cta: 'Order Now', href: '#order' },
  { eyebrow: 'A TASTE OF HAPPINESS', title: ['Every Bite', 'Made Special.'], text: 'Enjoy delightful treats for every occasion.', cta: 'Explore Our Menu', href: '#menu' },
  { eyebrow: 'SOMETHING TO LOVE', title: ['Happiness Is', 'Freshly Baked.'], text: 'Discover something delicious today.', cta: 'Order Now', href: '#order' },
]

export default function Hero() {
  const [active, setActive] = useState(0)
  const go = (n) => setActive((active + n + slides.length) % slides.length)

  useEffect(() => {
    const timer = setTimeout(() => setActive((a) => (a + 1) % slides.length), 5000)
    return () => clearTimeout(timer)
  }, [active])

  return (
    <section id="home" className="relative h-[420px] overflow-hidden bg-brown min-[481px]:h-[480px] min-[769px]:h-[580px]">
      {slides.map((s, i) => (
        <div key={s.eyebrow} className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          <img src={showcase[i]} alt={`Pastry showcase ${i + 1}`} className="h-full w-full object-cover brightness-[55%]" />
          <div className="absolute inset-x-[15%] bottom-[20%] py-5 text-center text-white">
            <span className="text-[10px] font-bold tracking-[2px] min-[481px]:text-xs min-[481px]:tracking-[3px]">{s.eyebrow}</span>
            <h1 className="my-[15px] text-[29px] min-[481px]:text-[35px] min-[769px]:text-[55px]">{s.title[0]}<br />{s.title[1]}</h1>
            <p className="mb-[25px] text-xs min-[481px]:text-[13px] min-[769px]:text-base">{s.text}</p>
            <a href={s.href} className="btn-main">{s.cta}</a>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 z-10 mb-4 flex justify-center gap-[3px]">
        {slides.map((s, i) => (
          <button key={s.eyebrow} aria-label={`Slide ${i + 1}`} onClick={() => setActive(i)} className={`h-[3px] w-[30px] border-y-[10px] border-transparent bg-white bg-clip-padding ${i === active ? 'opacity-100' : 'opacity-50'}`} />
        ))}
      </div>
      <button aria-label="Previous slide" onClick={() => go(-1)} className="absolute inset-y-0 left-0 z-10 w-[15%] text-5xl text-white/60 hover:text-white">‹</button>
      <button aria-label="Next slide" onClick={() => go(1)} className="absolute inset-y-0 right-0 z-10 w-[15%] text-5xl text-white/60 hover:text-white">›</button>
    </section>
  )
}
