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

          <ul className="citations">
            <li>Calise, Tamara Vehige, et al. “Food Access and Its Relationship to Perceived Walkability, Safety, and Social Cohesion.” Health Promotion Practice, vol. 20, no. 6, Nov. 2019, pp. 858–67, https://doi.org/10.1177/1524839918778553.</li>
            <li>Mitsova, Diana, et al. “Summer Heat, Historic Redlining, and Neighborhood Walking among Older Adults: 2017 National Household Travel Survey.” Journal of Urban Health, vol. 101, 2024, pp. 1178–87, https://doi.org/10.1007/s11524-024-00892-6.</li>
            <li>Mullen, Haley, and Kathleen Stewart. “Assessing the Legacy of Redlining on Spatial Inequities in Social and Environmental Determinants of Health.” Applied Geography, vol. 179, 2025, article 103637, https://doi.org/10.1016/j.apgeog.2025.103637.</li>
            <li>Estien, Cesar O., et al. “Historical Redlining Is Associated with Disparities in Environmental Quality across California.” Environmental Science & Technology Letters, vol. 11, no. 2, 2024, pp. 54–59, https://doi.org/10.1021/acs.estlett.3c00870.</li>
            <li>Ki, Donghwan, and Zhenhua Chen. “Walkability Inequity in Los Angeles: Uncovering the Overlooked Role of Micro-Level Features.” Transportation Research Part D: Transport and Environment, vol. 122, 2023, article 103888, https://doi.org/10.1016/j.trd.2023.103888.</li>
            <li>Paul, Julene, and Brian D. Taylor. “Who Lives in Transit-Friendly Neighborhoods? An Analysis of California Neighborhoods over Time.” Transportation Research Interdisciplinary Perspectives, vol. 10, 2021, article 100341, https://doi.org/10.1016/j.trip.2021.100341.</li>
            <li>Won, Jaewoong, et al. “Are Walkable Neighborhoods More Resilient to the Foreclosure Spillover Effects?” Journal of Planning Education and Research, vol. 38, no. 4, Apr. 2017, pp. 463-76, https://doi.org/10.1177/0739456x17702443</li>
            <li>Gabe, Jeremy, et al. “An Analysis of U.S. Multi-Family Housing, Eco-Certifications, & Walkability.” Journal of Sustainable Real Estate, vol. 15, no. 1, Jan. 2023, https://doi.org/10.1080/19498276.2022.2162515</li>
            <li>Chernobai, Ekaterina, and Zhongming Ma. “The Effect of Walkability on House Prices.” Journal of Housing Research, vol. 31, no. 1, Informa UK Limited, Jan. 2022, pp. 55-73, https://doi.org/10.1080/10527001.2021.2007583</li>
            <li>Swope, Carolyn B., et al. “The Relationship of Historical Redlining with Present-Day Neighborhood Environmental and Health Outcomes: A Scoping Review and Conceptual Model.” Journal of Urban Health [NEW YORK], vol. 99, no. 6, December 2022, pp. 959–83, https://doi.org/10.1007/s11524-022-00665-z.</li>
            <li>.Jeffrey, Dana, et al. “Using Walkability Measures to Identify Train Stations with the Potential to Become Transit Oriented Developments Located in Walkable Neighbourhoods.” Journal of Transport Geography [London], vol. 76, April 2019, pp. 221–31, https://doi.org/10.1016/j.jtrangeo.2019.03.009.</li>
            <li>Chudyk, Anna M., et al. “Neighborhood Walkability, Physical Activity, and Walking for Transportation: A Cross-Sectional Study of Older Adults Living on Low Income.” BMC Geriatrics [London], vol. 17, no. 1, no. 82, April 2017, https://doi.org/10.1186/s12877-017-0469-5.</li>
            <li>Carbajal, Mario A. An Evaluation of California’s Active Transportation Program with a Focus on Equity. 2026. San Diego State University, Master’s thesis. ProQuest Dissertations and Theses Global. https://www.proquest.com/openview/09cefd6e40</li>
            <li>Chen, Chen, et al. “The Temporal Trend and Disparity in Short-Term Health Impacts of Fine Particulate Matter in California (2006–2019).” Science of the Total Environment, vol. 954, 1 Dec. 2024. sciencedirect.com/science/article/pii/S0048969724066993</li>
            <li>Kwon, Kihyun, et al. “Influence of Neighborhood Walkability on Older Adults’  Walking Trips: Does Income Matter?” Travel Behaviour and Society, vol. 38, Jan. 2025. https://www.sciencedirect.com/science/article/pii/S2214367X24001753</li>
            <li>Carson, Jacob R., et al. “Neighborhood Walkability, Neighborhood Social Health, and Self-Selection among U.S. Adults.” Health & Place [London], vol. 82, no. 103036, July 2023, https://doi.org/10.1016/j.healthplace.2023.103036.</li>
            <li>Adkins, Arlie, et al. “Contextualizing Walkability: Do Relationships Between Built Environments and Walking Vary by Socioeconomic Context?” Journal of the American Planning Association [ABINGDON], vol. 83, no. 3, July 2017, pp. 296–314, https://doi.org/10.1080/01944363.2017.1322527.</li>
            <li>Brown, Jennifer Ann, et al. “Contributions and Limitations Walk Score® in the Context of Walkability: A Scoping Review.” Environment and Behavior [Los Angeles, CA], vol. 55, nos. 6–7, July 2023, pp. 468–519, https://doi.org/10.1177/00139165231201611.</li>
            <li>"Aeriel View of Sacramento, Including California State Capitol Building, Capitol Park, and Southern Pacific Rail Yard." Sacramento Room Digital Collection, 1927, https://sacroom.contentdm.oclc.org/digital/collection/p15248coll1/id/1055. Accessed 20 Nov. 2026.</li>
            <li>Chen, Amber X. "LA Metro Announces Changes to Bus Service. See If Your Line Is Changing." NBC Los Angeles, NBC Southern California, 14 June 2024, https://www.nbclosangeles.com/news/local/la-metro-announces-changes-to-bus-service-see-if-your-line-is-changing/3437300/. Accessed 30 Nov. 2026.</li>
            <li>"Eagle Rock Panorama, Looking North." Https://Tessa2.Lapl.Org/Digital/Collection/Photos/Id/114617/Rec/65, tessa2.lapl.org/digital/collection/photos/id/114617/rec/65. Accessed 18 Nov. 2026.</li>
            <li>Gunasekara, Sara. "Sacramento Aerial View From Sixty Years Ago." UC Davis Library, 14 Jan. 2013, https://library.ucdavis.edu/news/sacramento-aerial-view-from-sixty-years-ago/. Accessed 20 Nov. 2026.</li>
            <li>"1931 Aerial View of Streetcars Operating in North Park | City of San Diego Official Website." Sandiego.Gov, www.sandiego.gov/digital-archives-photos/1931-aerial-view-streetcars-operating-north-park. Accessed 30 Nov. 2026.</li>
            <li>"120 Years: SFTMA Photo Archive 1903-2023." Sfmta, 27. Feb. 2024, www.sfmta.com/120-years-sfmta-photo-archive-1903-2023. Accessed 30 Nov. 2026.</li>
            <li>Opening of Municipal Railway, San Francisco, 1912. Imgix.Net, https://sfmta-test-975080756.imgix.net/thumbnails/U03815.jpg?wm=webp&lossless=0. Accessed 30 Nov. 2026, Photograph.</li>
            <li>"Pacific Electric -Southern California Railway Museum." Southern California Railway Museum, 13 Nov. 2019, socalrailway.org/collections/pacific-electric/. Accessed 30 Nov. 2026.</li>
            <li>Proust, Clément. "Night View of F Market Streetcar in San Francisco - Free Stock Photo." Pexels, 15 Sept. 2026, www.pexels.com/photo/night-view-of-f-market-streetcar-in-san-francisco-29528987/. Accessed 30. Nov. 2026.</li>
            <li>Reynaga, Daniel. "Traffic on the Freeway in Downtown Los Angeles Free Stock Photo." Pexels, 4 Jan. 2024, www.pexels.com/photo/traffic-on-the-freeway-in-downtown-los-angeles-197233361/. Accessed 30 Nov. 2026.</li>
            <li>San Diego State University. Library and Information Access. Broadway Between 4Th and 5Th Avenues. Calisphere, 21 July 1938, calisphere.org/item/ark:/13030/kt5f59s0dj/. Accessed 30 Nov. 2026.</li>
            <li>"Set Freeway Opening." Tessa Digital Collections of the Los Angeles Public Library, 1960, tessa2.lapl.org/digital/collection/photos/id/126857/rec/2/. Accessed 30 Nov. 2026.</li>
            <li>Slater, Gene. "How Los Angeles Pioneered the Residential Segregation That Helped Divide America." Los Angeles Times, 10 Sept. 2021, https://www.latimes.com/opinion/story/2021-09-10/racial-covenants-los-angeles-pioneered. Accessed 2 Dec. 2026.</li>
            <li>"Smog Covers Downtown L.A." TESSA Digital Collections of the Public Library, tessa2.lapl.org/digital/collection/photos/id/23927/rec/25. Accessed 30 Nov. 2026.</li>
          </ul>
        </div>

        <div className={`scrollRoll ${height ? 'spinning' : ''}`}></div>
      </div>
    </main>
  )
}