import { showcase } from '../data/products'

export default function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-tan">
      <div className="wrap">
        <div className="heading">
          <span className="label">A LITTLE SOMETHING SWEET</span>
          <h2>Our Gallery</h2>
          <p>A closer look at our delicious creations.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {showcase.map((src, i) => (
            <img key={src} src={src} alt={`Pastry showcase ${i + 1}`} className="h-[180px] w-full rounded-xl object-cover transition duration-300 hover:scale-[1.03] md:h-[250px]" />
          ))}
        </div>
      </div>
    </section>
  )
}
