import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/scrollTop";

// Komponen
import Navigation from "./components/navigation/navigation";
import Footer from "./components/footer/footer";

// Halaman
import Home from "./pages/home";
import Wedding from "./pages/portfolio/wedding/wedding";
import Graduation from "./pages/portfolio/graduation/graduation";
import Yearbook from "./pages/portfolio/yearbook/yearbook";
import Birthday from "./pages/portfolio/birthday/birthday";
import SS from "./pages/portfolio/sweet17/sweet17";
import Couple from "./pages/portfolio/couple/couple";

// Font Awesome
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  return (
    <>
      <Navigation />
      
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* Wedding Page */}
        <Route
          path="/portfolio/wedding"
          element={<Wedding />}
        />
        {/* Grad Page */}
        <Route
          path="/portfolio/graduation"
          element={<Graduation />}
        />
        {/* Yearbook Page */}
        <Route
          path="/portfolio/yearbook"
          element={<Yearbook />}
        />  
        {/* Birthday Page */}
        <Route
          path="/portfolio/birthday"
          element={<Birthday />}
        />  
        {/* Sweet 17 */}
        <Route
          path="/portfolio/sweet17"
          element={<SS />}
        />  
        <Route
          path="/portfolio/couple"
          element={<Couple />}
        />  

      </Routes>

      <Footer />
    </>
  );
}

export default App;