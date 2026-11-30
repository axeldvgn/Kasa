function Banner({ image, title }) {
  return (
    <section className="banner">
      <img className="banner_image" src={image} alt="" />
      {title && <span className="banner_title">{title}</span>}
    </section>
  )
}

export default Banner