import "./App.css";
import { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CoursesPage from "./pages/CoursesPage";
import ContactPage from "./pages/ContactPage";
import ApplyNowPage from "./pages/ApplyNowPage";
import Popup from "./Popup/Popup";
import ChatbotComponent from "./Components/Chatbot/ChatbotComponent";

function App() {
  const [showPopup, setShowPopup] = useState(true);
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/apply" element={<ApplyNowPage />} />
        </Routes>
        <div>
          <ChatbotComponent/>
        </div>
      </Router>
      {showPopup ? <Popup onClose={() => setShowPopup(false)} /> : null}
    </>
  );
}

export default App;
