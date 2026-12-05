import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { useTheme } from "./hooks/useTheme";

function App() {
  const [theme, setTheme] = useTheme();

  return (
    <div className={`app ${theme}`}>
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      />

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={<h1>Page Not Found</h1>}
          />
        </Routes>
      </main>

      <footer className="footer">
        Weather App | Powered by Open-Meteo API
      </footer>
    </div>
  );
}

export default App;