import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../constants/constants";
import axios from "axios";

export default function About() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const endpoint = `${baseUrl}/users`;
        const response = await axios.get(endpoint);

        setUsers(response.data?.users);
      } catch (error) {
        console.log("error fetching the UserLIst", error);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    console.log("users", users);
  }, [users]);

  return (
    <div className="Container">
      {users.map((user) => (
        <div
          key={user.id}
          className="s_container"
          onClick={() =>
            navigate("/contact", {
              state: { user },
            })
          }
        >
          <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
          <p>
            {user.firstName} {user.lastName}
          </p>
          <p>Email: {user.email}</p>
          <p>Ph No : {user.phone}</p>
        </div>
      ))}
    </div>
  );
}
