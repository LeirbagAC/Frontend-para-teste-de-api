import { useState, useEffect } from 'react';
import styles from './App.module.css'; 

function App() {
  const [aula, setAula] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const AULA_ID = '414de972-7c84-44b3-a652-45e3504a7503'; //Id para a identificação da aula que tu quer buscar na API

  useEffect(() => {
    // Função para buscar os dados da API
    const fetchAula = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8080/aula/${AULA_ID}`);
        
        if (!response.ok) {
          throw new Error(`Erro da API: ${response.statusText}`);
        }
        
        const data = await response.json();
        setAula(data);
        setError(null);
      } catch (err) {

        if(err.message.includes('Failed to fetch')) {
          setError('Muito burro, dá 0 pra ele! A API não tá rodando!');
        } else {
          setError(err.message);
        }

        setAula(null);
      } finally {
        setLoading(false); //Vai sempre desligar a loading, independente se deu erro ou não
      }
    };

    fetchAula();
  }, []); 

  const vimeoEmbedUrl = aula ? `https://player.vimeo.com/video/${aula.vimeoId}` : ''; //Condicional: Se o carai da aula não for null, monta a url e joga no src do iframe lá embaixo

  return (
    <div className={styles.container}>
      {loading && <h1 className={styles.title}>Carregando...</h1>}
      
      {error && <h1 className={styles.title} style={{ color: '#ff6b6b' }}>{error}</h1>}
      
      {aula && (
        <>
          <h1 className={styles.title}>
            {aula.titulo}
          </h1>
          <p className={styles.description}>
            ID da Aula: {aula.id}
          </p>
          
          <div className={styles.videoWrapper}>
            <iframe
              className={styles.iframe}
              src={vimeoEmbedUrl}
              width="640"
              height="360"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </>
      )}
    </div>
  )
};

export default App;