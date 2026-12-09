export default function HealthSection() {
  return (
    <div className="redlining">
      <h3 className="sectionTitle">Walkability vs. Physical Inactivity, Obesity, and Low-Wage Workers</h3>
      <figure>
        <img
          className="healthImg"
          src={`${import.meta.env.BASE_URL}health.png`}
          alt="Scatterplot of California counties comparing National Walkability Index scores with obesity, physical inactivity, and low-wage worker percentages, each with a trend line"
        />
      </figure>

      <section className="cityBlock">
        <h3 className="cityName">What the Scatterplot Shows</h3>
        <p>
          This scatterplot compares the EPA National Walkability Score by California county to the CDC's health
          data on the percentage of obese individuals and individuals who report no leisure-time physical
          activity. The obesity variable (yellow) is defined as the percentage of individuals diagnosed with
          obesity, having an r² of 0.181. The inactivity variable (green) is defined as having 0 hours of physical
          activity outside the individual's occupation and has an r² of 0.0013. The low-wage economic status
          variable (black) is defined as the percentage of workers earning $1,250 per month or less and has an r²
          of 0.409.
        </p>
      </section>

      <section className="cityBlock">
        <h3 className="cityName">What It Means</h3>
        <p>
          Economic status shows the strongest negative relationship with walkability scores, obesity shows a
          moderate negative relationship, and leisurely physical activity has almost no relationship. These
          associations suggest that obesity rates may not be associated with behavioral change, but rather that
          economic status mediates the relationship between walkability and obesity in California counties. In
          addition, it suggests that walkable infrastructure alone does not guarantee better health outcomes for
          residents; instead, it appears to depend on who can afford to live in walkable areas.
        </p>
      </section>
    </div>
  )
}