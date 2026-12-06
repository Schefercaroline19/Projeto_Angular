import { Link } from 'react-router-dom';

function NaoEncontrada() {
  return (
    <section className="pagina-nao-encontrada">
      <p className="codigo-erro">404</p>
      <h2>Esta página não foi encontrada</h2>
      <p>O endereço pode ter mudado ou não existir. Confira o link ou volte para o início do portfólio.</p>
      <Link to="/">Voltar para o início</Link>
    </section>
  );
}

export default NaoEncontrada;
