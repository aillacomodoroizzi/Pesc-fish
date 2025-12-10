import Link from "next/link";
import React from "react";
import "./login.module.css";

export default function Login() {
  return (
    <div className="background">
        <img src='./logo.png' alt="" />

      <div className="login-box">
        <div className="avatar">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="Avatar"
          />
        </div>

        <form>
          <label htmlFor="email">E-mail ou Usuário</label>
          <input
            type="text"
            id="email"
            placeholder="Digite seu e-mail ou usuário"
          />

          <label htmlFor="senha">Senha</label>
          <input
            type="password"
            id="senha"
            placeholder="Digite sua senha"
          />

          <button type="submit" className="BtnLogin">
            Continuar
          </button>

          <div className="links">
            <a href="../esqueci/esqueci.html">Esqueceu a senha?</a>
            <Link href="/criarConta">Criar Conta</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
