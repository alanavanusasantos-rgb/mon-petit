import React from 'react';
import './App.css';
import logo from './assets/logopng.png'; 

const App = () => {
  const amigurumis = [
    { id: 1, nome: "Urso Teddy", preco: "139,90" },
    { id: 2, nome: "Raposinha", preco: "139,90" },
    { id: 3, nome: "Elefantinho", preco: "139,90" },
    { id: 4, nome: "Arco-íris", preco: "139,90" },
  ];

  return (
    <div className="container">
      <header className="header">
        <img src={logo} alt="Mon Petit Logo" className="logo-img" />
        <p className="slogan">amor em cada ponto.</p>
      </header>

      <section className="hero">
        <h2>Feito à Mão, com Amor e Carinho.</h2>
        <a href="https://wa.me/5554996878434" target="_blank" rel="noopener noreferrer" className="cta-button">
          Conheça Nossos Amiguinhos 🤍
        </a>
      </section>

      <main className="grid-produtos">
        {amigurumis.map((item) => (
          <div key={item.id} className="card">
            <div className="card-foto">Foto</div>
            <h4>{item.nome}</h4>
            <p className="descricao">Crochê manual, 100% algodão antialérgico</p>
            <p className="preco">R$ {item.preco}</p>
          </div>
        ))}
      </main>

      <footer className="footer">
        <p>Mon Petit - amor em cada ponto.</p>
        <p className="whatsapp">WhatsApp: (54) 996878434</p>
      </footer>
    </div>
  );
};

export default App;