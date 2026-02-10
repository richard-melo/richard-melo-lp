import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import GitHubStats from './components/GitHubStats';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="bg-dark min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <TechStack />
      <GitHubStats />
      <Contact />
    </div>
  );
}
