import TableauMap from './TableauMap'

const cities = [
  {
    name: 'San Francisco',
    paragraphs: [
      "San Francisco shows relatively similar average walkability scores across HOLC grades: 16.03 for A, 15.36 for B, 15.95 for C, and 15.90 for D. The results do not follow a steady increase or decrease from A to D. Instead, all four groups have comparatively high scores, with less than one index point separating the highest and lowest averages.",
      "Grade-A areas have higher average intersection-density and land-use mix ranks than grade-D areas, while grade-D areas have a higher transit-proximity rank. These differences largely offset each other, leaving grade D only 0.13 points below A. This signifies that differences in components can create similar results for walkability-redlining correlation.",
    ],
  },
  {
    name: 'San Jose',
    paragraphs: [
      "San Jose presents a different pattern. Grade-A areas have the lowest average walkability score, 14.37, while grades B, C, and D average 15.17, 15.06, and 15.15, respectively. The main contrast is between grade A and the other three groups, rather than a consistent progression across every grade.",
      "Here, employment mix and employment–household mix account for grade D's higher score relative to A. Together, these components contribute approximately 1.37 points to the difference. Grade-A areas actually have higher intersection-density and transit-proximity ranks, which offset about 0.59 points of that advantage.",
      "This finding suggests that grade-A areas' lower overall scores reflect a less diverse mixture of employment types and a lower employment–household mix, as opposed to uniformly lower connectivity or transit proximity.",
    ],
  },
  {
    name: 'Los Angeles',
    paragraphs: [
      "Los Angeles provides a useful case for closer examination because its average walkability scores increase consistently across the four grades: 11.75 for A, 13.78 for B, 14.44 for C, and 14.78 for D. Grade-D areas average approximately 3.03 points higher than grade-A areas.",
      "This pattern runs counter to our initial expectation that historically disadvantaged areas would necessarily receive lower walkability scores. However, it does not demonstrate that redlining improved neighborhoods or that grade-D areas received better pedestrian infrastructure. It establishes a descriptive difference in the features captured by EPA's index. Understanding that difference requires examining the components separately.",
      "Intersection density and transit proximity account for almost all of the Los Angeles D–A gap. The average intersection-density rank rises from 11.86 in grade-A areas to 16.32 in grade-D areas, while the transit-proximity rank rises from 11.78 to 16.39. Higher transit ranks indicate more favorable proximity, not greater distance from transit.",
      "EPA assigns one-third of the index weight to intersection density, one-third to transit proximity, and one-sixth to each of the two mix measures (United States Environmental Protection Agency). After applying these weights, intersection density contributes approximately 1.49 points, and transit proximity contributes 1.53 points, to the difference. Employment–household mix contributes about +0.17 points, while employment mix contributes about −0.17 points.",
    ],
  },
]

export default function RedliningSection() {
  return (
    <div className="redlining">
      <h3 className="sectionTitle">How Historical Redlining Correlates with the EPA Walkability Score</h3>

      <p>
        Historical housing discrimination provides an important context for examining inequalities in
        California's built environment. Research associates lower historical HOLC grades with lasting
        environmental disadvantages, including greater pollution, higher temperatures, and less vegetation
        (Estien et al.). We therefore asked whether neighborhoods assigned less favorable HOLC grades also have
        lower EPA National Walkability Index scores.
      </p>
      <p>
        Our comparison reveals a more complicated relationship. To analyze major instances of historical
        redlining, we chose to analyze San Francisco, San Jose, and Los Angeles. Across these three cities,
        historically favorable grades do not consistently correspond to higher measured walkability. These
        differences prompted us to examine the individual components of the index and consider whether access to
        destinations necessarily reflects the quality of residents' walking environments.
      </p>

      <h3 className="sectionTitle">HOLC Data Compared to Walkability Scores</h3>
      <p className="vizIntro">Use the buttons in the visualization to switch between cities.</p>
      <TableauMap
        src="https://public.tableau.com/views/RedliningViz/LA"
        title="Interactive charts of HOLC grades and walkability scores in San Francisco, San Jose, and Los Angeles"
        height={750}
      />

      {cities.map((city) => (
        <section className="cityBlock" key={city.name}>
          <h3 className="cityName">{city.name}</h3>
          {city.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </section>
      ))}

      <h3 className="sectionTitle">Interpreting the Findings</h3>
      <p>
        Our findings suggest that higher measured walkability does not necessarily indicate more equitable
        walking conditions. Research in Los Angeles shows that neighborhoods can have favorable broad
        accessibility measures while lacking supportive street-level features, including sidewalks and greenery
        (Ki and Chen). This distinction helps contextualize our Los Angeles results: higher intersection-density
        and transit-proximity ranks in grade-D areas do not establish that residents experience safer or more
        comfortable walking environments.
      </p>
      <p>
        The benefits associated with walkable environments can also vary across socioeconomic groups. Adkins et
        al. find that supportive built environments do not have equally strong relationships with physical
        activity across advantaged and disadvantaged populations. Their review reinforces the importance of
        considering residents' circumstances alongside neighborhood design.
      </p>
    </div>
  )
}