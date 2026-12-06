import Navigation from './sections/Navigation.jsx';
import Hero from './sections/Hero.jsx';
import WhyVarna from './sections/WhyVarna.jsx';
import Benefits from './sections/Benefits.jsx';
import HowItWorks from './sections/HowItWorks.jsx';
import Screens from './sections/Screens.jsx';
import Tagline from './sections/Tagline.jsx';
import Privacy from './sections/Privacy.jsx';
import Categories from './sections/Categories.jsx';
import Engineering from './sections/Engineering.jsx';
import Team from './sections/Team.jsx';
import FAQ from './sections/FAQ.jsx';
import Download from './sections/Download.jsx';
import Footer from './sections/Footer.jsx';

export default function LaunchPage({ onOpen, menuOpen }) {
  return (
    <>
      <Navigation onOpen={onOpen} menuOpen={menuOpen} />
      <main id="main-content" tabIndex={-1}>
        <Hero onDemo={() => onOpen('demo')} />
        <WhyVarna />
        <Benefits />
        <HowItWorks />
        <Screens />
        <Tagline />
        <Privacy />
        <Categories />
        <Engineering />
        <Team />
        <FAQ />
        <Download onDemo={() => onOpen('demo')} />
      </main>
      <Footer onOpen={onOpen} />
    </>
  );
}
