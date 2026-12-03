import WalkingPath from '../components/WalkingPath'
import TableauMap from '../components/TableauMap'

export default function Home() {
  return (
    <>
      <header className="bg">
        <div className="bgContent">
          <h1>The Walkability Gap</h1>
          <p>
            <span className="highlighted">
              How the history of redlining still shapes walkability, transportation, and health in California.
            </span>
          </p>
        </div>
      </header>

      <main>
        <WalkingPath>
          <section className="openSection">
            <div className="openText">
              <h2>Historical Context</h2>
              <p>Redlining, a banking practice that restricted people of color from receiving mortgages by grading certain neighborhoods as hazardous or a bad investment, continued from 1934 to 1968, when it was outlawed (Lathan, Redlining). Though it has been over 50 years since the racist practice was deemed illegal, the effects of its infrastructure continue to affect residents to this day. Given this historical context, we wanted to see how historical redlining continued to affect walkability scores in California and how walkability levels related to other variables such as transportation, economics, and public health.</p>
            </div>
            <div className="openImage">
              <img
                src='hiscon.jpg'
                alt="Traffic on the Freeway in Downtown Los Angeles Free Stock Photo (Reynaga, Pexels)."
              />
              <p className="imageCredit">Traffic on the Freeway in Downtown Los Angeles Free Stock Photo (Reynaga, Pexels).</p>
            </div>
          </section>

          <section className="openSection">
            <div className="openText">
              <h2>Why we chose this topic</h2>
              <p>As students living in Los Angeles, a city known for its car culture, our team wanted to investigate how walkability levels in California affect residents. After thorough research, we found that walkability levels were shaped by the history of redlining and continue to affect transportation, economic variables, and residents' health. </p>
            </div>
            <div className="openImage">
              <img
                src='intro.jpg'
                alt='"Set Freeway Opening," 1960 (Los Angeles Public Library)'
              />
              <p className="imageCredit">"Set Freeway Opening," 1960 (Los Angeles Public Library)</p>
            </div>
          </section>
          <section className="openSection">
            <div className="openText">
              <h2>Our Data</h2>
              <p>To measure the walkability levels, we relied on the United States Environmental Protection Agency's (EPA) National Walkability Index. This index ranges from 1 to 20, with 1 indicating low walkability and 20 indicating high walkability (National Walkability Index). To measure redlining, we used the Home Owners Loan Corporation (HOLC) neighborhood grading system dataset, which categorized California regions from A to D, with A being the ‘best’ neighborhood to lend to and D being a ‘hazardous’ neighborhood to lend to (Home Owners Loan Corporation). In addition, we also used government-funded datasets that include information on neighborhood economics, transportation, and health.</p>
              <p>We chose these datasets because they came from the government, a credible source, and included geographic data we could compare with California regions. This is important to our project because we needed to visualize how, within one state, neighborhood walkability can vary based on historical precedent that has affected infrastructure funding today and how it continues to affect generations of people.</p>
            </div>
          </section>
          <section className="mapSection">
            <h2>Explore the Map</h2>
            <p>
              Hover over a county to see its walkability score, distance to the nearest
              transit stop, and share of households without a car.
            </p>
            <TableauMap
              src="https://public.tableau.com/shared/K4RHFBMP7"
              title="Interactive map of walkability and distance to transit in California"
            />
          </section>
          <section className="litSection">
            <h2>Why It Matters</h2>
            <p>
              Our team chose to analyze walkability in California and how this connects to
              redlining and public health. Our goal is to find out whether the HOLC grades
              given to neighborhoods in the 1930s still match how walkable those regions are
              today, and how walkability relates to residents' economic conditions, access to
              transportation, and health. From our literature review, researchers have for the
              most part examined these factors individually; our project aims to put them
              together using one consistent measure, which is the EPA National Walkability
              Index across California. This allows us to reveal how a neighborhood's history,
              infrastructure, and residents' well-being all intersect.
            </p>

            <p className="pullQuote">
              Walkability is not simply a neutral feature of a city, but rather a result of
              policy decisions about which neighborhoods are worth investing in.
            </p>

            <p>
              This connects our project to larger questions relating to environmental justice
              and urban planning. If the effects of redlining are still built into sidewalks,
              streets, and public transit access, then fixing the inequalities in today's world
              requires looking at where infrastructure funding has been allocated in the past.
              As seen in our literature review, Ki and Chen convey that walkability scores do
              not necessarily display equitable access. Because of this, we treat the index as
              a starting point for asking who benefits from walkable neighborhoods, instead of
              the final conclusion. Ultimately, our team aims to highlight that where people
              live and the history behind these areas impact how easily they can get to work
              every day, buy groceries, and maintain a healthy lifestyle.
            </p>
          </section>
        </WalkingPath>
      </main>
    </>
  )
}