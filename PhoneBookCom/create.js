import { useState } from "react";
import './create.css'

const Addcom = ({ addintoContactDetails }) => {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [number, setNumber] = useState("");

  const savingDetails = (e) => {
    e.preventDefault();
    addintoContactDetails({
      name: firstName + " " + middleName + " " + lastName,
      number: number
    });

    
    setFirstName("");
    setMiddleName("");
    setLastName("");
    setNumber("");
  };

  return (
    <div className="pp">
      <div className="create">
        <form onSubmit={savingDetails}>
          <h2>First Name</h2>
          <input
            className="in"
            type="text"
            placeholder="Enter First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <h2>Middle Name</h2>
          <input
            className="in"
            type="text"
            placeholder="Enter Middle Name"
            value={middleName}
            onChange={(e) => setMiddleName(e.target.value)}
          />

          <h2>Last Name</h2>
          <input
            className="in"
            type="text"
            placeholder="Enter Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          <h2>Number</h2>
          <input
            type="number"
            className="in"
            placeholder="Enter Number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />

          <button className="btnsss" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Addcom;
