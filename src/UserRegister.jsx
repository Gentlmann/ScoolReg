import { useState } from "react";

function UserRegister({ setUser }) {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [fee, setFee] = useState("");
  const [childrenCount, setChildrenCount] = useState(0);

  const [child1Name, setChild1Name] = useState("");
  const [child1Dob, setChild1Dob] = useState("");

  const [child2Name, setChild2Name] = useState("");
  const [child2Dob, setChild2Dob] = useState("");

  const handleSubmit = () => {
    setUser({
      name,
      dob,
      address,
      fee,
      children: [
        {
          name: child1Name,
          dob: child1Dob,
        },
        {
          name: child2Name,
          dob: child2Dob,
        },
      ].slice(0, childrenCount),
    });
  };

  return (
  <div className="card">
      <h2>User Register</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Fee"
        value={fee}
        onChange={(e) => setFee(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Children Count"
        value={childrenCount}
        onChange={(e) => setChildrenCount(Number(e.target.value))}
      />

      <br />
      <br />

      {childrenCount >= 1 && (
        <>
          <h3>Child 1</h3>

          <input
            placeholder="Child Name"
            value={child1Name}
            onChange={(e) => setChild1Name(e.target.value)}
          />

          <br />
          <br />

          <input
            type="date"
            value={child1Dob}
            onChange={(e) => setChild1Dob(e.target.value)}
          />

          <br />
          <br />
        </>
      )}

      {childrenCount >= 2 && (
        <>
          <h3>Child 2</h3>

          <input
            placeholder="Child Name"
            value={child2Name}
            onChange={(e) => setChild2Name(e.target.value)}
          />

          <br />
          <br />

          <input
            type="date"
            value={child2Dob}
            onChange={(e) => setChild2Dob(e.target.value)}
          />

          <br />
          <br />
        </>
      )}

      <button onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default UserRegister;