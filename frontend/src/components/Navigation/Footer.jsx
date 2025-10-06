import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-[#5c5c5c] p-4 mt-4">
      <div className="container mx-auto flex justify-between ">
        <Link to="/impressum" className="text-white text-sm">Impressum</Link>
        <Link to="/faq" className="text-white text-sm">FAQ</Link>
        <Link to="/contact" className="text-white text-sm">Kontakt</Link>
      </div>
    </footer>
  );
}

export default Footer;