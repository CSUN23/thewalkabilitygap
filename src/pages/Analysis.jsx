import { useState } from 'react'
import TableauMap from '../components/TableauMap'

const questions = [
  {
    id: 'q1',
    short: 'Redlining',
    question: 'Do neighborhoods that received lower HOLC grades (C and D) in the 1930s have lower walkability scores today than neighborhoods graded A and B?',
    findings: ['[Finding 1]', '[Finding 2]', '[Finding 3]'],
    takeaway: '[One sentence answering the question.]',
  },
  {
    id: 'q2',
    short: 'Transit access',
    question: 'Do lower-walkability counties have access to other transportation modes?',
    findings: [
      'Transit access in California is uneven: the average distance to the nearest transit stop ranges from about 0.17 to 0.70 miles by county.',
      'Coastal counties such as San Francisco and Los Angeles are closest to transit.',
      'Inland counties near the Sierra Nevada are much farther from transit stops.',
      'San Bernardino County averages 0.36 miles to the nearest stop, with a walkability score of 11.19 out of 20 and 5.2% of households without a car.',
    ],
    tableau: 'https://public.tableau.com/views/Book2_17962893187640/TransitAccessMap',
    tableauTitle: 'Interactive map of transit access and car-free households by California county',
    takeaway: 'Less walkable, more rural counties also tend to be farther from transit, leaving households without cars with fewer ways to get around.',
  },
  {
    id: 'q3',
    short: 'Health & environment',
    question: "How are walkability levels related to residents' health and environmental conditions, such as air pollution, in California neighborhoods?",
    image: 'health_analysis.png',
    imageAlt: 'Map of California counties shaded by EPA walkability score, with figures colored by average obesity rate',
    findings: ['[Finding 1]', '[Finding 2]'],
    takeaway: '[One sentence answering the question.]',
  },
]

export default function Analysis() {
    const [active, setActive] = useState(0) 
    const q = questions[active]
    return(
        <>
            <header className="bg_analysis">
                <div className="bgContent">
                    <h1>Analysis</h1>
                </div>
            </header>
            <main className="analysisPage">
                <section className="litSection">
                    <h2>What Research Says</h2>
                    <p>
                        {"Existing research examines neighborhood walkability through economic, transportation, and health lenses. From an economic perspective, scholars have explored how historical redlining and socioeconomic inequality continue to shape neighborhood conditions. Estien and others (Estien et al.) found that historically redlined neighborhoods in California experience greater environmental disadvantages, while Paul and Taylor (Paul and Taylor) demonstrated that disadvantaged populations have become less represented in transit-friendly neighborhoods over time. Regarding transportation, research suggests that walkable neighborhoods generally provide better access to employment, grocery stores, public transit, and community amenities (Calise et al. ; Jeffrey et al.). However, Ki and Chen (Ki and Chen) argue that traditional walkability measures often overlook street-level conditions, meaning that higher walkability scores do not necessarily guarantee equitable accessibility."}
                    </p>
                    <p>
                        {"Beyond accessibility, walkability also has implications for health. Researchers generally agree that walkability can encourage physical activity and contribute to better health outcomes, particularly among older adults. Nevertheless, findings remain inconsistent. While Kwon (Kwon et al.) identified a positive relationship between neighborhood walkability and walking frequency among older adults, Chudyk and others (Chudyk et al.) found only a weak association, suggesting that age, health conditions, and car ownership also influence walking behavior. Furthermore, Swope (Swope et al.) highlights the lasting connections between historical redlining and health inequalities. Although existing studies have examined these economic, transportation, and health factors individually, questions remain about how they intersect to shape walkability across California communities."}
                    </p>
                    <p className="litGoal">
                        Our research aims to address this gap by using the EPA National Walkability
                        Index to explore relationships between neighborhood walkability, socioeconomic
                        conditions, transportation accessibility, and health-related inequalities.
                    </p>
                </section>
                <div className="qRow">
                    {questions.map((item, i) => (
                        <button
                        key={item.id}
                        className={`qBox ${active === i ? 'activeBox' : ''}`}
                        onClick={() => setActive(i)}
                        >
                        {item.short}
                        </button>
                    ))}
                </div>

                <section key={q.id} className="qPanel">
                    <span className="qLabel">Question {active + 1}</span>
                    <h2>{q.question}</h2>

                    <div className="qGrid">
                        <div className="qViz">
                            {q.tableau ? (
                                <TableauMap src={q.tableau} title={q.tableauTitle} />
                            ) : q.image ? (
                                <figure>
                                <img
                                    src={`${import.meta.env.BASE_URL}${q.image}`}
                                    alt={q.imageAlt}
                                />
                                <figcaption className="imageCredit">{q.credit}</figcaption>
                                </figure>
                            ) : (
                                <p>[Map coming soon]</p>
                            )}
                        </div>
                        <div className="qFindings">
                        <h3>What we found</h3>
                        <ul>
                            {q.findings.map((f, i) => <li key={i}>{f}</li>)}
                        </ul>

                        <div className="qTakeaway">
                            <strong>Key takeaway</strong>
                            <p>{q.takeaway}</p>
                        </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}