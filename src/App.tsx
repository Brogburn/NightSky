import InputGroup from "./componenets/InputGroup";
import { useState } from "react";
import Alert from "./componenets/Alert";
import useReadJSON from "./componenets/useReadJSON";

const App = () => {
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

  const [location, setMessage] = useState("");
  const [alertVisible, setAlertVisibility] = useState(false);
  const [locationVisible, setLocationVisbility] = useState(false);
  const [locationResult, setLocationResult] = useState<City[]>([]);

  const cityData = useReadJSON<City>("/cities500.json");

  const getData = () => {
    if (cityData[0]) {
      const city = cityData.filter((city) => {
        const admin1 = city.admin1 ?? "";
        return (city.name.toLowerCase() + admin1.toLowerCase()).includes(
          location.toLowerCase(),
        );
      });
      setLocationResult(city);
    } else {
      return "loading cityData";
    }
  };

  const onSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (location.trim().length !== 0) {
      setAlertVisibility(false);
      setLocationVisbility(true);
      getData();
    } else {
      setAlertVisibility(true);
      setLocationVisbility(false);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(event.target.value);
  };

  return (
    <div>
      <h1>Location</h1>
      <InputGroup
        onSubmit={onSubmit}
        handleChange={handleChange}
        title="Location"
        value={location}
      ></InputGroup>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>Field is blank</Alert>
      )}
      {locationVisible &&
        locationResult.map((city) => {
          return (
            <li key={city.id}>
              {" "}
              {city.name}, {city.admin1}, {city.country}: {city.lat},{" "}
              {city.lon}{" "}
            </li>
          );
        })}
    </div>
  );
};

export default App;
