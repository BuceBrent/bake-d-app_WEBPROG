import { useEffect } from 'react'

export default function ProductModal({ product, onClose, onInquire }) {
  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-[500px] overflow-y-auto rounded-[15px] bg-white">
        <div className="flex items-center justify-between border-b border-black/10 bg-cream p-4">
          <h5 id="modal-title" className="text-xl">Product Details</h5>
          <button onClick={onClose} aria-label="Close" className="px-2 text-2xl leading-none opacity-60 hover:opacity-100">×</button>
        </div>
        <div className="p-4 text-center">
          <img src={product.image} alt={product.name} className="mb-3 w-full rounded-xl" />
          <h4 className="mb-2 text-2xl">{product.name}</h4>
          <p className="mb-2">{product.description}</p>
          <h5 className="price text-xl">{product.price}</h5>
        </div>
        <div className="flex justify-end gap-2 border-t border-black/10 p-3">
          <button className="btn-outline" onClick={onClose}>Close</button>
          <button className="btn-main !px-4 !py-2" onClick={() => onInquire(product)}>Inquire Now!</button>
        </div>
      </section>
    </div>
  )
}
