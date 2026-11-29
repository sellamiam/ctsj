import { useState } from "react";
import VolunteerIntakeForm from "./components/pages/VolunteerIntake";

function App() {
  const [data, setData] = useState();

  const getData = () => {
    setData([]);
    console.log(data);
  };
  return (
    <>
      <VolunteerIntakeForm />
      <>
        <button type="button" onClick={getData}>
          Get data
        </button>
      </>
    </>
  );
}

export default App;
