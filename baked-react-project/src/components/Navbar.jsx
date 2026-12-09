import { useState } from 'react'

const links = [['Home', '#home'], ['About', '#about'], ['Our Menu', '#menu'], ['Gallery', '#gallery'], ['Contact', '#contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 bg-cream py-[15px] shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div className="wrap flex flex-wrap items-center justify-between">
        <a href="#home" className="flex items-center">
          <img src="/images/logo.png" alt="bake'd Logo" className="mr-3 h-[65px] w-[65px] object-contain" />
          <span className="font-display text-[30px] font-bold">bake'd<span className="text-caramel">.</span></span>
        </a>
        <button type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded border border-black/15 px-3 py-2 lg:hidden">
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col pt-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:pt-0`}>
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block px-2 py-2 font-semibold transition duration-300 hover:text-caramel lg:mx-2">{label}</a>
            </li>
          ))}
          <li className="mt-2 lg:ml-4 lg:mt-0">
            <a href="#order" onClick={() => setOpen(false)} className="btn-main">Order Now!</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
