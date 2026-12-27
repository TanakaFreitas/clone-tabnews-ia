import Confete from "./confete";
import TotalConteudos from "./total-conteudos";

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <TotalConteudos />
      <a className="botao" href="https://www.tabnews.com.br">
        Acessar o TabNews oficial
      </a>
    </main>
  );
}
