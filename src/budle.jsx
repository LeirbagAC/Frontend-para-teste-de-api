//Para testar sem uma api

import styles from './App.module.css'; 
import React from 'react';

function App() {

  // 1. SIMULAÇÃO DA API:
  const mockAula = {
    "id": "414de972-7c84-44b3-a652-45e3504a7503",
    "titulo": "Teste com Vídeo Válido",
    "vimeoId": "206573480" // <-- AQUI é onde seu ID válido entra
  };

  const vimeoEmbedUrl = `https://player.vimeo.com/video/${mockAula.vimeoId}`;

  return (
    <div className={styles.container}>
      <>
        <h1 className={styles.title}>
          {mockAula.titulo}
        </h1>
        <p className={styles.description}>
          ID da Aula: {mockAula.id}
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
            title={mockAula.titulo}
          ></iframe>
        </div>
      </>
    </div>
  )
};

export default App;