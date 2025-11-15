import React from 'react';
import './home.css';
import foto from '../../components/img/evellynhome.png';

const Home: React.FC = () => {
  const abrirLattes = () => {
    window.open('http://lattes.cnpq.br/8557421187359351', '_blank');
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Evellyn Furtado</h1>
        <p>Cursando o 2º ano do Ensino Médio Integrado ao Curso de Informática. </p>
        <button onClick={abrirLattes} className="lattes-button">
          Ver Currículo Lattes
        </button>
      </div>
      <div className="home-image">
        <img src={foto} alt="Evellyn Furtado" />
      </div>
    </div>
  );
};

export default Home;