import { useLayoutEffect, useRef, useState } from 'react'

export default function Bibliography() {
  const paperRef = useRef(null)
  const [height, setHeight] = useState(null)

  useLayoutEffect(() => {
    setHeight(paperRef.current.scrollHeight)
  }, [])

  return (
    <main className="page">
      <div className="scroll">
        <div className="scrollRoll"></div>

        <div
          ref={paperRef}
          className={`scrollPaper ${height ? 'unrolling' : ''}`}
          style={{ '--paper-height': `${height}px` }}
        >
          <h1 className="bibContent">Bibliography</h1>
          <div className="pdfRow">
            <a
              href={`${import.meta.env.BASE_URL}annotated_bib.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="pdfButton"
            >
              View Full Annotated Bibliography (PDF)
            </a>
          </div>

          <ul className="citations">
            <li>“1961: The Final Runs for a Longstanding, Record-Setting Mass Transit System in Southern California.” Transportation History, 9 Apr. 2025, https://transportationhistory.org/2025/04/09/1961-the-final-runs-for-a-longstanding-record-setting-mass-transit-system-in-southern-california/.</li>
            <li>“About the Index.” H+T Index, https://htaindex.cnt.org/about/. Accessed 7 Dec. 2026.</li>
            <li>Adkins, Arlie, et al. “Contextualizing Walkability: Do Relationships Between Built Environments and Walking Vary by Socioeconomic Context?” Journal of the American Planning Association, vol. 83, no. 3, July 2017, pp. 296–314, https://doi.org/10.1080/01944363.2017.1322527.</li>
            <li>“The Americans with Disabilities Act: A Brief Background.” Disability & Philanthropy Forum, https://disabilityphilanthropy.org/resource/the-americans-with-disabilities-act-a-brief-background/.</li>
            <li>Angerer, Drew. Photograph accompanying an interview with Vivek Murthy on social media. Getty Images. Time, https://time.com/6282893/surgeon-general-vivek-murthy-interview-social-media/.</li>
            <li>Brown, Jennifer Ann, et al. “Contributions and Limitations Walk Score® in the Context of Walkability: A Scoping Review.” Environment and Behavior, vol. 55, nos. 6–7, July 2023, pp. 468–519, https://doi.org/10.1177/00139165231201611.</li>
            <li>“The California Fair Housing Act [The Rumford Act] (1963–1968).” BlackPast, 5 June 2011, https://blackpast.org/african-american-history/california-fair-housing-act-rumford-act-1963-1968/.</li>
            <li>California State Water Resources Control Board. Drinking Water—Public Water System Information. Data.gov, https://catalog.data.gov/dataset/drinking-water-public-water-system-information.</li>
            <li>Calise, Tamara Vehige, et al. “Food Access and Its Relationship to Perceived Walkability, Safety, and Social Cohesion.” Health Promotion Practice, vol. 20, no. 6, Nov. 2019, pp. 858–67, https://doi.org/10.1177/1524839918778553.</li>
            <li>Carbajal, Mario A. An Evaluation of California’s Active Transportation Program with a Focus on Equity. 2026. San Diego State University, Master’s thesis. ProQuest Dissertations and Theses Global. https://www.proquest.com/openview/09cefd6e40.</li>
            <li>Carson, Jacob R., et al. “Neighborhood Walkability, Neighborhood Social Health, and Self-Selection among U.S. Adults.” Health & Place, vol. 82, article 103036, July 2023, https://doi.org/10.1016/j.healthplace.2023.103036.</li>
            <li>Centers for Disease Control and Prevention. Nutrition, Physical Activity, and Obesity—Behavioral Risk Factor Surveillance System. Data.gov, https://catalog.data.gov/dataset/nutrition-physical-activity-and-obesity-behavioral-risk-factor-surveillance-system.</li>
            <li>Centers for Disease Control and Prevention. PLACES: Local Data for Better Health. https://www.cdc.gov/places/tools/data-portal.html.</li>
            <li>Centers for Disease Control and Prevention. “PLACES Methodology.” Centers for Disease Control and Prevention, 8 Dec. 2020, https://www.cdc.gov/places/methodology/index.html. Accessed 7 Dec. 2026.</li>
            <li>Chen, Chen, et al. “The Temporal Trend and Disparity in Short-Term Health Impacts of Fine Particulate Matter in California (2006–2019).” Science of the Total Environment, vol. 954, 1 Dec. 2024, https://www.sciencedirect.com/science/article/pii/S0048969724066993.</li>
            <li>Chernobai, Ekaterina, and Zhongming Ma. “The Effect of Walkability on House Prices.” Journal of Housing Research, vol. 31, no. 1, Jan. 2022, pp. 55-73, https://doi.org/10.1080/10527001.2021.2007583.</li>
            <li>Chudyk, Anna M., et al. “Neighborhood Walkability, Physical Activity, and Walking for Transportation: A Cross-Sectional Study of Older Adults Living on Low Income.” BMC Geriatrics, vol. 17, no. 1, article 82, April 2017, https://doi.org/10.1186/s12877-017-0469-5.</li>
            <li>“Clean Air Act Requirements and History.” United States Environmental Protection Agency, https://19january2021snapshot.epa.gov/clean-air-act-overview/clean-air-act-requirements-and-history_.html.</li>
            <li>diversitydatakids.org. HOLC Neighborhood Grades for U.S. Census Tracts. 2020 census tract geography, https://www.diversitydatakids.org/download-holc-neighborhood-grades.</li>
            <li>Estien, Cesar O., et al. “Historical Redlining Is Associated with Disparities in Environmental Quality across California.” Environmental Science & Technology Letters, vol. 11, no. 2, February 2024, pp. 54–59, https://doi.org/10.1021/acs.estlett.3c00870.</li>
            <li>“Fair Housing Act.” History, Art & Archives, U.S. House of Representatives, https://history.house.gov/HistoricalHighlight/Detail/15032451325.</li>
            <li>“FAQ.” H+T Index, 2026, https://htaindex.cnt.org/faq/. Accessed 7 Dec. 2026.</li>
            <li>“Federal Housing Programs and Redlining.” Federal Reserve Bank of Chicago, https://www.chicagofed.org/research/content-areas/mobility/policy-brief-federal-housing-programs-redlining.</li>
            <li>“Federal Transit Administration Issues Guidance to Public Transportation Agencies.” U.S. Department of Transportation, https://www.transportation.gov/briefing-room/federal-transit-administration-issues-guidance-public-transportation-agencies.</li>
            <li>Gabe, Jeremy, et al. “An Analysis of U.S. Multi-Family Housing, Eco-Certifications, & Walkability.” Journal of Sustainable Real Estate, vol. 15, no. 1, Jan. 2023, https://doi.org/10.1080/19498276.2022.2162515.</li>
            <li>“The Home Owners’ Loan Corporation and the Redlining of Boyle Heights.” Jewish Histories of Boyle Heights, https://scalar.usc.edu/hc/jewish-histories-boyle-heights/the-home-owners-loan-corporation-and-the-redlining-of-boyle-heights.</li>
            <li>Home Owners’ Loan Corporation. Residential security map of Los Angeles, California. 1939. Mapping Inequality: Redlining in New Deal America, https://dsl.richmond.edu/panorama/redlining/data/CA-LosAngeles.</li>
            <li>Home Owners’ Loan Corporation. Residential security map of San Francisco, California. 1937. Mapping Inequality: Redlining in New Deal America, https://dsl.richmond.edu/panorama/redlining/map/CA/SanFrancisco/areas.</li>
            <li>Image accompanying “LA Metro Announces Changes to Bus Service. See If Your Line Is Changing.” NBC Los Angeles, https://www.nbclosangeles.com/news/local/la-metro-announces-changes-to-bus-service-see-if-your-line-is-changing/3437300/.</li>
            <li>Image from the Pacific Electric collection. Southern California Railway Museum, https://socalrailway.org/collections/pacific-electric/.</li>
            <li>Image in the Stanford Digital Repository. Stanford Libraries, https://purl.stanford.edu/pc204zy5923.</li>
            <li>“Interstate Highway System.” Dwight D. Eisenhower Presidential Library, https://www.eisenhowerlibrary.gov/research/online-documents/interstate-highway-system.</li>
            <li>Jeffrey, Dana, et al. “Using Walkability Measures to Identify Train Stations with the Potential to Become Transit Oriented Developments Located in Walkable Neighbourhoods.” Journal of Transport Geography, vol. 76, April 2019, pp. 221–31, https://doi.org/10.1016/j.jtrangeo.2019.03.009.</li>
            <li>Ki, Donghwan, and Zhenhua Chen. “Walkability Inequity in Los Angeles: Uncovering the Overlooked Role of Micro-Level Features.” Transportation Research. Part D, Transport and Environment, vol. 122, article 103888, September 2023, https://doi.org/10.1016/j.trd.2023.103888.</li>
            <li>Kwon, Kihyun, et al. “Influence of Neighborhood Walkability on Older Adults’ Walking Trips: Does Income Matter?” Travel Behaviour and Society, vol. 38, Jan. 2025, https://www.sciencedirect.com/science/article/pii/S2214367X24001753.</li>
            <li>Mitsova, Diana, et al. “Summer Heat, Historic Redlining, and Neighborhood Walking among Older Adults: 2017 National Household Travel Survey.” Journal of Urban Health, vol. 101, 2024, pp. 1178–87, https://doi.org/10.1007/s11524-024-00892-6.</li>
            <li>Mullen, Haley, and Kathleen Stewart. “Assessing the Legacy of Redlining on Spatial Inequities in Social and Environmental Determinants of Health.” Applied Geography, vol. 179, 2025, article 103637, https://doi.org/10.1016/j.apgeog.2025.103637.</li>
            <li>Noelke, Clemens, et al. “Mapping Redlining Grades to Today’s Neighborhoods.” diversitydatakids.org, 31 May 2022, https://www.diversitydatakids.org/research-library/blog/mapping-redlining-grades-todays-neighborhoods. Accessed 7 Dec. 2026.</li>
            <li>Paul, Julene, and Brian D. Taylor. “Who Lives in Transit-Friendly Neighborhoods? An Analysis of California Neighborhoods over Time.” Transportation Research Interdisciplinary Perspectives, vol. 10, article 100341, June 2021, https://doi.org/10.1016/j.trip.2021.100341.</li>
            <li>Photograph, item 23927. Tessa Digital Collections of the Los Angeles Public Library, https://tessa2.lapl.org/digital/collection/photos/id/23927/rec/25.</li>
            <li>Reynaga, Daniel. Traffic on the Freeway in Downtown Los Angeles. Pexels, 4 Jan. 2024, https://www.pexels.com/photo/traffic-on-the-freeway-in-downtown-los-angeles-197233361/. Accessed 30 Nov. 2026.</li>
            <li>“Senate Bill 1 (SB 1).” California Transportation Commission, https://catc.ca.gov/programs/sb1.</li>
            <li>“Set Freeway Opening.” Tessa Digital Collections of the Los Angeles Public Library, 1960, https://tessa2.lapl.org/digital/collection/photos/id/126857/rec/2/. Accessed 30 Nov. 2026.</li>
            <li>“Shelley v. Kraemer.” Housing Affordability Institute, https://www.housingaffordabilityinstitute.org/policy-center/shelley-v-kraemer/.</li>
            <li>“Surgeon General: Step It Up, Make Walking a National Health Priority.” CBS News, https://www.cbsnews.com/news/surgeon-general-step-it-up-make-walking-a-national-health-priority/.</li>
            <li>Swope, Carolyn B., et al. “The Relationship of Historical Redlining with Present-Day Neighborhood Environmental and Health Outcomes: A Scoping Review and Conceptual Model.” Journal of Urban Health, vol. 99, no. 6, December 2022, pp. 959–83, https://doi.org/10.1007/s11524-022-00665-z.</li>
            <li>U.S. Department of Health and Human Services. Step It Up! The Surgeon General’s Call to Action to Promote Walking and Walkable Communities, 2015, https://www.hhs.gov/sites/default/files/call-to-action-walking-and-walkable-communites.pdf.</li>
            <li>United States Census Bureau. 2018 TIGER/Line Shapefiles: Census Block Groups. 2018, https://www.census.gov/cgi-bin/geo/shapefiles/index.php?year=2018&layergroup=Block+Groups.</li>
            <li>United States Environmental Protection Agency. National Walkability Index Methodology and User Guide. June 2021, pp. 1–14, https://www.epa.gov/sites/default/files/2021-06/documents/national_walkability_index_methodology_and_user_guide_june2021.pdf. Accessed 7 Dec. 2026.</li>
            <li>Won, Jaewoong, et al. “Are Walkable Neighborhoods More Resilient to the Foreclosure Spillover Effects?” Journal of Planning Education and Research, vol. 38, no. 4, Apr. 2017, pp. 463-76, https://doi.org/10.1177/0739456x17702443.</li>
          </ul>
        </div>

        <div className={`scrollRoll ${height ? 'spinning' : ''}`}></div>
      </div>
    </main>
  )
}