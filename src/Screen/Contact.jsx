import React from "react";
import { useLocation } from "react-router-dom";

export default function Contact() {
  const location = useLocation();
  const user = location.state?.user;

  if (!user) {
    return <p>Select a user card to view their details.</p>;
  }

  return (
    <>
      <div>Contact</div>
      <p>
        {user.firstName} {user.lastName}
      </p>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Ph No: {user.phone}</p>
    </>
  );
}
