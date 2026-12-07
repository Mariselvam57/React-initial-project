import React from "react";
import { Button, Card } from "antd";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Card title="Dashboard">
      <h2>Welcome!</h2>

      <Button danger onClick={handleLogout}>
        Logout
      </Button>
    </Card>
  );
}
