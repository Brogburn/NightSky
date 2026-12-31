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
      //calculating horizontal azimuth and altitudes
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

    const visibleStars = calculatedStars.filter((star) => star.altitude >= 0); //calculates which stars are currently visible and worth rendering

    const azimuthDegrees = Array.from({ length: 12 }, (_, i) => i * 30);

    const cardinalDirections: Record<number, string> = {
      0: "N",
      90: "E",
      180: "S",
      270: "W",
    };

    const altitudeDegrees = Array.from({ length: 3 }, (_, i) => i * 30 + 30);

    const graphX = 400;
    const graphY = 300;
    const graphR = 250;

    return (
      <div style={{ backgroundColor: "black" }}>
        <h1 style={{ color: "white" }}>SKY</h1>
        <svg viewBox="0 0 800 800" width="100%" height="100%">
          <circle cx={graphX} cy={graphY} r={graphR} fill="#080d1a" />
          <circle
            cx={graphX}
            cy={graphY}
            r={255}
            fill="none"
            stroke="#D4A017"
            strokeWidth="10"
          />
          {/* Degrees on da map with da line */}
          {azimuthDegrees.map((degree) => {
            const theta = degree * (Math.PI / 180);

            const x = graphX - 275 * Math.sin(theta);
            const y = graphY - 275 * Math.cos(theta);
            return (
              <g>
                <line
                  x1={graphX}
                  y1={graphY}
                  x2={graphX - graphR * Math.sin(theta)}
                  y2={graphY - graphR * Math.cos(theta)}
                  stroke="white"
                  strokeWidth={0.5}
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                  opacity="25%"
                />
                <text
                  x={x}
                  y={y}
                  fill="white"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {cardinalDirections[degree] ?? `${degree}°`}
                </text>
              </g>
            );
          })}
          {/* Rings on da map */}
          {altitudeDegrees.map((degree) => {
            return (
              <g>
                <circle
                  cx={graphX}
                  cy={graphY}
                  r={graphR * ((90 - degree) / 90)}
                  fill="none"
                  stroke="white"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                  strokeWidth=".5"
                  opacity="25%"
                />
                <text
                  x={415}
                  y={315 - graphR * ((90 - degree) / 90) - 8}
                  fill="white"
                  textAnchor="middle"
                  dominantBaseline="central"
                  opacity="25%"
                >
                  {degree}°
                </text>
              </g>
            );
          })}
          <circle
            cx={graphX}
            cy={graphY}
            r={1}
            fill="none"
            stroke="white"
            strokeDasharray="10 6"
            strokeLinecap="round"
            strokeWidth=".5"
            opacity="25%"
          />
          {/* stars on da map */}
          {visibleStars.map((star) => {
            const r = graphR * ((90 - star.altitude) / 90);
            const theta = star.azimuth * (Math.PI / 180);
            const x = graphX - r * Math.sin(theta);
            const y = graphY - r * Math.cos(theta);
            if (star.id == 0) {
<<<<<<< HEAD
              //evil sun
              return (
                <circle key={star.id} cx={x} cy={y} r={20} fill="yellow" />
              );
            } else if (star.id == 11734) {
              return (
                <circle
                  key={star.id}
                  cx={x}
                  cy={y}
                  r={2 * Math.pow(10, -0.15 * star.mag)}
                  fill="green"
                />
              );
=======
              return <circle key={star.id} cx={x} cy={y} r={20} fill="yellow" />;
>>>>>>> c8841547719759a687fa151b79314612d240a94b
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
            color: "white",
            left: 0,
            width: "100%",
            backgroundColor: "black",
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
