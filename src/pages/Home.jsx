import Banner from '../components/Banner'
import bannerHome from '../img/banner_home.jpg'
import logements from '../data/logements.json'
import Card from '../components/Card'

function Home() {
  return (
    <div>
      <Banner
        image={bannerHome}
        title={<>Chez vous, <span className="banner_break">partout et ailleurs</span></>}
      />
      <section className="cards">
        {logements.map((logement) => (
          <Card
            key={logement.id}
            id={logement.id}
            title={logement.title}
            cover={logement.cover}
          />
        ))}
      </section>
    </div>
  )
}

export default Home