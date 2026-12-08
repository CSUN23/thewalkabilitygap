import TableauMap from './TableauMap'

export default function TransitSection() {
  return (
    <div className="redlining">
      <h3 className="sectionTitle">Transit Access, Car Ownership, and Low-Wage Workers by County</h3>
      <p className="vizIntro">
        <em>Hover over the map to view how far residents are from transit, how many households go without cars, and
        what share of workers earn low wages.</em>
      </p>

      <div className="cityRow">
        <TableauMap
          src="https://public.tableau.com/views/DGTHUM_17964274816480/TransitDashboard"
          title="Interactive map of distance to transit, car-free households, and low-wage workers by California county"
        />
        <div>
          <h3 className="cityName">Who Has the Best Access</h3>
          <p>
            The map shows that the more urban and high-income counties are more likely to have better
            access to transit stops. San Francisco has the best access to transit stops, with the average stop
            just 0.17 miles away, followed by Alameda (0.23 miles), and Los Angeles (0.25 miles). While these
            high-income counties have better transit access, lower-income counties do not have equal access to
            transit. The counties with the most low-wage workers (27.7%) have an average distance to a transit
            stop of 0.37 miles.
          </p>
        </div>
      </div>

      <section className="cityBlock">
        <h3 className="cityName">Walkability in Low-Wage Counties</h3>
        <p>
          The walkability index of low-wage counties have an average score of 8.2 out of 20, compared to 11.7 in higher-wage counties. This means fewer sidewalks and more spread-out
          stores, homes, and jobs across the county. Furthermore, some places barely have any transit. In rural
          counties such as Mariposa, Inyo, and Tulare, the nearest transit stop is on average more than half a
          mile away.
        </p>
      </section>
    </div>
  )
}