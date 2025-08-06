import React from "react";

interface SSOInfo {
  name: string;
  email: string;
  token: string;
}

const UserProfile = ({ sso }: { sso: SSOInfo }) => {
  return (
    <div>
      <h2>Welcome, {sso.name}</h2>
      <p>Email: {sso.email}</p>
      <small>Token: {sso.token}</small>
    </div>
  );
};

export default UserProfile;
