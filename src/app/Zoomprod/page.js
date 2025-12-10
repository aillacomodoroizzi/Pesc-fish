"use client";

import styles from "./Zoomprod.module.css";

export default function TelaInicial() {
  return (
    <div className={styles.background}>
      <div className={styles.container_img}>

        {/* Miniaturas */}
        <div className={styles.img_secundaria_div}>
          <img
            className={styles.img_secundaria}
            src="https://images.unsplash.com/photo-1604908177275-927c30bdf36a"
          />
          <img
            className={styles.img_secundaria}
            src="https://images.unsplash.com/photo-1568600891621-2d66f57af87b"
          />
          <img
            className={styles.img_secundaria}
            src="https://images.unsplash.com/photo-1601315371945-9338a5461c23"
          />
        </div>

        {/* Imagem principal */}
        <img
          className={styles.img_primaria}
          src="https://images.unsplash.com/photo-1604908177275-927c30bdf36a"
        />

        {/* Informações do produto */}
        <div className={styles.div_info_produto}>
          <div className={styles.info_produto}>
            <h1>vara de pesca</h1>
            <p>
              vara de pesca
            </p>

            <div className={styles.preco}>R$ 79,90</div>
          </div>

          <button className={styles.button_addCarrinho}>
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}
