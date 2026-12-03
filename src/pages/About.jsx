import Banner from '../components/Banner'
import bannerAbout from '../img/banner_about.jpg'
import Collapse from '../components/Collapse'
import about from '../data/about.json'

function About() {
  return (
    <section className="about">
      <Banner image={bannerAbout} />
      {about.map((item) => (
        <Collapse key={item.title} title={item.title}>
          <p>{item.content}</p>
        </Collapse>
      ))}
    </section>
  )
}

export default About