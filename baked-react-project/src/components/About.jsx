export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <img src="/images/showcase5.jpg" alt="Our delicious pastries" className="block h-[300px] w-full rounded-2xl object-cover shadow-sm md:h-[420px]" />
        <div className="[&_p]:mb-[18px] [&_p]:leading-[1.9] [&_p]:text-[#76645a]">
          <span className="label">GET TO KNOW US</span>
          <h2 className="big-h2">Something Sweet<br />for Every Moment.</h2>
          <p>Welcome to bake'd! We are a pastry business dedicated to bringing delightful treats to every occasion. Discover our selection of delicious products made for sharing and enjoying.</p>
          <p>Whether you're celebrating a special day or simply craving something sweet, we have something for you.</p>
          <a href="#menu" className="btn-main">Discover Our Menu</a>
        </div>
      </div>
    </section>
  )
}
