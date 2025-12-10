"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Carrinho() {
  return (
    <div>
      {/* Carrinho */}
      <section className={styles.cart}>
          <h2>Meu carrinho</h2>

          {/* Item 1 */}
          <div className={styles.item}>
            <img src="https://cdn-icons-png.flaticon.com/512/68/68752.png" alt="Carretilha" />
            <div className={styles.itemInfo}>
              <p><b>Carretilha</b> <span className={styles.discount}>-10%</span></p>
              <p>Tamanho: M | Marca: X</p>
            </div>
            <div className={styles.qty}>
              <button>-</button>
              <span>1</span>
              <button>+</button>
            </div>
            <div className={styles.price}>R$ 85</div>
          </div>

          {/* Item 2 */}
          <div className={styles.item}>
            <img src="https://cdn-icons-png.flaticon.com/512/44/44386.png" alt="Isca Artificial" />
            <div className={styles.itemInfo}>
              <p><b>Isca Artificial</b></p>
              <p>Tamanho: P | Marca: Y</p>
            </div>
            <div className={styles.qty}>
              <button>-</button>
              <span>2</span>
              <button>+</button>
            </div>
            <div className={styles.price}>R$ 25</div>
          </div>

          {/* Item 3 */}
          <div className={styles.item}>
            <img src="https://tse2.mm.bing.net/th/id/OIP.ktgSgnRWZ1Lq0LJ4nyRqSAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Vara de Pesca" />
            <div className={styles.itemInfo}>
              <p><b>Anzol</b></p>
              <p>Ficticio</p>
            </div>
            <div className={styles.qty}>
              <button>-</button>
              <span>1</span>
              <button>+</button>
            </div>
            <div className={styles.price}>R$ 10</div>
          </div>

          {/* Item 4 */}
          <div className={styles.item}>
            <img src="https://media-tge.ams3.cdn.digitaloceanspaces.com/media/8fe1c2b7dc3a3b53/600x600.jpg" alt="Kit completo" />
            <div className={styles.itemInfo}>
              <p><b>Kit completo</b></p>
              <p>Kit</p>
            </div>
            <div className={styles.qty}>
              <button>-</button>
              <span>1</span>
              <button>+</button>
            </div>
            <div className={styles.price}>R$ 350</div>
          </div>

          {/* Item 5 */}
          <div className={styles.item}>
            <img src="https://www.roofvisxl.nl//Files/2/56000/56953/ProductPhotos/448/2314634279.jpg.webp" alt="Cabana" />
            <div className={styles.itemInfo}>
              <p><b>Cabana</b></p>
              <p>Ficticio</p>
            </div>
            <div className={styles.qty}>
              <button>-</button>
              <span>1</span>
              <button>+</button>
            </div>
            <div className={styles.price}>R$ 100</div>
          </div>

        </section>

        {/* Resumo */}
        <aside className={styles.summary}>
          <h3>Resumo do pedido</h3>
          <p>Subtotal: R$ 260</p>
          <p><b>Total do pedido: R$ 260</b></p>

          <button className={styles.btn}>
            <Link href="./endereco">Finalizar compra</Link>
          </button>

          {/* Sugestões */}
          <div className={styles.suggestions}>
            <h4>Você pode gostar:</h4>

            <div className={styles.suggestionItem}>
              <img src="https://cdn-icons-png.flaticon.com/512/194/194933.png" alt="Linha de Pesca" />
              <p><b>Linha de Pesca</b></p>
              <span>R$ 15</span>
            </div>

            <div className={styles.suggestionItem}>
              <img src="https://cdn-icons-png.flaticon.com/512/2910/2910764.png" alt="Anzol" />
              <p><b>Anzol</b></p>
              <span>R$ 8</span>
            </div>

          </div>
        </aside>


    </div>
        
        


  )
}
