import { useLocation } from "react-router";
import { Navigate } from "react-router";
import useReadJSON from "./componenets/useReadJSON";
import {
  AstroTime,
  HorizonFromVector,
  Observer,
  RotateVector,
  Rotation_EQJ_HOR,
  Vector,
} from "astronomy-engine";

export default function Sky() {
  const location = useLocation();
  interface City {
    id: number;
    name: string;
    country: string;
    admin1: string;
    admin2: string;
    lat: number;
    lon: number;
    pop: number;
  }

  interface Stars {
    id: number;
    hip: number;
    hd: number;
    hr: number;
    gl: string;
    bf: string;
    proper: string;
    ra: number;
    dec: number;
    pmra: number;
    pmdec: number;
    rv: number;
    mag: number;
    absmag: number;
    spect: string;
    ci: number;
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    rarad: number;
    decrad: number;
    pmrarad: number;
    pmdecrad: number;
    bayer: string;
    flam: number;
    con: string;
    comp: number;
    comp_primary: number;
    base: string;
    lum: number;
    var: string;
    var_min: number;
    var_max: number;
  }

  const currentLocation = location.state as City | null;

  const starData = useReadJSON<Stars>("/filtered_hyg_v44.json");

  if (!currentLocation) {
    return <Navigate to="/" replace />;
  } else {
    const time = new AstroTime(new Date());

    const observer = new Observer(
      Number(currentLocation?.lat),
      Number(currentLocation?.lon),
      0,
    );

    const rotation = Rotation_EQJ_HOR(time, observer);

    const calculatedStars = starData.map((star) => {
      const coords = new Vector(star.x, star.y, star.z, time);
      const horizon = HorizonFromVector(
        RotateVector(rotation, coords),
        "normal",
      );
      return {
        ...star,
        altitude: horizon.lat,
        azimuth: horizon.lon,
      };
    });

    const visibleStars = calculatedStars.filter((star) => star.altitude >= 0);
    return (
      <div>
        <h1>SKY</h1>
        <svg viewBox="0 0 800 800" width="100%" height="100%">
          <circle cx={400} cy={400} r={250} fill="#080d1a" />
          {visibleStars.map((star) => {
            const r = 250 * ((90 - star.altitude) / 90);
            const theta = star.azimuth * (Math.PI / 180);
            const x = 400 - r * Math.sin(theta);
            const y = 400 - r * Math.cos(theta);
            if (star.id == 0) {
              return <circle key={star.id} cx={x} cy={y} r={20} fill="yellow" />;
            }
            return (
              <circle
                key={star.id}
                cx={x}
                cy={y}
                r={2 * Math.pow(10, -0.15 * star.mag)}
                fill="white"
              />
            );
          })}
        </svg>
        <footer
          style={{
            position: "fixed",
            bottom: 0,
            textAlign: "center",
            left: 0,
            width: "100%",
            backgroundColor: "white",
          }}
        >
          <form>
            {currentLocation.name} <br></br>
            {currentLocation.lat} {currentLocation.lon} <br></br>
            {Date()}
          </form>
        </footer>
      </div>
    );
  }
}
