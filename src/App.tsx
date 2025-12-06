import { Container } from "./components/Container";
import { FeatureSection } from "./components/FeatureSection";
import { Hero } from "./components/Hero";
import { NavbarDemo } from "./components/Navbar";
import { Support } from "./components/Support";

function App() {
  return (
    <div>
      <NavbarDemo>
        <Container>
          <Hero />
          <FeatureSection/>
          <Support/>
        </Container>
      </NavbarDemo>
    </div>
  );
}

export default App;
