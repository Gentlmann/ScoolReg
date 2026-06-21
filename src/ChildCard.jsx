function ChildCard({ child, number }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>Child {number}</h3>

      <p>
        <strong>Name:</strong> {child.name}
      </p>

      <p>
        <strong>DOB:</strong> {child.dob}
      </p>
    </div>
  );
}

export default ChildCard;