import React from "react";
//import ReactDOM from "react-dom";
import { useState } from "react";
import { defaultRangeExtractor, useVirtualizer } from "@tanstack/react-virtual";
import { useCombobox } from "downshift";
import useReadJSON from "./componenets/useReadJSON";
import { comboboxStyles } from "./shared";
import { useNavigate } from "react-router";

export default function App() {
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

  const [items, setItems] = useState<City[]>([]);

  const cityData = useReadJSON<City>("/cities500.json");

  const parentRef = React.useRef(null);

  const navigate = useNavigate();

  function cityToString(city: City | null) {
    return city ? city.name + " " + city.admin1 : "";
  }

  const getData = (input: string) => {
    if (cityData[0]) {
      const city = cityData.filter((city) => {
        const admin1 = city.admin1 ?? "";
        return (city.name.toLowerCase() + " " + admin1.toLowerCase()).includes(
          input.toLowerCase(),
        );
      });
      return city;
    } else {
      return [];
    }
  };

  const renderPage = (event: React.SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (selectedItem) {
      localStorage.setItem("LAT", selectedItem.lat.toString());
      localStorage.setItem("LON", selectedItem.lon.toString());
      //window.location.href = window.location.origin + "/sky";
      navigate("/Sky", {
        state: selectedItem,
      });
    }
  };

  const {
    getInputProps,
    getItemProps,
    getLabelProps,
    getMenuProps,
    getToggleButtonProps,
    highlightedIndex,
    selectedItem,
    isOpen,
  } = useCombobox({
    items,
    onInputValueChange({ inputValue }) {
      setItems(getData(inputValue));
    },
    itemToString: cityToString,
  });

  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 35,
    overscan: 5,
    rangeExtractor(range) {
      const indexes = defaultRangeExtractor(range);
      if (
        highlightedIndex >= 0 &&
        highlightedIndex < range.count &&
        !indexes.includes(highlightedIndex)
      ) {
        return [...indexes, highlightedIndex].sort((a, b) => a - b);
      }
      return indexes;
    },
  });

  return (
    <div>
      <label {...getLabelProps()}>Enter your location:</label>
      <div style={comboboxStyles}>
        <input {...getInputProps()} />
        <button
          type="button"
          aria-label="toggle menu"
          {...getToggleButtonProps()}
        >
          {isOpen ? "↑" : "↓"}
        </button>
      </div>
      <ul
        hidden={!isOpen}
        {...getMenuProps({
          ref: parentRef,
          style: {
            border: "2px solid",
            height: "400px",
            width: "400px",
            overflow: "auto",
          },
        })}
      >
        {isOpen && (
          <li
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              width: "100%",
              position: "relative",
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => (
              <div
                key={items[virtualRow.index].id}
                {...getItemProps({
                  "aria-posinset": virtualRow.index + 1,
                  "aria-setsize": items.length,
                  index: virtualRow.index,
                  item: items[virtualRow.index],
                  style: {
                    backgroundColor:
                      highlightedIndex === virtualRow.index
                        ? "lightgray"
                        : "inherit",
                    fontWeight:
                      selectedItem === items[virtualRow.index]
                        ? "bold"
                        : "normal",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${virtualRow.size}px`,
                    listStyle: "none",
                    transform: `translateY(${virtualRow.start}px)`,
                  },
                })}
              >
                {items[virtualRow.index].name} —{" "}
                {items[virtualRow.index].admin1}
              </div>
            ))}
          </li>
        )}
      </ul>
      {selectedItem && (
        <form onSubmit={renderPage}>
          <button
            style={{ color: "white", backgroundColor: "blue" }}
            type="submit"
          >
            Enter
          </button>{" "}
          <br></br>
          {selectedItem.name}, {selectedItem.admin1} <br></br>{" "}
          {selectedItem.lat}, {selectedItem.lon}
        </form>
      )}
    </div>
  );
}
