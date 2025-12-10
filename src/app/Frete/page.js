"use client"; // 👈 obrigatória para poder usar useState, useEffect etc.

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

export default function Frete() {
  const [freteSelecionado, setFreteSelecionado] = useState(null);
  const subtotal = 200.0;
  // https://apiprodutos-7inx.onrender.com/

  const opcoesFrete = [
    { id: "pac", nome: "Correios PAC", prazo: "7 a 10 dias úteis", valor: 25 },
    { id: "sedex", nome: "Sedex", prazo: "2 a 4 dias úteis", valor: 45 },
    { id: "transportadora", nome: "Transportadora", prazo: "3 a 5 dias úteis", valor: 35 },
    { id: "retirada", nome: "Retirada em loja/ponto parceiro", prazo: "até 24h úteis", valor: 0 },
  ];

  const valorFrete = freteSelecionado ? freteSelecionado.valor : 0;
  const total = subtotal + valorFrete;

  return (
    <div className={styles.page}>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2>Opções de Frete</h2>
          {opcoesFrete.map((frete) => (
            <div key={frete.id} className={styles.freteItem}>
              <input
                type="radio"
                id={frete.id}
                name="frete"
                value={frete.nome}
                onChange={() => setFreteSelecionado(frete)}
                className={styles.Inputs}
              />
              <label htmlFor={frete.id} className={styles.Label}>
                <strong>{frete.nome}</strong> - {frete.prazo} -{" "}
                {frete.valor === 0
                  ? "Grátis"
                  : `R$ ${frete.valor.toFixed(2).replace(".", ",")}`}
              </label>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2>Resumo do Pedido</h2>
          <div className={styles.resumoItem}>
            <span>Subtotal dos produtos:</span>
            <span>R$ {subtotal.toFixed(2).replace(".", ",")}</span>
          </div>
          <div className={styles.resumoItem}>
            <span>Frete selecionado:</span>
            <span>
              {freteSelecionado
                ? `R$ ${valorFrete.toFixed(2).replace(".", ",")}`
                : "-"}
            </span>
          </div>
          <div className={styles.resumoItem}>
            <span>Total:</span>
            <span>R$ {total.toFixed(2).replace(".", ",")}</span>
          </div>
        </section>

        <button className={styles.btn}>
          <Link href='/Carrinhos/Endereco/Frete/Pagamento'>Avançar</Link>
        </button>
      </main>
    </div>
  );
}
