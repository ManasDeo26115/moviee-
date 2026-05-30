function Section({ kicker, title, subtitle, children }) {
  return (
    <section className="movie-section">
      <div className="section-heading">
        {kicker && <p className="eyebrow">{kicker}</p>}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

export default Section
