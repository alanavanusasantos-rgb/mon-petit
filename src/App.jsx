import './App.css';
import logopng from './assets/logopng.png';
import boneca1 from './assets/boneca1.jpeg';
import chavcuiamarrom from './assets/chavcuiamarrom.jpeg';
import chavcuiarosa from './assets/chavcuiarosa.jpeg';
import chavcacto from './assets/chavcacto.jpeg';

const App = () => {
  const amigurumis = [
    { id: boneca1, nome: "Boneca Yoga", preco: "150,00", desc: "Feita em algodão, aprox. 20cm, perfeita para decorar." },
    { id: chavcuiamarrom, nome: "Chaveiro Cuia Marrom", preco: "15,00", desc: "Chaveiro artesanal detalhado, tema chimarrão." },
    { id: chavcuiarosa, nome: "Chaveiro Cuia Rosa", preco: "15,00", desc: "Chaveiro artesanal delicado, tom rosa suave." },
    { id: chavcacto, nome: "Chaveiro Cacto", preco: "15,00", desc: "Mini cacto em crochê, acessório charmoso." },
  ];

  const gerarLinkWhatsApp = (nome) => {
    const msg = `Olá! Gostaria de fazer um pedido do produto: ${nome}`;
    return `https://wa.me/5554996878434?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="container">
      <header className="header">
        <img src={logopng} alt="Mon Petit" className="logo-header" />
      </header>

      <section className="hero">
        <h2>Feito à Mão, com Amor e Carinho.</h2>
        {/* O botão voltou aqui! */}
        <a href="https://wa.me/5554996878434" target="_blank" rel="noopener noreferrer" className="cta-button">
          Conheça Nossos Amiguinhos 🤍
        </a>
      </section>

      <main className="grid-produtos">
        {amigurumis.map((item) => (
          <div key={item.nome} className="card">
            <img src={item.id} alt={item.nome} className="card-foto" />
            <h4>{item.nome}</h4>
            <p className="descricao">{item.desc}</p>
            <p className="preco">R$ {item.preco}</p>
            <a href={gerarLinkWhatsApp(item.nome)} target="_blank" rel="noopener noreferrer" className="btn-pedido">
              Pedir pelo WhatsApp
            </a>
          </div>
        ))}
      </main>

      <section className="novidades">
        <h3>Em breve, muitas novidades!</h3>
        <p>
          Estamos trabalhando para trazer peças lindas e que sejam mais que um mimo; 
          seja um presente que traz sentimentos e lembranças afetuosas. 🤍
        </p>
      </section>

      <footer className="footer">
        <p>Desenvolvido por Alana Santos</p>
      </footer>
    </div>
  );
};

export default App;