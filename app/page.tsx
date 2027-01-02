'use client';

import { useState, useRef } from 'react';

const VERNIZ_TRACKS = [
  { title: 'Verniz', duration: '3:34' },
  { title: 'Cortes', duration: '3:44' },
  { title: 'Zolpidem', duration: '3:36' },
  { title: 'Corpos', duration: '3:24' },
];

export default function PressKit() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <main style={{ position: 'relative' }}>

      {/* Filtro que entorta as linhas das molduras, como traço de giz */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="giz" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
        </filter>
      </svg>

      {/* Áudio de Fundo Global */}
      <audio ref={audioRef} src="/trilha.mp3" loop />

      {/* Botão Flutuante de Áudio: a janela acende quando a música toca */}
      <button type="button" className="btn btn-audio" onClick={toggleAudio} aria-pressed={isPlaying}>
        <svg viewBox="0 0 30 36" aria-hidden="true">
          <path className="glass" d="M5 30V14a10 10 0 0 1 20 0v16z" />
          <path d="M5 30V14a10 10 0 0 1 20 0v16M15 4v26M5 14h20M5 22h20M2 31.5h26" fill="none" stroke="#1b1a10" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        {isPlaying ? 'Som ligado' : 'Ouvir trilha'}
      </button>

      {/* 01. CAPA HERO */}
      <section className="section section-wall hero">
        <div className="sketch">
          <div className="live-cover" role="img" aria-label="Capa do EP Verniz: uma janela acesa em uma parede verde">
            <img src="/capa-noite.webp" alt="" />
            <img className="lit" src="/capa-acesa.webp" alt="" />
            <img className="wall" src="/capa-dia.webp" alt="" />
            {['title', 'left', 'bottom', 'name', 'right'].map((part) => (
              <img key={part} className={`ink-${part}`} src="/capa-letras.webp" alt="" />
            ))}
          </div>
        </div>
        <div>
          <h1 className="toon">Sebastian e o Farol</h1>
          <h2>Verniz • Novo EP</h2>
        </div>
      </section>

      {/* 02. A BANDA E TRAJETÓRIA */}
      <section className="section">
        <div className="row">
          <div className="col col-wide">
            <div className="sketch sketch-wide">
              <img src="/banda.jpg" alt="Sebastian e o Farol" />
            </div>
          </div>
          <div className="col">
            <h2 style={{ marginBottom: '10px' }}>Trajetória Autoral</h2>
            <p className="highlight-text">Campo Mourão, PR • Desde 2018</p>
            <p className="lead">Ao longo de sua trajetória, a banda percorreu diferentes territórios do rock alternativo, ampliando referências e experiências enquanto desenvolvia seu próprio repertório.</p>
            <p>Entre palco, composição e diferentes fases da formação, esse percurso gradualmente transformou influências diversas em uma linguagem autoral própria.</p>
            <p>Verniz, o novo EP, representa o capítulo mais recente dessa trajetória, aberto pelo single Zolpidem. O trabalho nasce depois de anos explorando diferentes caminhos: não para apagar as fases anteriores, mas para mostrar como elas desembocam no presente.</p>
          </div>
        </div>
      </section>

      {/* 03. FORMAÇÃO */}
      <section className="section section-alt">
        <h2 className="formation-title">Formação</h2>
        <div className="formation-grid">
          <div>
            <div className="window"><img src="/caio.jpg" alt="Caio Larraneaga" /></div>
            <h3>Caio Larraneaga</h3>
            <p>voz / guitarra</p>
          </div>
          <div>
            <div className="window"><img src="/jose.jpg" alt="José Jr" /></div>
            <h3>José Jr</h3>
            <p>baixo</p>
          </div>
          <div>
            <div className="window"><img src="/gean.jpg" alt="Gean Razera" /></div>
            <h3>Gean Razera</h3>
            <p>bateria / voz</p>
          </div>
        </div>
      </section>

      {/* TRANSIÇÃO DISCOGRAFIA */}
      <section className="section section-lamp">
        <h2>Cinco capas. Diferentes fases.</h2>
        <h2>Uma trajetória autoral.</h2>
      </section>

      {/* 04. PRIMEIRO EP */}
      <section className="section">
        <div className="row">
          <div className="col">
            <div className="sketch sketch-square"><img src="/capa-ep1.jpg" alt="Primeiro EP" /></div>
          </div>
          <div className="col">
            <p className="highlight-text">2019 • EP</p>
            <h3>Primeiro EP</h3>
            <p className="lead">O ponto de partida.</p>
            <p>O registro inicial do caminho autoral que a banda continuaria desenvolvendo nos lançamentos seguintes. Reúne músicas fundamentais para a primeira identidade do grupo, como “Visita”, “Nem de Longe” e “Cartão-Postal”.</p>
          </div>
        </div>
      </section>

      {/* 05. CARTAS E CANÇÕES */}
      <section className="section section-alt">
        <div className="row row-reverse">
          <div className="col">
            <div className="sketch sketch-square"><img src="/capa-cartas.jpg" alt="Cartas e Canções para Estranhos" /></div>
          </div>
          <div className="col">
            <p className="highlight-text">EP • 3 faixas</p>
            <h3>Cartas e Canções para Estranhos</h3>
            <p className="lead">Um mergulho para dentro.</p>
            <p>Letras confessionais, cartas que não foram enviadas e canções que visitam lugares difíceis com delicadeza. O título e a arte reforçam uma linguagem mais íntima, ligada a relações, memória e comunicação.</p>
          </div>
        </div>
      </section>

      {/* 06. QUADROS */}
      <section className="section">
        <div className="row">
          <div className="col">
            <div className="sketch sketch-square"><img src="/capa-quadros.jpg" alt="Quadros" /></div>
          </div>
          <div className="col">
            <p className="highlight-text">Single</p>
            <h3>Quadros</h3>
            <p className="lead">Retratos de cenas e pessoas que marcaram o caminho.</p>
            <p>Aqui surge outro ponto de inflexão na trajetória autoral. Arranjos mais densos e uma produção que passa a moldar o rock da banda em novas cores, mantendo a presença humana que atravessa os trabalhos anteriores.</p>
          </div>
        </div>
      </section>

      {/* 07. ZOLPIDEM */}
      <section className="section section-zolpidem">
        <div className="row row-reverse">
          <div className="col">
            <div className="sketch sketch-square"><img src="/capa-zolpidem.jpg" alt="Zolpidem" /></div>
          </div>
          <div className="col">
            <p className="highlight-text">Single</p>
            <h3>Zolpidem</h3>
            <p className="lead">Ansiedade, insônia e fuga.</p>
            <p>Um mergulho noturno, saturado e íntimo. A imagem do single troca a ilustração dos trabalhos anteriores por uma fotografia direta — uma ruptura visual e estética que abre as portas para a próxima fase da banda.</p>
          </div>
        </div>
      </section>

      {/* 08. VERNIZ */}
      <section className="section section-wall">
        <div className="row">
          <div className="col">
            <div className="sketch sketch-square"><img src="/capa-verniz.jpg" alt="Capa do EP Verniz" /></div>
          </div>
          <div className="col">
            <p className="highlight-text" style={{ marginBottom: '10px' }}>Novo EP • 28 de dezembro de 2026</p>
            <h2 className="toon verniz-title">Verniz</h2>
            <p className="lead">Zolpidem foi apenas o primeiro sinal.</p>
            <p>Verniz aprofunda a densidade sonora da banda. O novo EP traz mais peso, equilibrando texturas ruidosas.</p>
            <ol className="tracks">
              {VERNIZ_TRACKS.map((track, index) => (
                <li key={track.title}>
                  <span>{index + 1}</span>
                  <span>{track.title}</span>
                  <span>{track.duration}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <iframe
          className="player"
          src="https://open.spotify.com/embed/album/5CYWEtT8qikI3hjfYueoqX"
          title="Ouça o EP Verniz no Spotify"
          width="100%"
          height="352"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      </section>

      {/* 09. AO VIVO */}
      <section className="section live">
        <video src="/aovivo.mp4" autoPlay muted loop playsInline />
        <div>
          <h2>Ao Vivo</h2>
        </div>
      </section>

      {/* 10. SPOTIFY / CONTATO */}
      <section className="section" style={{ alignItems: 'center', textAlign: 'center', minHeight: '50vh' }}>
        <h2 style={{ marginBottom: '16px' }}>Sebastian e o Farol</h2>
        <p style={{ marginBottom: '36px' }}>Ouça a discografia completa</p>
        <a
          className="btn btn-big"
          href="https://open.spotify.com/artist/6SKi5CS6eE65mZTKPER9cP"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ouvir no Spotify
        </a>
      </section>
    </main>
  );
}
