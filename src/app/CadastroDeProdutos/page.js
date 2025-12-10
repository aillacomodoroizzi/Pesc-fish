// "use client";
// import styles from "./page.module.css";
// import Image from "next/image";

// export default function CadastroDeProdutos() {
//   return (
//     <main className={styles.main}>
//       <section className={styles.card}>
//         <Image
//           className={styles.Logo}
//           src="/logo.png"
//           alt="PescFishLogo"
//           width={200}
//           height={200}
//         />

//         <h1>Cadastro de Produtos</h1>
//         <form>
//           <div className={styles.field}>
//             <label htmlFor="nome">Nome do produto</label>
//             <input
//               type="text"
//               id="nome"
//               className={styles.inputText}
//               placeholder="Digite o nome da marca"
//             />
//           </div>

//           <div className={styles.field}>
//             <label htmlFor="descricao">Descrição do produto</label>
//             <textarea
//               id="descricao"
//               className={styles.textarea}
//               placeholder="Digite a descrição"
//             ></textarea>
//           </div>

//           <div className={styles.actions}>
//             <button type="submit" className={styles.btn}>
//               Salvar e Sair
//             </button>
//           </div>
//         </form>
//       </section>
//     </main>
//   );
// }


"use client";
import styles from "./page.module.css";
import Image from "next/image";

export default function CadastroDeProdutos() {
  return (
    <main className={styles.main}>
      <section className={styles.card}>
        <Image
          className={styles.Logo}
          src="/logo.png"
          alt="PescFishLogo"
          width={400}
          height={200}
        />

        <h1>Cadastro de Produtos</h1>
        <form>
          <div className={styles.field}>
            <label htmlFor="nome">Nome do produto</label>
            <input
              type="text"
              id="nome"
              className={styles.inputText}
              placeholder="Digite o nome da marca"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="descricao">Descrição do produto</label>
            <input
              type="text"
              id="nome2"
              className={styles.inputText}
              placeholder="Digite a descrição da marca"
            />
            {/* <textarea
              id="descricao"
              className={styles.textarea}
              placeholder="Digite a descrição"
            ></textarea> */}
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.btn}>
              Salvar e Sair
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
