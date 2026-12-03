import { useState } from 'react'

function Collapse({ title, children }) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleCollapse = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="collapse">
      <button type="button" onClick={toggleCollapse} className="collapse_button" aria-expanded={isOpen}>
        {title}
      </button>
      {isOpen && <div className="collapse_content">{children}</div>}
    </div>
  )
}

export default Collapse