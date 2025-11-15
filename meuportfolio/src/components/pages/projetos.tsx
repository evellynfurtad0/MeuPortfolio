import React from 'react';
import './projetos.css';
import driagnostico from '../../components/img/driagnostico.jpeg';
import recolhe from '../../components/img/recolheailogo.jpeg'; // Ou importe imagens diferentes para cada projeto
import shetech from '../../components/img/shetech-logo.png';
import uniyou from '../../components/img/uniyoulo.jpeg';

const Projetos: React.FC = () => {
  const abrirProjeto = (link: string) => {
    window.open(link, '_blank');
  };

  return (
    <div className="projetos-container">
      <h1 className="projetos-titulo">Meus Projetos</h1>
      
        <div className="projeto-item">
        <div className="projeto-conteudo">
          <h2>RecolheAI</h2>
          <p>O RecolheAI é um projeto de Pré-Iniciação Científica com foco em Sustentabilidade. </p>
          <p>Início: 1° ano do EM.</p>
          <button 
            onClick={() => abrirProjeto("https://www.instagram.com/recolheai?igsh=MWd2YTRrODBybm1xdQ==")} 
            className="projeto-botao">
            Ver Projeto
          </button>
        </div>
        <div className="projeto-imagem">
          <img src={recolhe} alt="Projeto 1" />
        </div>
      </div>

      <div className="projeto-item">
        <div className="projeto-conteudo">
          <h2>Dr.IAgnóstico</h2>
          <p>O Dr.IAgnóstico é um projeto de Pré-iniciação Científica com foco em Tecnologias na área da saúde. </p>
          <p>Início: 2° ano do EM.</p>
          <button 
            onClick={() => abrirProjeto("https://youtu.be/y8scGkZafuw")} 
            className="projeto-botao">
            Ver Projeto
          </button>
        </div>
        <div className="projeto-imagem">
          <img src={driagnostico} alt="Projeto 2" />
        </div>
      </div>

      <div className="projeto-item">
        <div className="projeto-conteudo">
          <h2>She Tech</h2>
          <p>O projeto SheTech foi desenvolvido no Desafio da SWI, com foco em Integrar meninas na Tecnologia.</p>
          <p>Início: 1° ano do EM.</p>
          <button 
            onClick={() => abrirProjeto("https://github.com/evellynfurtad0/SheTech")} 
            className="projeto-botao">
            Ver Projeto
          </button>
        </div>
        <div className="projeto-imagem">
          <img src={shetech} alt="Projeto 3" />
        </div>
      </div>

      <div className="projeto-item">
        <div className="projeto-conteudo">
          <h2>Uni You</h2>
          <p>Como voluntária participo do projeto UniYou,  contribuindo para que outras pessoas conheçam sobre universidades do exterior.</p>
          <p>Início: 2° ano do EM.</p>
          <button 
            onClick={() => abrirProjeto("https://www.instagram.com/uni._you?igsh=bWxtb2llbmYyaGNp")} 
            className="projeto-botao">
            Ver Projeto
          </button>
        </div>
        <div className="projeto-imagem">
          <img src={uniyou} alt="Projeto 4" />
        </div>
      </div>
    </div>
  );
};

export default Projetos;