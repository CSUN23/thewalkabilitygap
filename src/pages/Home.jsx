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
              Does the history of redlining shape walkability, transportation, and health in California.
            </span>
          </p>
        </div>
      </header>

      <main>
        <WalkingPath>
          <section className="openSection">
            <div className="openText">
              <h2>Introduction</h2>
              <p>Walkability is not simply something a neighborhood has or lacks, but a relationship between infrastructure and residents. Often treated as something technical, like sidewalk or intersection placement, which does not account for the resident’s use. This project investigates what walkability actually means and how it relates to the residents it is supposed to serve in California.
                  While many factors can influence a neighborhood's walkability, we decided to explore three research questions, each corresponding to the variables history, transportation, economic status, and resident health in relation to walkability.

                  Do historically redlined cities and neighborhoods have lower walkability, or higher?

                  What health factors influence walkability in lower vs. higher socio-economic regions, and what are they caused by? 

                  How does transit access to jobs differ between low-wage and high-wage neighborhoods, and what does this suggest about who benefits most from current public transit?
                </p>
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
              <p>This project used the Environmental Protection Agency's (EPA) National Walkability Index as the foundational dataset. This index ranges from 1 to 20, with 1 indicating low walkability and 20 indicating high walkability (National Walkability Index). Using the EPA’s walkability scores as a baseline, the project then examined their relationship to other variables, such as history, transportation, economic status, and public health.</p>
              <p>We chose redlining to represent the historical variable. Redlining, a banking practice that restricted people of color from receiving mortgages by grading certain neighborhoods as hazardous or a bad investment, continued from 1934 to 1968, when it was outlawed (Lathan, Redlining). To measure redlining, we used the Home Owners Loan Corporation (HOLC) neighborhood grading system dataset, which categorized California regions from A to D. Given this historical context, we wanted to see if historical redlining continued to affect walkability scores in California and then, in turn, if walkability scores related to other variables</p>
              <p>To represent the other variables, transportation, public health, and economic status, we used distance to public transportation, obesity and physical activity rates, and the proportion of low-wage workers in each California county. For transportation and economic status, we used data from the EPA’s National Walkability Index, which measured variables such as distances to public transportation and commute distances. For the public health variables, we used data from the CDC’s Places Local Data, which included variables such as health risk behaviors and disabilities.</p>
            </div>
            <div className="openImage">
              <img
                src='epa.png'
                alt="EPA logo."
              />
              <p className="imageCredit"></p>
            </div>
          </section>
          
          <section className="mapSection">
            <h2>Explore the Map</h2>
            <p>
              <em>Hover over a county to see its walkability score, distance to the nearest
              transit stop, and share of households without a car.</em>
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