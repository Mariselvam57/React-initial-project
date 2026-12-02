import React from "react";
import Logo from "../images/Logo.png";
import Component7 from "../images/Component 7.png";
import Frame from "../images/Frame 36196.png";
import Ellipse from "../images/Ellipse 7.png";
import Frame2 from "../images/Frame 36197.png";
import Frame3 from "../images/Frame 36196 (1).png";

const products = [
  {
    id: 1,
    type: "WEB APP",
    badgeClass: "btn_webapp",
    title: "Contract Management Software",
    description:
      "A platform that allows organizations to create and manage business agreements easily using predefined contract templates, reducing repetitive documentation work.",
    image: Frame,
    imagePosition: "left",
    features: [
      [
        "Contract Template Management",
        "Digital Agreement Creation",
        "Automated Document Workflow",
      ],
      [
        "Contract Template Management",
        "Digital Agreement Creation",
        "Automated Document Workflow",
      ],
    ],
  },
  {
    id: 2,
    type: "MOBILE APP",
    badgeClass: "btn_webapp",
    title: "Attendance Registration System",
    description:
      "A workforce management system designed to track employee attendance, maintain accurate time records, and generate attendance reports efficiently.",
    image: Frame2,
    imagePosition: "right",
    features: [
      [
        "Employee Attendance Tracking",
        "Automated Time Recording",
        "Real-Time Attendance Monitoring",
      ],
      [
        "Attendance Report Generation",
        "Workforce Time Management",
        "Secure Data Records",
      ],
    ],
  },
  {
    id: 3,
    type: "Mobile APP & Admin panel",
    badgeClass: "btn_mobile_admin",
    title: "Esthell Hotels & Resorts App",
    description:
      "A hospitality management platform that helps hotel teams manage reservations, customer services, and administrative operations through a centralized digital system.",
    image: Frame3,
    imagePosition: "left",
    features: [
      [
        "Hotel Reservation Management",
        "Guest Service Coordination",
        "Centralized Booking System",
      ],
      [
        "Digital Hospitality Platform",
        "Customer Experience Management",
        "Operational Workflow Control",
      ],
    ],
  },
];

export default function LandingPage() {
  return (
    <div>
      <nav className="nav_bar">
        <div className="nav_img">
          <img src={Logo} alt="XBM Logo" />
        </div>
        <div className="nav_links">
          <span>
            <p>Home</p>
          </span>
          <p>About us</p>
          <p>Services</p>
          <p>Poducts</p>
          <p>Blog</p>
        </div>

        <div className="contact">
          <p>Contact Us</p>
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.833582 4.17008H7.15858L4.40858 1.42841C4.25166 1.27149 4.16351 1.05866 4.16351 0.836743C4.16351 0.614825 4.25166 0.401996 4.40858 0.245076C4.5655 0.0881567 4.77833 0 5.00025 0C5.22217 0 5.435 0.0881567 5.59192 0.245076L9.75858 4.41174C9.83445 4.491 9.89392 4.58445 9.93358 4.68674C10.0169 4.88963 10.0169 5.11719 9.93358 5.32008C9.89392 5.42237 9.83445 5.51582 9.75858 5.59508L5.59192 9.76174C5.51445 9.83985 5.42228 9.90185 5.32073 9.94415C5.21918 9.98646 5.11026 10.0082 5.00025 10.0082C4.89024 10.0082 4.78132 9.98646 4.67977 9.94415C4.57822 9.90185 4.48605 9.83985 4.40858 9.76174C4.33047 9.68427 4.26848 9.59211 4.22617 9.49056C4.18387 9.38901 4.16208 9.28009 4.16208 9.17008C4.16208 9.06007 4.18387 8.95115 4.22617 8.8496C4.26848 8.74805 4.33047 8.65588 4.40858 8.57841L7.15858 5.83674H0.833582C0.612569 5.83674 0.400606 5.74895 0.244326 5.59267C0.0880461 5.43639 0.000248909 5.22442 0.000248909 5.00341C0.000248909 4.7824 0.0880461 4.57044 0.244326 4.41415C0.400606 4.25787 0.612569 4.17008 0.833582 4.17008Z"
              fill="#F5F5F5"
            />
          </svg>
        </div>
      </nav>
      <div className="home_text">
        <div className="HomePage_text">
          <div className="side_txt">
            <p className="h_1">
              Smart <span className="spcolor">Software Solutions</span> for
              Modern Business Operations
            </p>
            <p className="p_t">
              XBM Technologies develops scalable SaaS platforms, business
              management software, and mobile applications that help
              organizations manage operations, teams, and workflows through
              secure digital systems.
            </p>
            <p className="p_t">
              Our solutions include ERP platforms, contract management systems,
              logistics tools, and mobile applications designed to simplify
              complex business processes. By combining cloud technology and
              modern development frameworks, we help organizations improve
              efficiency, automate workflows, and manage operations through
              integrated digital systems.
            </p>
            <div className="btn_div">
              <button className="btn_explore">Explore Our Products</button>
              <button className="btn_explore2">
                Request a Demo
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="btn_svg"
                >
                  <path
                    d="M0.833582 4.17008H7.15858L4.40858 1.42841C4.25166 1.27149 4.16351 1.05866 4.16351 0.836743C4.16351 0.614825 4.25166 0.401996 4.40858 0.245076C4.5655 0.0881567 4.77833 0 5.00025 0C5.22217 0 5.435 0.0881567 5.59192 0.245076L9.75858 4.41174C9.83445 4.491 9.89392 4.58445 9.93358 4.68674C10.0169 4.88963 10.0169 5.11719 9.93358 5.32008C9.89392 5.42237 9.83445 5.51582 9.75858 5.59508L5.59192 9.76174C5.51445 9.83985 5.42228 9.90185 5.32073 9.94415C5.21918 9.98646 5.11026 10.0082 5.00025 10.0082C4.89024 10.0082 4.78132 9.98646 4.67977 9.94415C4.57822 9.90185 4.48605 9.83985 4.40858 9.76174C4.33047 9.68427 4.26848 9.59211 4.22617 9.49056C4.18387 9.38901 4.16208 9.28009 4.16208 9.17008C4.16208 9.06007 4.18387 8.95115 4.22617 8.8496C4.26848 8.74805 4.33047 8.65588 4.40858 8.57841L7.15858 5.83674H0.833582C0.612569 5.83674 0.400606 5.74895 0.244326 5.59267C0.0880461 5.43639 0.000248909 5.22442 0.000248909 5.00341C0.000248909 4.7824 0.0880461 4.57044 0.244326 4.41415C0.400606 4.25787 0.612569 4.17008 0.833582 4.17008Z"
                    fill="#176BFF"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div>
            <img
              src={Component7}
              alt="img"
              className="side_img1"
              width="668px"
              height="640px"
            />
          </div>
        </div>
        <div className="h1ssdiv">
          <p className="h1_ss">Software Solutions Developed by</p>
          <span className="xbcolor">XBM Technologies</span>
          <div className="para">
            <p>
              XBM Technologies develops digital platforms and business software
              designed to simplify
            </p>
            <p className="pt_small">operations and improve productivity.</p>
          </div>
        </div>
        <div className="imgdiv1">
          <img src={Frame} alt="" className="imgframe" />
          <div className="imgside1">
            <button className="btn_webapp">
              <img src={Ellipse} alt="Ellipse_img" className="ellipseimg" />
              WEB APP
            </button>
            <p className="cnt_h">Contract Management Software</p>
            <p className="cnt_para">
              A platform that allows organizations to create and manage business
              agreements easily using predefined contract templates, reducing
              repetitive documentation work
            </p>
            <div className="line_para">
              <div>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Contract Template Management
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Digital Agreement Creation
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Automated Document Workflow
                </p>
              </div>
              <div>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Contract Template Management
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Digital Agreement Creation
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Automated Document Workflow
                </p>
              </div>
            </div>
            <button className="btn_explore2">
              View Product Details
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="btn_svg"
              >
                <path
                  d="M0.833582 4.17008H7.15858L4.40858 1.42841C4.25166 1.27149 4.16351 1.05866 4.16351 0.836743C4.16351 0.614825 4.25166 0.401996 4.40858 0.245076C4.5655 0.0881567 4.77833 0 5.00025 0C5.22217 0 5.435 0.0881567 5.59192 0.245076L9.75858 4.41174C9.83445 4.491 9.89392 4.58445 9.93358 4.68674C10.0169 4.88963 10.0169 5.11719 9.93358 5.32008C9.89392 5.42237 9.83445 5.51582 9.75858 5.59508L5.59192 9.76174C5.51445 9.83985 5.42228 9.90185 5.32073 9.94415C5.21918 9.98646 5.11026 10.0082 5.00025 10.0082C4.89024 10.0082 4.78132 9.98646 4.67977 9.94415C4.57822 9.90185 4.48605 9.83985 4.40858 9.76174C4.33047 9.68427 4.26848 9.59211 4.22617 9.49056C4.18387 9.38901 4.16208 9.28009 4.16208 9.17008C4.16208 9.06007 4.18387 8.95115 4.22617 8.8496C4.26848 8.74805 4.33047 8.65588 4.40858 8.57841L7.15858 5.83674H0.833582C0.612569 5.83674 0.400606 5.74895 0.244326 5.59267C0.0880461 5.43639 0.000248909 5.22442 0.000248909 5.00341C0.000248909 4.7824 0.0880461 4.57044 0.244326 4.41415C0.400606 4.25787 0.612569 4.17008 0.833582 4.17008Z"
                  fill="#176BFF"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="imgdiv1">
          <div className="imgside1">
            <button className="btn_webapp">
              <img src={Ellipse} alt="Ellipse_img" className="ellipseimg" />
              MOBILE APP
            </button>
            <p className="cnt_h">Attendance Registration System</p>
            <p className="cnt_para">
              A workforce management system designed to track employee
              attendance, maintain accurate time records, and generate
              attendance reports efficiently.
            </p>
            <div className="line_para">
              <div>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Employee Attendance Tracking
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Automated Time Recording
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Real-Time Attendance Monitoring
                </p>
              </div>
              <div>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Attendance Report Generation
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Workforce Time Management
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Secure Data Records
                </p>
              </div>
            </div>
            <button className="btn_explore2">
              View Product Details
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="btn_svg"
              >
                <path
                  d="M0.833582 4.17008H7.15858L4.40858 1.42841C4.25166 1.27149 4.16351 1.05866 4.16351 0.836743C4.16351 0.614825 4.25166 0.401996 4.40858 0.245076C4.5655 0.0881567 4.77833 0 5.00025 0C5.22217 0 5.435 0.0881567 5.59192 0.245076L9.75858 4.41174C9.83445 4.491 9.89392 4.58445 9.93358 4.68674C10.0169 4.88963 10.0169 5.11719 9.93358 5.32008C9.89392 5.42237 9.83445 5.51582 9.75858 5.59508L5.59192 9.76174C5.51445 9.83985 5.42228 9.90185 5.32073 9.94415C5.21918 9.98646 5.11026 10.0082 5.00025 10.0082C4.89024 10.0082 4.78132 9.98646 4.67977 9.94415C4.57822 9.90185 4.48605 9.83985 4.40858 9.76174C4.33047 9.68427 4.26848 9.59211 4.22617 9.49056C4.18387 9.38901 4.16208 9.28009 4.16208 9.17008C4.16208 9.06007 4.18387 8.95115 4.22617 8.8496C4.26848 8.74805 4.33047 8.65588 4.40858 8.57841L7.15858 5.83674H0.833582C0.612569 5.83674 0.400606 5.74895 0.244326 5.59267C0.0880461 5.43639 0.000248909 5.22442 0.000248909 5.00341C0.000248909 4.7824 0.0880461 4.57044 0.244326 4.41415C0.400606 4.25787 0.612569 4.17008 0.833582 4.17008Z"
                  fill="#176BFF"
                />
              </svg>
            </button>
          </div>
          <img src={Frame2} alt="" className="imgframe" />
        </div>
        <div className="imgdiv1">
          <img src={Frame3} alt="" className="imgframe" />
          <div className="imgside1">
            <button className="btn_mobile_admin">
              <img src={Ellipse} alt="Ellipse_img" className="ellipseimg" />
              Mobile APP & Admin panel
            </button>
            <p className="cnt_h">Esthell Hotels & Resorts App</p>
            <p className="cnt_para">
              A hospitality management platform that helps hotel teams manage
              reservations, customer services, and administrative operations
              through a centralized digital system.
            </p>
            <div className="line_para">
              <div>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Hotel Reservation Management
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Guest Service Coordination
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Centralized Booking System
                </p>
              </div>
              <div>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Digital Hospitality Platform
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Customer Experience Management
                </p>
                <p className="line_inside_para">
                  <svg
                    className="paraimg"
                    width="12"
                    height="2"
                    viewBox="0 0 12 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="12" height="2" fill="#176BFF" />
                  </svg>
                  Operational Workflow Control
                </p>
              </div>
            </div>
            <button className="btn_explore2">
              View Product Details
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="btn_svg"
              >
                <path
                  d="M0.833582 4.17008H7.15858L4.40858 1.42841C4.25166 1.27149 4.16351 1.05866 4.16351 0.836743C4.16351 0.614825 4.25166 0.401996 4.40858 0.245076C4.5655 0.0881567 4.77833 0 5.00025 0C5.22217 0 5.435 0.0881567 5.59192 0.245076L9.75858 4.41174C9.83445 4.491 9.89392 4.58445 9.93358 4.68674C10.0169 4.88963 10.0169 5.11719 9.93358 5.32008C9.89392 5.42237 9.83445 5.51582 9.75858 5.59508L5.59192 9.76174C5.51445 9.83985 5.42228 9.90185 5.32073 9.94415C5.21918 9.98646 5.11026 10.0082 5.00025 10.0082C4.89024 10.0082 4.78132 9.98646 4.67977 9.94415C4.57822 9.90185 4.48605 9.83985 4.40858 9.76174C4.33047 9.68427 4.26848 9.59211 4.22617 9.49056C4.18387 9.38901 4.16208 9.28009 4.16208 9.17008C4.16208 9.06007 4.18387 8.95115 4.22617 8.8496C4.26848 8.74805 4.33047 8.65588 4.40858 8.57841L7.15858 5.83674H0.833582C0.612569 5.83674 0.400606 5.74895 0.244326 5.59267C0.0880461 5.43639 0.000248909 5.22442 0.000248909 5.00341C0.000248909 4.7824 0.0880461 4.57044 0.244326 4.41415C0.400606 4.25787 0.612569 4.17008 0.833582 4.17008Z"
                  fill="#176BFF"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="center_btn">
          <button className="btn_explore">Explore Our Products</button>
        </div>
      </div>
    </div>
  );
}
