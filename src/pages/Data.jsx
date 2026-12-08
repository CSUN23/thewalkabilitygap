import DataCritique from '../components/DataCritique'

export default function Data() {
    return(
        <>
            <header className="bg_data">
                <div className="bgContent">
                <h1>Data / Critique</h1>
                </div>
            </header>
            <main className="dataPage">
              <div className="statRow">
                <div className="statBox">
                  <p className="statName">
                    <span className="highlighted">
                        <a
                            href="https://www.epa.gov/smartgrowth/smart-location-mapping"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="textLink"
                        >
                            <strong>EPA National Walkability Index</strong>
                        </a>
                    </span>
                  </p>
                </div>
                <div className="statBox">
                  <p className="statName">
                    <span className="highlighted">
                        <a
                            href="https://htaindex.cnt.org/download/data.php"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="textLink"
                        >
                            <strong>Housing + Transportation Index</strong>
                        </a>
                    </span>
                  </p>
                </div>
                <div className="statBox">
                  <p className="statName">
                    <span className="highlighted">
                        <a
                            href="https://www.diversitydatakids.org/datasets"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="textLink"
                        >
                            <strong>Historic Redlining Indicator</strong>
                        </a>
                    </span>
                  </p>
                </div>
                <div className="statBox">
                  <p className="statName">
                    <span className="highlighted">
                        <a
                            href="https://www.cdc.gov/places/tools/data-portal.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="textLink"
                        >
                            <strong>CDC Health Data</strong>
                        </a>
                    </span>
                  </p>
                </div>
              </div>
              <DataCritique />
            </main>
        </>
    )
}