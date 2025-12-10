import styles from "./categoria.module.css";

export default function Categoria() {
  const produtos = [
    { id: 1, nome: "Peça de Reposição Unha Brisa Marine", preco: 29.61, img: "/prod1.jpg" },
    { id: 2, nome: "Carretilha Perfil Baixo Staco 19 Rolamentos", preco: 170.91, img: "/prod2.jpg" },
    { id: 3, nome: "Peça de Reposição Unha Titan Marine", preco: 29.61, img: "/prod3.jpg" },
  ];

  return (
    <div className={styles.container}>
      
      <div className={styles.sidebar}>
        <h3 className={styles.sideTitle}>CARRETILHAS</h3>

        <h4 className={styles.filterTitle}>FILTRAR POR MARCA</h4>
        <ul className={styles.list}>
          <li>Albatroz Fishing</li>
          <li>CMIK</li>
          <li>Daisen</li>
          <li>Daiwa</li>
          <li>Deyu</li>
          <li>Fleming</li>
          <li>Kyuu</li>
          <li>Lamazon</li>
          <li>Marine Sports</li>
          <li>Shimano</li>
          <li>Staco</li>
        </ul>

        <h4 className={styles.filterTitle}>FAIXA DE PREÇOS</h4>
        <ul className={styles.list}>
          <li>De R$2,00 a R$935,00</li>
          <li>De R$935,00 a R$1.868,00</li>
          <li>De R$1.868,00 a R$2.801,00</li>
          <li>De R$2.801,00 a R$3.734,00</li>
        </ul>
      </div>

      <div className={styles.main}>
        <h1 className={styles.title}>Carretilhas</h1>

        <p className={styles.results}>Resultado 259 produtos em 11 páginas</p>

        <select className={styles.sort}>
          <option>Mais Vendido</option>
          <option>Menor Preço</option>
          <option>Maior Preço</option>
        </select>

        <div className={styles.grid}>
          {produtos.map((p) => (
            <div className={styles.card} key={p.id}>
              <img src={p.img} className={styles.img} />

              <h3 className={styles.prodName}>{p.nome}</h3>

              <p className={styles.price}>R$ {p.preco.toFixed(2)}</p>
            </div>
          ))}
        </div>

        <div className={styles.pagination}>
          <span className={styles.pageActive}>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>&gt;</span>
          <span>&gt;&gt;</span>
        </div>
      </div>

    </div>
  );
}
