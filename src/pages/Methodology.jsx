import {useState } from 'react'

const layers = [
  {
    name: 'Sources',
    paragraphs: [
      "Our research aims to investigate the relationship between redlining and walkability and whether they leave lingering effects on transportation and health issues among California residents. The core dataset for our project is the EPA National Walkability Index dataset, which we use to explore walkability in general and how its four components (street intersection density, proximity to transit, employment mix, and employment-household mix) vary across California neighborhoods. However, to answer our research questions, we combined the EPA National Walkability dataset with the Housing + Transportation Index, Historic Redlining Indicator, and CDC Health Behavioral Surveillance datasets. We also researched the history of redlining through government, news, and academic sources to create the timeline. ",
    ],
  },
  {
    name: 'Processing',
    paragraphs: [
      "Our data is provided by the Environmental Protection Agency, Center for Neighborhood Technology, HOLC, National Community Reinvestment Coalition (NCRC), and CDC. We first organized and cleaned all our datasets in Google Sheets, then exported them as individual CSV files so we could process them in Tableau. ",
      "The maps and charts we created in the analysis section aim to show relationships between variables and answer our research questions. For redlining, we overlaid historical HOLC boundaries on EPA census block groups and calculated area-weighted walkability averages for each grade in San Francisco, Los Angeles, and San Jose. For transit access, we averaged the data by county and shaded each county by distance from the nearest transit. We also added details like car ownership, walkability, and low-wage worker shares to the pop-up. For health, we created a scatterplot comparing each county’s average walkability score with CDC data on obesity and physical inactivity, along with the share of low-wage workers and trend lines to measure the strength of the correlation with walkability. We then published our maps on Tableau Public to embed them on our website.",
    ],
  },
  {
    name: 'Presentation',
    paragraphs: [
      "We used React + Vite to build our website using HTML, JavaScript, and CSS, and hosted it on GitHub Pages. This gives us more flexibility in deciding our website layout and structure and allows our website to remain active after the Digital Humanities 101 course ends.",
    ],
  },
]

export default function Methodology() {
  const [active, setActive] = useState(0)
  const layer = layers[active]

  return (
    <main className="page">
      <div className="teamHeader">
        <h1>Methodology</h1>
        <p>The Three Layers of Digital Humanities Projects</p>
      </div>

      <div className="layerFlow">
        {layers.map((l, i) => (
          <span key={l.name} style={{ display: 'contents' }}>
            {i > 0 && <span className="layerArrow">→</span>}
            <button
              className={`layerTab ${active === i ? 'activeLayer' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="stepNum">{i + 1}</span> {l.name}
            </button>
          </span>
        ))}
      </div>

      <section key={layer.name} className="litSection layerPanel">
        <h2><span className="stepNum">{active + 1}</span> {layer.name}</h2>
        {layer.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <div className="acknowledgements"> 
        <h1>Acknowledgements</h1>
        <div className="circle-row">
            <div className="circle">
                <span><h3>TA Sierra Talbert</h3></span>
                <span><p>Thank you so much for helping us out with this project and providing feedback on all of our assignments. We also appreciate you checking in on us every week to make sure we were on the right track. Thank you for everything. You are the best TA we could ask for!</p></span>
            </div>
            <div className="circle">
                <h3>Prof Wendy Kurtz</h3>
                <p>Thank you so much for introducing us to the world of Digital Humanities! From thinking about data, power, and silence to seeing how design shapes an argument, this class changed how we look at maps, charts, and the stories they tell . We appreciate your guidance throughout the quarter! </p>
            </div>
            <div className="circle">
                <h3>Claude</h3>
                <p>Thank you to Claude, an AI assistant, for keeping us on track, checking parts our group is lacking in and needs to improve. It also educated us on what kinds of visualization is most helpful for our project, grammar issues, and website layout ideas.</p>
            </div>
        </div>
      </div>
    </main>
  )
}