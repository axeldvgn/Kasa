function Banner({ image, title }) {
  return (
    <div className="banner">
      <img className="banner_image" src={image} alt="" />
      {title && <span className="banner_title">{title}</span>}
    </div>
  )
}

export default Banner