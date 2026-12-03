import { useState } from 'react'
import arrow from '../img/gallery.svg'

function Gallery({ pictures, title }) {
  const [index, setIndex] = useState(0)
  const total = pictures.length

  const nextPicture = () => {
    setIndex(index === total - 1 ? 0 : index + 1)
  }

  const previousPicture = () => {
    setIndex(index === 0 ? total - 1 : index - 1)
  }

  return (
    <div className="gallery">
      <img className="gallery_image" src={pictures[index]} alt={`${title} - photo ${index + 1}`} />
      {total > 1 && (
        <>
          <button type="button" className="gallery_arrow gallery_arrow_left" onClick={previousPicture} aria-label="Photo précédente">
            <img src={arrow} alt="" />
          </button>
          <button type="button" className="gallery_arrow gallery_arrow_right" onClick={nextPicture} aria-label="Photo suivante">
            <img src={arrow} alt="" />
          </button>
          <p className="gallery_counter">{index + 1}/{total}</p>
        </>
      )}
    </div>
  )
}

export default Gallery
