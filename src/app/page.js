import Header from "../components/Header";
import ContactForm from "./formContato/contatoform.js";
import Footer from "../components/footer/index.js";
import styles from "./page.module.css";
import React from "react";

export default function TelaInicial() {
  return (
    <div className={styles.background}>
      <div className={styles.menu}>
        <div className={styles.Menudropdown}>
          <button className={styles.Button_dropdown}>Pesca</button>
          <div className={styles.dropdown_content}>
            <a href="/Categorias">Carretilha</a>
            <a href="/Categorias">Molinete</a>
            <a href="/Categorias">Varas de pesca</a>
            <a href="/Categorias">Linhas de pesca</a>
            <a href="/Categorias">Isca artificial</a>
            <a href="/Categorias">Anzóis</a>
          </div>
        </div>
        <div className={styles.Menudropdown}>
          <button className={styles.Button_dropdown}>Pesqueiro</button>
          <div className={styles.dropdown_content}>
            <a href="/Categorias">Kit pesqueire</a>
            <a href="/Categorias">Boias</a>
            <a href="/Categorias">Massa para pesca</a>
            <a href="/Categorias">Colete salva vida</a>
          </div>
        </div>
        <div className={styles.Menudropdown}>
          <button className={styles.Button_dropdown}>Acessórrios</button>
          <div className={styles.dropdown_content}>
            <a href="/Categorias">Alicate de pesca</a>
            <a href="/Categorias">Caixa de pesca</a>
            <a href="/Categorias">Bolsa de pesca</a>
            <a href="/Categorias">Caixa térmica</a>
            <a href="/Categorias">Facas e canivetes</a>
            <a href="/Categorias">Lanternas</a>
            <a href="/Categorias">Suporte de vara</a>
          </div>
        </div>

        <div className={styles.Menudropdown}>
          <button className={styles.Button_dropdown}>Vestuário</button>
          <div className={styles.dropdown_content}>
            <a href="/Categorias">Camisetas</a>
            <a href="/Categorias">Capa de chuva</a>
            <a href="/Categorias">Bonés</a>
            <a href="/Categorias">Calça de pesca</a>
            <a href="/Categorias">Óculos polarizado</a>
            <a href="/Categorias">Colete salva vida</a>
            <a href="/Categorias">Luva de pesca</a>
          </div>
        </div>
        <div className={styles.Menudropdown}>
          <button className={styles.Button_dropdown}>Náutica</button>
          <div className={styles.dropdown_content}>
            <a href="/Categorias">Bote inflavel</a>
            <a href="/Categorias">Motor eletrico</a>
            <a href="/Categorias">Acessórrios</a>
          </div>
        </div>
        <div className={styles.Menudropdown}>
          <button className={styles.Button_dropdown}>Camping</button>
          <div className={styles.dropdown_content}>
            <a href="/Categorias">Barracas</a>
            <a href="/Categorias">Tendas/gazebos</a>
            <a href="/Categorias">Protetores/repelentes</a>
            <a href="/Categorias">Sacos de dormir</a>
            <a href="/Categorias">Colchôes inflaveis</a>
            <a href="/Categorias">Mochilas e bolsas</a>
            <a href="/Categorias">Termicos</a>
            <a href="/Categorias">Guarda-sol</a>
            <a href="/Categorias">Caderia de praia</a>
            <a href="/Categorias">Mergulho</a>
          </div>
        </div>
        <div className={styles.Menudropdown}>
          <a href="/Promocao" className={styles.Button_dropdown_promo}>
            Promoçoes
          </a>
        </div>
      </div>
      <div className={styles.div_produtos}>
        <h1 className={styles.titulo_div_produtos}>Produtos mais vendidos!</h1>
        <div className={styles.linha_titulo}></div>
        <div className={styles.colecao_produtos}>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
          <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>

           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
        </div>
      </div>

      <div className={styles.div_produtos}>
        <h1 className={styles.titulo_div_produtos}>Novidades!</h1>
        <div className={styles.linha_titulo}></div>
        <div className={styles.colecao_produtos}>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
           <a href="/Zoomprod">
            {" "}
            <div className={styles.card_produto}>
              <div className={styles.card_img}></div>
              <h1 className={styles.nome_produto}>Nome do produto</h1>
              <h1 className={styles.preco_produto}>$$</h1>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
