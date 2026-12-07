import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/styles.css";

export default function Home() {
  const navigate = useNavigate();

  const pages = [
    {
      title: "About",
      path: "/about",
      className: "about-card",
    },
    {
      title: "LandingPage",
      path: "/landingpage",
      className: "contact-card",
    },
    {
      title: "Ant Design",
      path: "/AntDesign",
      className: "design-card",
    },
    {
      title: "Post Page",
      path: "/posting",
      className: "design-card",
    },
    {
      title: "Crud Page",
      path: "/crud",
      className: "design-card",
    },
    {
      title: "Javascript Post",
      path: "/javascript_post",
      className: "design-card",
    },
    {
      title: "Javascript Practice",
      path: "/javascript_practice",
      className: "design-card",
    },
    {
      title: "Get Data",
      path: "get_only",
      className: "design-card",
    },
    {
      title: "Post Data",
      path: "post_only",
      className: "design-card",
    },
    {
      title: "Logout",
      path: "logout",
      className: "design-card",
    },
  ];

  return (
    <div className="home-container">
      <nav className="navbar">
        <h2 className="logo">MyWebsite</h2>
        <span className="nav-text">React Dashboard</span>
      </nav>

      <main className="home-content">
        <div className="welcome-section">
          <h1>Welcome to Home Page</h1>
          <p>Explore our application using the navigation below.</p>
        </div>

        <div className="card-container">
          {pages.map((page) => (
            <div className={`page-card ${page.className}`} key={page.path}>
              <div className="card-icon">{page.icon}</div>

              <h2>{page.title}</h2>

              <p>{page.description}</p>

              <button
                onClick={() => {
                  console.log("Button clicked!");
                  console.log("Current path:", page.path);
                  if (page.path === "/posting") {
                    localStorage.setItem("userId", "1");
                    console.log("Saved:", localStorage.getItem("userId"));
                  }

                  navigate(page.path);
                }}
              >
                View
              </button>
            </div>
          ))}
        </div>
      </main>

      <footer className="footer">© 2026 MyWebsite. All rights reserved.</footer>
    </div>
  );
}
