import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import Homes from "./Screen/Homes";
import About from "./Screen/About";
import Contact from "./Screen/Contact";
import AntDesign from "./Screen/AntDesign";
import LandingPage from "./Screen/LandingPage";
import Posting from "./Screen/Posting";
import Crud from "./Screen/Crud";
import JavascriptPost from "./Screen/JavascriptPost";
import JavascriptPractice from "./Screen/JavascriptPractice";
import Get from "./Screen/Get";
import Post from "./Screen/Post";
import Login from "./Screen/Login";
import Logout from "./Screen/Logout";
import { AuthProvider } from "./Context/AuthContext";
import ProtectedRoute from "./Components/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* public */}
          <Route path="/login" element={<Login />} />

          {/* protected: all pages inside need login */}
          <Route
            element={
              <ProtectedRoute>
                <Outlet />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Homes />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/antdesign" element={<AntDesign />} />
            <Route path="/landingpage" element={<LandingPage />} />
            <Route path="/posting" element={<Posting />} />
            <Route path="/crud" element={<Crud />} />
            <Route path="/javascript_post" element={<JavascriptPost />} />
            <Route
              path="/javascript_practice"
              element={<JavascriptPractice />}
            />
            <Route path="/get_only" element={<Get />} />
            <Route path="/post_only" element={<Post />} />
          </Route>

          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
