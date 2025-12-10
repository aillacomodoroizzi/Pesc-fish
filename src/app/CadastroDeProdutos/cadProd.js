"use client";
import Image from "next/image";
import "./cadProd.css";

export default function Page() {
  return (
    <>
      <header>
        <div className="logo">
          <span>Pesc</span> FISH
        </div>

        <div className="search-bar">
          <input type="text" placeholder="Pesquise aqui" />
        </div>

        <div className="icons">🛒</div>
        <div className="user">👤</div>
      </header>

      <main>
        <section className="card">
          <Image
            className="Logo"
            src="/logo.png"
            alt="PescFishLogo"
            width={200}
            height={200}
          />

          <h1>Cadastro de Produtos</h1>
          <form>
            <div className="field">
              <label htmlFor="nome">Nome do produto</label>
              <input
                type="text"
                id="nome"
                placeholder="Digite o nome da marca"
              />
            </div>

            <div className="field">
              <label htmlFor="descricao">Descrição do produto</label>
              <textarea
                id="descricao"
                placeholder="Digite a descrição"
              ></textarea>
            </div>

            <div className="actions">
              <button type="submit" className="btn">
                Salvar e Sair
              </button>
            </div>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-links">
          <a href="#">Nos siga em nossas redes</a> |{" "}
          <a href="#">Avalie o nosso serviço</a> | <a href="#">Suporte</a>
        </div>
        <div className="social">
          <a href="#">🐦</a>
          <a href="#">📷</a>
        </div>
      </footer>
    </>
  );
}