"use client";

import { useEffect } from "react";
import styles from "./page.module.css"; // seu CSS module

export default function Pagamento() {



  useEffect(() => {
    // Função para mostrar os detalhes do pagamento
    function mostrarDetalhesPagamento() {
      const metodo = document.querySelector('input[name="pagamento"]:checked').value;
      const detalhes = document.querySelectorAll('.pagamento-detalhe');
      detalhes.forEach(d => d.style.display = 'none');
      const elem = document.getElementById(metodo);
      if (elem) elem.style.display = 'block';
    }})



  return (
    <div className={styles.page}>
      {/* Seleção da Forma de Pagamento */}
      <section className={styles.section}>
        <h2>Escolha a forma de pagamento</h2>
        <label><input type="radio" name="pagamento" value="cartao" defaultChecked /> Cartão de Crédito</label><br/>
        <label><input type="radio" name="pagamento" value="pix" /> PIX</label><br/>
        <label><input type="radio" name="pagamento" value="boleto" /> Boleto</label><br/>
        <label><input type="radio" name="pagamento" value="paypal" /> PayPal</label>
      </section>

      {/* Campos específicos */}
      <section className={styles.section}>
        <div id="cartao" className="pagamento-detalhe">
          <h3>Dados do Cartão</h3>
          <label>Nome no Cartão:<br/>
            <input type="text" placeholder="Nome do titular"/>
          </label><br/>
          <label>Número do Cartão:<br/>
            <input type="text" placeholder="0000 0000 0000 0000"/>
          </label><br/>
          <label>Validade:<br/>
            <input type="month"/>
          </label><br/>
          <label>CVV:<br/>
            <input type="text" placeholder="123"/>
          </label><br/>
          <label>Parcelas:<br/>
            <select>
              <option>1x sem juros</option>
              <option>2x</option>
              <option>3x</option>
            </select>
          </label>
        </div>

        <div id="pix" className="pagamento-detalhe" style={{display:'none'}}>
          <h3>Pagamento via PIX</h3>
          <p>Pague usando o QR Code abaixo:</p>
          <img src="qrcode-exemplo.png" alt="QR Code PIX"/>
          <p>Chave PIX: 123.456.789-00</p>
        </div>

        <div id="boleto" className="pagamento-detalhe" style={{display:'none'}}>
          <h3>Boleto Bancário</h3>
          <p>Clique no botão abaixo para gerar seu boleto:</p>
          <button onClick={() => alert('Boleto gerado!')}>Gerar Boleto</button>
        </div>

        <div id="paypal" className="pagamento-detalhe" style={{display:'none'}}>
          <h3>PayPal</h3>
          <p>Será redirecionado para o PayPal para concluir o pagamento.</p>
          <button onClick={() => alert('Redirecionando para PayPal')}>Pagar com PayPal</button>
        </div>
      </section>

      {/* Resumo do pedido */}
      <section className={styles.section}>
        <h2>Resumo do Pedido</h2>
        <ul>
          <li>Produto A - Quantidade: 1 - R$ 120,00</li>
        </ul>
        <p>Subtotal: <span id="subtotal"></span></p>
        <p>Frete: <span id="frete"></span></p>
        <h3>Total: <span id="total"></span></h3>
      </section>

      {/* Botão */}
      <section className={styles.section}>
        <button className="btn">Revisão do produto</button>
      </section>
    </div>
  );
}
