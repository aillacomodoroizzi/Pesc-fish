"use client";
import Link from 'next/link';
import styles from './page.module.css';
import { useState, useEffect } from 'react';

export default function Endereco() {
  const [cep, setCep] = useState('01001000');
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState(""); 
  const [erro, setErro] = useState(null);
  const [complemento, setComplemento] = useState("");
  const [numero, setNumero] = useState("");
  const [enderecoCompleto, setEnderecoCompleto] = useState("");

  // Busca automática quando o CEP tiver 8 dígitos
  useEffect(() => {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length === 8) {
      buscarCep();
    }
  }, [cep]);

  async function buscarCep() {
    try {
      const cepLimpo = cep.replace(/\D/g, "");
      const response = await fetch(`https://brasilapi.com.br/api/cep/v1/${cepLimpo}`);

      if (!response.ok) {
        setErro("CEP não encontrado");
        limparCampos();
        return;
      }

      const data = await response.json();

      if (!data || !data.cep) {
        setErro("CEP não encontrado");
        limparCampos();
        return;
      }

      setLogradouro(data.street || "");
      setBairro(data.neighborhood || "");
      setCidade(data.city || "");
      setEstado(data.state || "");
      setErro(null);

      atualizarEnderecoCompleto(data.street, numero, complemento, data.neighborhood, data.city, data.state);

    } catch (error) {
      console.error(error);
      setErro("Erro ao buscar CEP, tente novamente");
      limparCampos();
    }
  }

  function limparCampos() {
    setLogradouro("");
    setBairro("");
    setCidade("");
    setEstado("");
    setEnderecoCompleto("");
  }

  function atualizarEnderecoCompleto(log, num, comp, bai, cid, est) {
    let completo = "";
    if (log) completo += log;
    if (num) completo += `, ${num}`;
    if (comp) completo += `, ${comp}`;
    if (bai) completo += ` - ${bai}`;
    if (cid) completo += `, ${cid}`;
    if (est) completo += `/${est}`;
    setEnderecoCompleto(completo);
  }

  // Atualiza endereço completo sempre que campos são alterados
  useEffect(() => {
    atualizarEnderecoCompleto(logradouro, numero, complemento, bairro, cidade, estado);
  }, [logradouro, numero, complemento, bairro, cidade, estado]);

  return (
    <div className={styles.container}>
      <h2>Digite seu endereço abaixo</h2>

      <div className={`${styles.formGroup} ${styles.row}`}>
        <div className={styles.formGroup}>
          <label htmlFor="cep">CEP:</label>
          <input 
            id="cep" 
            type="text" 
            placeholder="00000-000"  
            value={cep}
            onChange={(e) => setCep(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Buscar:</label>
          <button 
            className={styles.btn} 
            type="button" 
            onClick={buscarCep}
          >
            Buscar
          </button>
        </div>
      </div>

      

      <div className={styles.formGroup}>
        <label htmlFor="rua">Rua / Avenida:</label>
        <input 
          id="rua" 
          type="text" 
          placeholder="Digite o nome da rua" 
          value={logradouro} 
          onChange={(e) => setLogradouro(e.target.value)}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="numero">Número:</label>
          <input 
            id="numero" 
            type="text" 
            placeholder="Ex: 123" 
            value={numero} 
            onChange={(e) => setNumero(e.target.value)} 
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="complemento">Complemento:</label>
          <input
            id="complemento"
            type="text"
            placeholder="Apto, Bloco, Casa... (opcional)"
            value={complemento}
            onChange={(e) => setComplemento(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="bairro">Bairro:</label>
        <input 
          id="bairro" 
          type="text" 
          placeholder="Digite o bairro" 
          value={bairro} 
          onChange={(e) => setBairro(e.target.value)} 
        />
      </div>

      <div className={styles.row}>
        <div className={styles.formGroup}>
          <label htmlFor="cidade">Cidade:</label>
          <input 
            id="cidade" 
            type="text" 
            placeholder="Digite a cidade" 
            value={cidade} 
            onChange={(e) => setCidade(e.target.value)} 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="estado">Estado:</label>
          <select 
            id="estado" 
            value={estado} 
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="">Selecione</option>
            <option>AC</option><option>AL</option><option>AP</option><option>AM</option>
            <option>BA</option><option>CE</option><option>DF</option><option>ES</option>
            <option>GO</option><option>MA</option><option>MT</option><option>MS</option>
            <option>MG</option><option>PA</option><option>PB</option><option>PR</option>
            <option>PE</option><option>PI</option><option>RJ</option><option>RN</option>
            <option>RS</option><option>RO</option><option>RR</option><option>SC</option>
            <option>SP</option><option>SE</option><option>TO</option>
          </select>
        </div>
      </div>


      <Link href='/Carrinhos/Endereco/Frete' className={styles.btn}>
        Avançar
      </Link>

      {erro && <p className={styles.erro}>{erro}</p>}
    </div>
  );
}
