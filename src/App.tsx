import { useState } from "react";
import ImageCard from "./components/ImageCard";

type Imagem = {
  src: string;
  legenda: string;
};

function App() {
  const [imagens, setImagens] = useState<Imagem[]>([]);
  const [url, setUrl] = useState("");
  const [legenda, setLegenda] = useState("");

  function adicionarImagem() {
    if (!url || !legenda) return;

    const novaImagem = {
      src: url,
      legenda: legenda,
    };

    setImagens([...imagens, novaImagem]);

    setUrl("");
    setLegenda("");
  }

  return (
    <div>
      <h1>Galeria de Imagens</h1>

      <input
        type="text"
        placeholder="URL da imagem"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <input
        type="text"
        placeholder="Legenda"
        value={legenda}
        onChange={(e) => setLegenda(e.target.value)}
      />

      <button onClick={adicionarImagem}>
        Adicionar
      </button>

      <div>
        {imagens.map((img, index) => (
          <ImageCard
            key={index}
            src={img.src}
            legenda={img.legenda}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
