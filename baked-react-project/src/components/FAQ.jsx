import { useState } from 'react'

const faqs = [
  ['How can I place an order?', 'You can submit an inquiry using our website form.'],
  ['Do you accept custom orders?', 'Please contact us to ask about customized orders.'],
  ['How can I contact the business?', 'You can reach us through our social media pages.'],
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section-pad">
      <div className="wrap">
        <div className="heading">
          <span className="label">NEED HELP? DONT WORRY!</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="mx-auto max-w-[800px]">
          {faqs.map(([q, a], i) => (
            <div key={q} className="mb-3 overflow-hidden rounded-lg border border-sand">
              <h3 className="font-sans text-base">
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className={`flex w-full items-center justify-between px-5 py-4 text-left font-semibold ${open === i ? 'bg-sand' : 'bg-white'}`}>
                  {q}<span className="text-xl">{open === i ? '−' : '+'}</span>
                </button>
              </h3>
              {open === i && <div className="bg-white p-5">{a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
