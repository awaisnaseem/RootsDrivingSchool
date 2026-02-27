import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Packages from './components/Packages';
import Instructors from './components/Instructors';
import Book from './components/Book';
import ScrollToTop from './components/ScrollToTop';

// Home page component
function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Reviews />
      <FAQ />
      <Contact />
    </>
  );
}

// Packages page component
function PackagesPage() {
  return (
    <>
      <Packages />
      <Contact />
    </>
  );
}

// Instructors page component
function InstructorsPage() {
  return (
    <>
      <Instructors />
      <Contact />
    </>
  );
}

// Book page component
function BookPage() {
  return (
    <>
      <Book />
      <Contact />
    </>
  );
}

function App() {
  // Disable browser scroll restoration
  React.useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <div className="App">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/instructors" element={<InstructorsPage />} />
        <Route path="/book" element={<BookPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
