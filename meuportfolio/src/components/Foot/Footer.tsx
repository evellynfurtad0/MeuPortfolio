import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Links úteis</h3>
          <ul>
             <li><a href="/">Home</a></li>
            <li><a href="/sobre">Sobre</a></li>
            <li><a href="/projetos">Projetos</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contato</h3>
          <ul>
            <li>(11) 96585-6499</li>
            <li>evellynfurtado100@gmail.com</li>
            <li>Mauá, SP</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Criado por © Evellyn Furtado 2025.</p>
      </div>
    </footer>
  );
};

export default Footer;