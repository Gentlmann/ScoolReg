import { useState } from "react";
import UserRegister from "./UserRegister";
import DisplayInfo from "./DisplayInfo";

function SchoolRegistration() {
  const [user, setUser] = useState(null);

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <UserRegister setUser={setUser} />

      {user && <DisplayInfo user={user} />}
    </div>
  );
}

export default SchoolRegistration;