import { useState } from 'react'
import RedliningSection from '../components/RedliningSection'
import TransitSection from '../components/TransitSection'
import HealthSection from '../components/HealthSection'

const questions = [
  {
    id: 'q1',
    short: 'Redlining',
    question: 'Do historically redlined cities and neighborhoods have lower walkability, or higher?',
    findings: [
      'San Francisco: all four grades score about the same, between 15.4 and 16.0 out of 20.',
      'San Jose: grade A scores the lowest (14.4), while B, C, and D are all around 15.1.',
      'Los Angeles: scores rise steadily from A (11.8) to D (14.8), the opposite of what we expected.',
    ],
    takeaway: 'Redlined neighborhoods do not score lower on the EPA index, and in Los Angeles they score higher, because they tend to be denser and closer to transit. But the index does not measure sidewalks, shade, pollution, or safety.',
  },
  {
    id: 'q2',
    short: 'Transit access',
    question: 'How does transit access to jobs differ between low-wage and high-wage neighborhoods, and what does this suggest about who benefits most from current public transit?',
    findings: [
      'San Francisco (0.17 miles), Alameda (0.23), and Los Angeles (0.25) have the closest transit stops.',
      'Counties with the most low-wage workers (27.7%) are 0.37 miles from a stop on average.',
      'Low-wage counties score 8.2 out of 20 on walkability, compared with 11.7 in higher-wage counties.',
    ],
    takeaway: 'Public transit in California works best for those that already live in urban, well-off areas. Low-wage workers and those in rural areas live farther from transit and in less walkable places, so they must rely on cars.',
  },
  {
    id: 'q3',
    short: 'Health & environment',
    question: "What health factors influence walkability in lower vs. higher socio-economic regions, and what are they caused by?",
    findings: [
      'Walkability has a moderate negative relationship with the share of low-wage workers (r² = 0.409).',
      'Walkability has a weak negative relationship with obesity (r² = 0.181).',
      'Walkability has almost no relationship with physical inactivity (r² = 0.0013).',
    ],
    takeaway: 'Living in a more walkable county does not mean residents are more physically active. Economic status is more closely tied to walkability than health behaviors are.',
  },
  {
    id: 'q4',
    short: 'Conclusion',
    question: "Conclusion",
    text: 'Walkability is more than a measure of urban infrastructure, sidewalk access, and intersections. Using the EPA’s National Walkability Index, we answered our three research questions; we found that historical neighborhood redlining, socioeconomic status, and public transportation accessibility all relate to walkability in ways more complex than the data can capture. While we questioned whether the HOLC’s neighborhood grading impacted major cities in California- San Francisco, Los Angeles, and San Jose- we ultimately found inconsistent results with its relationship to modern-day walkability scores. This leads us to question what factors truly drive score variation across California. To answer the other two research questions on public transportation and physical health, we found socioeconomic status to be a possible mediating variable. While historical redlining and unequal investment might shape neighborhood conditions today, socioeconomic and environmental disparities have a greater influence on whether residents benefit from walkable environments. In addition, urban communities generally have greater access to public transportation, employment opportunities, and community amenities, while rural and geographically isolated communities face greater barriers to access. Our project demonstrates the importance of approaching numerical values with a humanistic perspective to understand the historical and social contexts behind the data. Ultimately, the question is not simply how walkable a neighborhood is, but who benefits from walkability and who is left behind.',
  },
]

const sections = {
  q1: <RedliningSection />,
  q2: <TransitSection />,
  q3: <HealthSection />,
}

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
                {/* <section className="litSection">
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
                </section> */}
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
                    {q.id !== 'q4' && <span className="qLabel">Question {active + 1}</span>}
                    <h2>{q.question}</h2>

                    {q.id === 'q4' ? (
                        <p className="conclusionText">{q.text}</p>
                    ) : (
                        <div className="qFindings qSummary">
                            <div>
                                <h3>What we found</h3>
                                <ul>
                                    {q.findings.map((f, i) => <li key={i}>{f}</li>)}
                                </ul>
                            </div>
                            <div className="qTakeaway">
                                <strong>Key takeaway</strong>
                                <p>{q.takeaway}</p>
                            </div>
                        </div>
                    )}
                    {sections[q.id]}
                </section>
            </main>
        </>
    )
}