import { useState, useEffect } from 'react';
import styles from './App.module.css'; 

function App() {
  const [aula, setAula] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const AULA_ID = '046d9ac8-ab5c-4fbb-8643-bbb81a0cba44'; 
  
  // Cole seu token aqui 
  // Gere este token no Postman logando como PROFESSOR ele expira despois de umas 24h se nào me engano
  const MEU_TOKEN_DE_TESTE = "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJnYWIyQGhlYWx0aC5jb20iLCJyb2xlIjoiUFJPRkVTU09SIiwiaWF0IjoxNzYzMjE3MjUxLCJleHAiOjE3NjMzMDM2NTF9.UrRqc_1qkVMJSAC8EAZKYuuFBgguoSziv9AMtm7xz8Ogf0moDmS1TLh7tFRfsr16tD9QjmOo55ppR-kn4J7B8g";

  useEffect(() => {
    const fetchAula = async () => {
      try {
        setLoading(true);
        
        const response = await fetch(`http://localhost:8080/aula/${AULA_ID}`, {
          headers: {
            'Authorization': `Bearer ${MEU_TOKEN_DE_TESTE}`
          }
        });
        
        if (!response.ok) {
          // Isso agora vai capturar o 401 se o token estiver errado/expirado
          // ou o 403 (Access Denied) se o token for de um 'USER'
          throw new Error(`Erro da API: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        setAula(data);
        setError(null);
      } catch (err) {
        if (err.message.includes('Failed to fetch')) {
          setError('Muito burro, dá 0 pra ele! A API não tá rodando!');
        } else {
          setError(err.message);
        }
        setAula(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAula();
  }, []); 

  const vimeoEmbedUrl = aula ? `https://player.vimeo.com/video/${aula.vimeoId}` : '';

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
              title={aula.titulo} 
            ></iframe>
          </div>
        </>
      )}
    </div>
  )
};

export default App;