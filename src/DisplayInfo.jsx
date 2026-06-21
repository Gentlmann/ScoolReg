import ChildCard from "./ChildCard";

function DisplayInfo({ user }) {
  return (
    <div
      style={{
        width: "400px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>User Info</h2>

      <p>
        <strong>Name:</strong> {user.name}
      </p>

      <p>
        <strong>DOB:</strong> {user.dob}
      </p>

      <p>
        <strong>Address:</strong> {user.address}
      </p>

      <p>
        <strong>Fee:</strong> ${user.fee}
      </p>

      <h2>Child Information</h2>

      {user.children.map((child, index) => (
        <ChildCard
          key={index}
          child={child}
          number={index + 1}
        />
      ))}
    </div>
  );
}

export default DisplayInfo;