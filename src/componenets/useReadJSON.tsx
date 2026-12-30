import { useState, useEffect } from "react";

const useReadJSON = <T,>(path: string) => {
  const [data, setData] = useState<T[]>([]);
  const getData = () => {
    fetch(path, {
      headers: {
        "Content-Type": "application/json",
        Accept: "Application/json",
      },
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (myJson) {
        setData(myJson);
      });
  };
  useEffect(() => {
    getData();
  }, []);
  return data;
};

export default useReadJSON;
