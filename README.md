This is my current version of my Night Sky rendering. As of now it provides a 2D celestial chart based off of your provided location and the current time. <br>
When setting your location, you must search through a virtualized list as currently there is no custom lon/lat support.  <br>
<img width="1906" height="941" alt="Screenshot 2026-12-29 205836" src="https://github.com/user-attachments/assets/6e049cd5-e6b3-48b4-8d82-ae73a386d73d" />

<h1>Roadmap</h1>

- Star data visible on star hover
- show planets and moon
- add planet/moon trajectories
- Constellations toggleable
- custom lat, lon, and date/time input
- change rendering to a 3d interactive map
- overall better ui
<br>

## Data Sources and Attribution

### HYG Stellar Database

This project uses the HYG Stellar Database v4.4, created by David Nash (Astronexus).

- **Source:** [HYG Database](https://codeberg.org/astronexus/hyg)
- **Original GitHub repository:** [Astronexus/HYG-Database](https://github.com/astronexus/HYG-Database)
- **License:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)

The original dataset has been filtered by apparent magnitude and converted from CSV to JSON for use in this application.

The modified dataset (`filtered_hyg_v44.json`) is distributed under the same CC BY-SA 4.0 license.

The HYG database incorporates data from the Hipparcos Catalogue, Yale Bright Star Catalogue, and Gliese Catalogue of Nearby Stars.

<br>

### City Location Database

This project uses `cities500.json` from the [lmfmaier/cities-json](https://github.com/lmfmaier/cities-json) repository for city lookup and geographic coordinates.

- **Original data source:** [GeoNames](https://www.geonames.org/)
- **JSON dataset:** [lmfmaier/cities-json](https://github.com/lmfmaier/cities-json)
- **License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)
