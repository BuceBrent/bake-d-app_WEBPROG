import { useState } from 'react'
import { products } from '../data/products'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

export default function Menu({ onInquire }) {
  const [selected, setSelected] = useState(null)

  function handleInquire(product) {
    setSelected(null)
    onInquire(product)
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="menu" className="section-pad bg-tan">
      <div className="wrap">
        <div className="heading">
          <span className="label">MADE FOR YOU</span>
          <h2>Explore Our Menu</h2>
          <p>Find your next favorite treat.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} product={p} onViewDetails={setSelected} />)}
        </div>
      </div>
      <ProductModal product={selected} onClose={() => setSelected(null)} onInquire={handleInquire} />
    </section>
  )
}
