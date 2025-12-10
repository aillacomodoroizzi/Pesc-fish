import styles from "./Header.module.css";
import { ShoppingCart } from "lucide-react"; // ícone do carrinho (se usar lucide)

export default function Header() {
  return (
    <header className={styles.header}>
      {/* LOGO */}
      <a href="/#">
        <div className={styles.logo_area}>
          <img src="/logo_pesfish.png" alt="logo" className={styles.logo} />
        </div>
      </a>

      {/* BARRA DE PESQUISA */}
      <div className={styles.search_container}>
        <input
          className={styles.search_bar}
          placeholder="O que você procura?"
        />
        <button className={styles.search_btn}>🔍</button>
      </div>

      {/* CARRINHO + PERFIL */}
      <div className={styles.actions}>
        <div className={styles.cart}>
          <a href="/Carrinhos">
            {" "}
            <ShoppingCart size={26} />
          </a>
        </div>
        <a href="/login-izaias"><div className={styles.profile}></div></a>
        
      </div>
    </header>
  );
}
