import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Terminal } from "./components/Terminal";
import { Analytics } from "./components/Analytics";
import { Skyline } from "./components/Skyline";
import { Projects } from "./components/Projects";
import { Publications } from "./components/Publications";
import { Footer } from "./components/Footer";
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Terminal />
        <Analytics />
        <Skyline />
        <Projects />
        <Publications />
      </main>
      
      <Footer />
    </>
  )
}

export default App
