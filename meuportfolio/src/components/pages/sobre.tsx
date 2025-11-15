import React from 'react';
import './sobre.css';
import perfil from '../../components/img/evellynsobre.png';

const Sobre = () => {
  return (
    <div className="sobre-container">
      <h1 className="sobre-titulo">Sobre mim</h1>
      <img src={perfil} alt="Evellyn Furtado" className="profile-pic" />
      <p className="sobre-subtitulo">Estudante de Informática | Futura Desenvolvedora</p>

      <section className="section-card">
        <h2>Quem sou eu</h2>
        <p>
          Sou uma aluna apaixonada por tecnologia, cursando o 2º ano do Ensino Médio Integrado 
          ao curso de Informática. Amo resolver problemas e criar coisas novas através da programação.
        </p>
        <p>
          Quando não estou codando, estudo com foco em Universidades do Exterior e realizo meus projetos de extracurricular.
        </p>
        <div className="interests-container">
          <span className="interest-item">Estudante da Etec Professora Maria Cristina Medeiros</span>
        </div>
      </section>

      <section className="section-card">
        <h2>Minhas Habilidades</h2>
        <div className="skills-grid">
          <div className="skill-item">
            <div className="skill-name">
              <span>HTML/CSS</span>
              <span>75%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div className="skill-item">
            <div className="skill-name">
              <span>C#</span>
              <span>50%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: '50%' }}></div>
            </div>
          </div>
          <div className="skill-item">
            <div className="skill-name">
              <span>React</span>
              <span>30%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: '30%' }}></div>
            </div>
          </div>
          <div className="skill-item">
            <div className="skill-name">
              <span>PHP</span>
              <span>40%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: '40%' }}></div>
            </div>
          </div>
          <div className="skill-item">
            <div className="skill-name">
              <span>JS</span>
              <span>50%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: '50%' }}></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-card">
        <h2>Interesses</h2>
        <div className="interests-container">
          <span className="interest-item">Desenvolvimento Web</span>
          <span className="interest-item">LLM</span>
          <span className="interest-item">RAG</span>
          <span className="interest-item">Open Source</span>
          <span className="interest-item">Back-end</span>
        </div>
      </section>
    </div>
  );
};

export default Sobre;