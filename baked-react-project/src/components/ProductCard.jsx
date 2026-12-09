export default function ProductCard({ product, onViewDetails }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[15px] bg-white shadow-[0_5px_20px_rgba(80,55,45,0.06)] transition duration-300 hover:-translate-y-[7px] hover:shadow-[0_10px_25px_rgba(80,55,45,0.13)]">
      <img src={product.image} alt={product.name} className="h-[210px] w-full object-cover md:h-[240px]" />
      <div className="flex flex-1 flex-col p-[22px]">
        {product.badge && <span className="mb-2 self-start rounded bg-sand px-3 py-[7px] text-[0.75em] font-bold tracking-[1px]">{product.badge}</span>}
        <h5 className="mb-2 text-[21px]">{product.cardTitle ?? product.name}</h5>
        <p className="mb-4 text-sm text-[#806e62]">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <strong className="price text-[19px]">{product.price}</strong>
          <button className="btn-outline" onClick={() => onViewDetails(product)}>View Details</button>
        </div>
      </div>
    </article>
  )
}
