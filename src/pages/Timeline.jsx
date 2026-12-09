import { useEffect, useRef, useState } from 'react'

const events = [
  {
    year: '1933',
    title: 'HOLC Founded',
    text: "In 1933, the Home Owners' Loan Corporation (HOLC) was founded. Nationally, it used government bonds to buy mortgages from banks, then used an A-to-D grading system to categorize neighborhoods as worthy investments.",
    image: 'holc.jpg',
    alt: "1939 HOLC security map of Los Angeles and vicinity, color-coded by neighborhood grade: green for 'best,' blue for 'still desirable,' yellow for 'definitely declining,' and red for 'hazardous.'",
    credit: '',
  },
  {
    year: '1934',
    title: 'National Housing Act',
    text: 'The Federal Housing Administration, created by the National Housing Act, used ratings like the ones on this map to decide which home loans it would insure. Redlined areas were cut off from mortgages.',
    image: 'sf.png',
    alt: '1937 HOLC residential security map of San Francisco, with neighborhoods shaded green, blue, yellow, and red by investment grade, and a street index listed alongside the map.',
    credit: '',
  },
  {
    year: '1948',
    title: 'Shelley v. Kraemer',
    text: 'In 1948, the Supreme Court ruled 6-0 that racially restrictive covenants could not be legally enforced. Racist covenants were one of the main tools used for racial exclusion in neighborhoods.',
    image: 'shelley.jpg',
    alt: 'Black-and-white portrait of a Black father, mother, and two young children sitting together on the front steps of a house.',
    credit: '',
  },
  {
    year: '1956',
    title: 'Federal-Aid Highway Act',
    text: 'The Federal-Aid Highway Act of 1956 allowed for infrastructure to be built to accommodate the increasing number of automobiles on public roads, forcing people in less walkable neighborhoods to likely depend on automobiles to access jobs. Most of it is still used and funded by taxes today.',
    image: 'fed_aid_highway.jpg',
    alt: 'Black-and-white photo of five men in suits standing beside a car on an unpaved road under a highway distance sign reading Tampa Ave, Winnetka Ave, and Canoga Ave, marking a 1950s-60s Los Angeles-area freeway construction site.',
    credit: '',
  },
  {
    year: '1961',
    title: 'Dismantling of Red Car System',
    text: 'This map depicts how far the Red Car network reached across Southern California before its passenger lines were shut down, with the last one closing in 1961.',
    image: 'redcar.jpg',
    alt: "Vintage route map titled 'Lines of the Pacific Electric Railway in Southern California,' showing an extensive network of streetcar lines branching across the Los Angeles region to the Pacific coastline.",
    credit: '',
  },
  {
    year: '1964–1968',
    title: 'Fair Housing Act',
    text: "Californians protested Proposition 14 in 1964, a ballot measure backed by the state's real estate industry to repeal the Rumford Fair Housing Act. Voters passed it, but courts later struck it down. In 1968, the federal Fair Housing Act banned racial discrimination in housing nationwide.",
    image: 'fairhousing.jpg',
    alt: '',
    credit: '',
  },
  {
    year: '1970',
    title: 'Clean Air Act Amendments',
    text: 'Smog this thick over Los Angeles helped push Congress to pass the 1970 Clean Air Act Amendments, which set national air quality standards.',
    image: 'cleanair.jpg',
    alt: 'Black-and-white aerial photo of downtown Los Angeles skyscrapers partially obscured by a thick layer of smog, with hillside homes in the foreground.',
    credit: '',
  },
  {
    year: '1990',
    title: 'Americans with Disabilities Act',
    text: "The wheelchair-access symbol by the door reflects the ADA's requirement that public transit be accessible to people with disabilities.",
    image: 'awd.png',
    alt: 'Orange and gray LA Metro Local bus parked on a city street, with a wheelchair-accessibility symbol displayed near its front door, historic brick buildings in the background.',
    credit: '',
  },
  {
    year: '2015',
    title: "U.S. Surgeon General's Call to Action on Walking",
    text: 'In 2015, the U.S. Surgeon General, Dr. Vivek Murthy, released a call to action to promote walking and walkable communities, stating that at least 22 minutes of brisk walking a day can prevent serious health problems.',
    image: 'murthy.jpg',
    alt: "U.S. Surgeon General Dr. Vivek Murthy speaking at a podium in naval dress uniform, gesturing with both hands, in front of a blue backdrop reading 'The United States.'",
    credit: '',
  },
  {
    year: '2017',
    title: 'California SB 1',
    text: "California's SB 1 (2017) raised gas taxes and vehicle fees to fund road repairs, as well as transit, walking, and biking projects across the state.",
    image: 'sb.jpg',
    alt: 'Daytime photo of a Los Angeles freeway overpass with heavy car traffic, the downtown skyline visible behind it under a clear blue sky.',
    credit: '',
  },
]

function TimelineItem({ event, side }) {
    const ref = useRef(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const el = ref.current 
        const observer = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersection) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.2 }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
    <li ref={ref} className={`tlItem ${side} ${visible ? 'tlShow' : ''}`}>
      <span className="tlDot" />
      <div className="tlCard">
        {event.image && (
            <figure className="tlImage">
                <div className="tlImgWrap">
                <img src={`${import.meta.env.BASE_URL}timeline/${event.image}`} alt={event.alt} />
                </div>
                <figcaption>
                <span className="tlAlt" aria-hidden="true">{event.alt}</span>
                {event.credit && <span className="imageCredit">{event.credit}</span>}
                </figcaption>
             </figure>
        )}
        <div className="tlText">
          <span className="tlYear">{event.year}</span>
          <h3>{event.title}</h3>
          <p>{event.text}</p>
        </div>
      </div>
    </li>
  )
}


export default function Timeline() {
  return (
    <main className="page">
      <div className="teamHeader">
        <h1>Timeline</h1>
        <p>A century of redlining, transportation, and walkability</p>
      </div>

      <ol className="timeline">
        {events.map((e, i) => (
          <TimelineItem
            key={e.year + e.title}
            event={e}
            side={i % 2 === 0 ? 'tlLeft' : 'tlRight'}
          />
        ))}
      </ol>
    </main>
  )
}