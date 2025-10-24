import { useState } from "react";
function Component() {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  function handlYearChange(event) {
    setCar((c) => ({ ...c, year: event.target.value }));
  }

  function handlmakeChange(event) {
    setCar((c) => ({ ...c, make: event.target.value }));
  }

  function handlmodelChange(event) {
    setCar((c) => ({ ...c, model: event.target.value }));
  }

  return (
    <div>
      <p>
        your favourite car is:{car.model} {car.make} {car.year}
      </p>
      <input type="number" value={car.year} onChange={handlYearChange} /> <br />
      <input type="text" value={car.make} onChange={handlmakeChange} />
      <br />
      <input type="text" value={car.model} onChange={handlmodelChange} />
    </div>
  );
}
export default Component;
