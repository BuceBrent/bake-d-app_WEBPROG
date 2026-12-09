import { useState } from 'react'
import { products } from '../data/products'

const empty = { name: '', email: '', product: '', quantity: '', details: '' }
const field = 'w-full rounded-lg border border-[#dfd1c5] bg-white p-3 outline-none focus:border-caramel focus:ring-[3px] focus:ring-caramel/15'

export default function OrderForm({ prefill }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [seenPrefill, setSeenPrefill] = useState(null)

  // When "Inquire Now" is clicked in the product modal, preselect that product.
  if (prefill && prefill.id !== seenPrefill) {
    setSeenPrefill(prefill.id)
    setForm((f) => ({ ...f, product: prefill.name }))
    setErrors((e) => ({ ...e, product: '' }))
    setSubmitted(false)
  }

  function update(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((er) => ({ ...er, [name]: '' }))
  }

  function submit(e) {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.product) next.product = 'Please choose a product.'
    if (!(Number(form.quantity) >= 1)) next.quantity = 'Quantity must be at least 1.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSubmitted(true)
      setForm(empty)
    }
  }

  const Err = ({ k }) => errors[k] && <span className="mt-1 block text-sm text-red-700">{errors[k]}</span>
  const label = 'mb-2 block font-semibold'

  return (
    <section id="order" className="section-pad">
      <div className="wrap">
        <div className="heading">
          <span className="label">LET'S MAKE IT SPECIAL</span>
          <h2>Place an Inquiry</h2>
          <p>Tell us what you're craving or what you'd like to order.</p>
        </div>
        <div className="mx-auto max-w-[750px] rounded-[15px] bg-white p-[22px] shadow-[0_5px_25px_rgba(80,55,45,0.07)] md:p-[35px]">
          <form onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-2">
            <div><label className={label} htmlFor="name">Full Name</label><input id="name" name="name" className={field} placeholder="Enter your name" value={form.name} onChange={update} /><Err k="name" /></div>
            <div><label className={label} htmlFor="email">Email Address</label><input id="email" type="email" name="email" className={field} placeholder="Enter your email" value={form.email} onChange={update} /><Err k="email" /></div>
            <div>
              <label className={label} htmlFor="product">Product</label>
              <select id="product" name="product" className={field} value={form.product} onChange={update}>
                <option value="">Choose a product</option>
                {products.map((p) => <option key={p.id}>{p.name}</option>)}
                <option>Other</option>
              </select>
              <Err k="product" />
            </div>
            <div><label className={label} htmlFor="quantity">Quantity</label><input id="quantity" type="number" min="1" name="quantity" className={field} placeholder="Enter quantity" value={form.quantity} onChange={update} /><Err k="quantity" /></div>
            <div className="md:col-span-2"><label className={label} htmlFor="details">Additional Details</label><textarea id="details" name="details" rows="4" className={field} placeholder="Tell us about your order..." value={form.details} onChange={update} /></div>
            <div className="text-center md:col-span-2"><button type="submit" className="btn-main !px-12">Submit Inquiry</button></div>
          </form>
          {submitted && <div role="status" className="mt-4 rounded border border-green-200 bg-green-100 p-4 text-green-900">Your inquiry form was submitted for demonstration!</div>}
        </div>
      </div>
    </section>
  )
}
