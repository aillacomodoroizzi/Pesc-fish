"use client";

import styles from "./page.module.css";

export default function Promocoes() {
  // Simulação de produtos — substitua pela API depois
  const produtos = [
    {
      id: 1,
      nome: "Carretilha Shimano FX",
      precoAntigo: 289.9,
      precoNovo: 199.9,
      img: "/prod_carretilha.jpg",
    },
    {
      id: 2,
      nome: "Kit 50 Iscas Artificiais Premium",
      precoAntigo: 159.9,
      precoNovo: 99.9,
      img: "/prod_iscas.jpg",
    },
    {
      id: 3,
      nome: "Vara de Pesca 1.80m Carbono",
      precoAntigo: 249.9,
      precoNovo: 179.9,
      img: "/prod_vara.jpg",
    },
    {
      id: 4,
      nome: "Caixa Organizadora de Pesca 3 andares",
      precoAntigo: 199.9,
      precoNovo: 139.9,
      img: "/prod_caixa.jpg",
      
    },
    {
      id: 5,
      nome: "Carretilha Shimano",
      precoAntigo: 299.9,
      precoNovo: 169.9,
      img: "/prod_caixa.jpg",
      
    },
    {
      id: 6,
      nome: "Kit 60 iscas artificiais",
      precoAntigo: 299.9,
      precoNovo: 158.9,
      img: "/prod_caixa.jpg",
      
    },{
      id: 7,
      nome: "Caixa organizadora de plastico",
      precoAntigo: 29.9,
      precoNovo: 19.9,
      img: "/prod_caixa.jpg",
      
    },
  ];

  return (
    <div className={styles.promocao_container}>
      <h1 className={styles.titulo_promo}>Promoções Especiais</h1>
      <div className={styles.linha}></div>

      <div className={styles.grid_produtos}>
        {produtos.map((p) => (
          <div className={styles.card} key={p.id}>
            <div className={styles.tag_promo}>PROMOÇÃO</div>
            <a href="/Zoomprod">
              <div
                className={styles.card_img}
                style={{ backgroundImage: `url(${p.img})` }}
              ></div>
            </a>

            <div className={styles.card_nome}>{p.nome}</div>
            <div className={styles.preco_antigo}>
              R$ {p.precoAntigo.toFixed(2)}
            </div>
            <div className={styles.preco_novo}>R$ {p.precoNovo.toFixed(2)}</div>

            <button className={styles.botao_comprar}>
              Adicionar ao Carrinho
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
