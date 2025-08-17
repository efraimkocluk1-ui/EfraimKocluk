import React from 'react';
import { Link } from 'react-router-dom';

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-instagram"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YouTubeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-youtube"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 11.75a29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-dark text-white">
            <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-8 md:gap-24">
                    {/* Social Media links - Left, Stacked */}
                    <div className="flex flex-col space-y-4 items-center md:items-start">
                        <a href="https://instagram.com/efraimkocluk" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                            <span className="sr-only">Instagram</span>
                            <InstagramIcon />
                        </a>
                        <a href="https://youtube.com/efraimkocluk" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                            <span className="sr-only">YouTube</span>
                            <YouTubeIcon />
                        </a>
                    </div>
                    
                    {/* Navigation links - Right */}
                    <div className="flex gap-8 sm:gap-16 justify-center">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Keşfet</h3>
                            <ul className="mt-3 space-y-2">
                                <li><Link to="/hakkinda" className="text-base text-gray-400 hover:text-white transition">Hakkında</Link></li>
                                <li><Link to="/kocluk-nedir" className="text-base text-gray-400 hover:text-white transition">Koçluk Nedir?</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Destek</h3>
                            <ul className="mt-3 space-y-2">
                                <li><Link to="/sss" className="text-base text-gray-400 hover:text-white transition">S.S.S.</Link></li>
                                <li><Link to="/iletisim" className="text-base text-gray-400 hover:text-white transition">İletişim</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-4 border-t border-gray-700 pt-4">
                    <p className="text-sm text-gray-400 text-center">&copy; {new Date().getFullYear()} Efraim Koçluk. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;