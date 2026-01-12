import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

const UserProfile = () => {
  const { user } = useContext(AuthContext);

  console.log(user);

  return (
    <div className="w-11/12 mx-auto mt-10 bg-purple-300 rounded p-5">
      <title>AI Model | My Profile</title>
      <div className="flex justify-center items-center gap-10">
        <div>
          <img className="rounded-full" src={user?.photoURL} alt="" />
        </div>
        <div>
          <h1> {user?.displayName}</h1>
          <p>{user?.email}</p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
