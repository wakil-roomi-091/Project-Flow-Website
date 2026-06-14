const LogoMarquee = () => {
  const logos = [
    { name: 'MongoDB', color: '#47A248' },
    { name: 'Express', color: '#ffffff' },
    { name: 'React', color: '#61DAFB' },
    { name: 'Node.js', color: '#339933' },
    { name: 'Tailwind', color: '#06B6D4' },
    { name: 'Framer Motion', color: '#0055FF' },
    { name: 'JWT', color: '#ffffff' },
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Double the logos for seamless loop */}
        {[...logos, ...logos].map((logo, idx) => (
          <div key={idx} className="mx-12 inline-block">
            <span
              className="text-2xl md:text-3xl font-bold transition-all duration-300 hover:scale-110 inline-block"
              style={{ color: logo.color }}
            >
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default LogoMarquee