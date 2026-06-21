import { useState } from "react";
import UserRegister from "./UserRegister";
import DisplayInfo from "./DisplayInfo";
function SchoolRegistration() {
  const [user, setUser] = useState(null);

  return (
    <div className="container">
      <UserRegister setUser={setUser} />

      {user && <DisplayInfo user={user} />}
    </div>
  );
}

export default SchoolRegistration;