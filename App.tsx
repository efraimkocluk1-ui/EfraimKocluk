
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CoachingPage from './pages/CoachingPage';
import ProgramsPage from './pages/ProgramsPage';
import SeminarsPage from './pages/SeminarsPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import CoachingInfoPage from './pages/CoachingInfoPage';
import SSSPage from './pages/SSSPage';

const App: React.FC = () => {
    const location = useLocation();

    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="bg-brand-light min-h-screen flex flex-col font-sans text-brand-dark">
            <Header />
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/kocluk" element={<CoachingPage />} />
                    <Route path="/programlar" element={<ProgramsPage />} />
                    <Route path="/seminerler" element={<SeminarsPage />} />
                    <Route path="/iletisim" element={<ContactPage />} />
                    <Route path="/hakkinda" element={<AboutPage />} />
                    <Route path="/kocluk-nedir" element={<CoachingInfoPage />} />
                    <Route path="/sss" element={<SSSPage />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
};

export default App;
