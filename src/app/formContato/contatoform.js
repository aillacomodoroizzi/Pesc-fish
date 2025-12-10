export default function ContactForm() {
  return (
    <div
      className="bg-cover bg-center min-h-screen p-6 flex flex-col items-center"
      style={{ backgroundImage: "url('/fish-bg.jpg')" }}
    >
      <div className="bg-white bg-opacity-90 shadow-lg rounded-lg p-6 mt-8 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Lado Esquerdo */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Atendimento ao cliente</h2>
          <p className="text-gray-700 mb-4">
            Preencha o formulário ou entre em contato conosco através dos nossos meios de comunicação:
          </p>
          <div className="space-y-4">
            <div>
              <strong>Envie-nos um E-mail:</strong>
              <p className="text-blue-700">PescFish.empresa@gmail.com</p>
            </div>
            <div>
              <strong>Atendimento via WhatsApp:</strong>
              <p>(XX) XXXX-XXXX</p>
            </div>
            <div>
              <strong>Atendimento via Telefone:</strong>
              <p>(XX) XXXX-XXXX</p>
            </div>
          </div>
        </div>

        {/* Lado Direito */}
        <form className="flex flex-col space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Assunto:</label>
            <select className="w-full border border-gray-300 rounded p-2">
              <option>Selecione o assunto</option>
              <option>Dúvidas</option>
              <option>Reclamações</option>
              <option>Suporte</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-semibold">Nº do pedido:</label>
            <input
              type="text"
              placeholder="Digite o número do pedido"
              className="w-full border border-gray-300 rounded p-2"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Mensagem:</label>
            <textarea
              placeholder="Digite aqui sua mensagem!"
              className="w-full border border-gray-300 rounded p-2 min-h-[120px]"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            Enviar mensagem
          </button>
        </form>
      </div>
    </div>
  );
}
