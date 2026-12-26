import { useEffect, useRef, useState } from 'react'
import EveningScene from './EveningScene.jsx'
import { ClosingDoorScene, LeavingScene, NightScene, OpenDoorScene } from './ReelScenes.jsx'

const moments = [
  {
    time: '18:00',
    mood: 'Doce',
    phrase: 'A porta ainda esta aberta.',
    notes: [
      ['Lavanda', 'leve e limpa, a calma do fim de tarde'],
      ['Ameixa negra', 'doce, mas ja escura: a primeira pista'],
    ],
  },
  {
    time: '20:00',
    mood: 'Envolvente',
    phrase: 'A porta se fecha.',
    notes: [
      ['Tuberosa', 'flor branca e cremosa, cheia de presenca'],
      ['Incenso', 'fumaca que esconde: a virada'],
    ],
  },
  {
    time: '22:00',
    mood: 'Misterioso',
    phrase: 'A noite se abre.',
    notes: [
      ['Patchouli', 'madeira escura, a lembranca que fica'],
      ['Ambar', 'calor que envolve aos poucos'],
      ['Couro', 'elegante e seco, como um bom casaco'],
      ['Baunilha', 'so um fio, lembranca do comeco'],
    ],
  },
]

const reel = [
  { Scene: OpenDoorScene, title: 'Porta aberta', seconds: '0 a 3s', text: 'Fim de tarde no quarto. O frasco espera na penteadeira.' },
  { Scene: LeavingScene, title: 'Ela sai', seconds: '3 a 7s', text: 'Ela sai e puxa a porta. Nao vemos o rosto nem o destino.' },
  { Scene: ClosingDoorScene, title: 'A porta se fecha', seconds: '7 a 11s', text: 'Na rua, a luz vira um fio. Um segundo de silencio.' },
  { Scene: NightScene, title: 'A noite se abre', seconds: '11 a 15s', text: 'A lua surge no frasco. Entram o nome e a frase.' },
]

const pollAnswers = [
  { label: 'Boina', result: 'A boina chama o olhar quando voce chega.' },
  { label: 'Perfume', result: 'O perfume fica na memoria quando voce vai.' },
]

function momentAt(progress) {
  if (progress < 34) return 0
  return progress < 75 ? 1 : 2
}

function PerfumeCampaign() {
  const [progress, setProgress] = useState(0)
  const [vote, setVote] = useState(null)
  const animation = useRef(0)
  const selected = momentAt(progress)
  const moment = moments[selected]

  useEffect(() => () => cancelAnimationFrame(animation.current), [])

  function dragTo(event) {
    cancelAnimationFrame(animation.current)
    setProgress(Number(event.target.value))
  }

  function goTo(target) {
    cancelAnimationFrame(animation.current)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reducedMotion ? 1 : 900
    const startedAt = performance.now()

    function animate(now) {
      const elapsed = Math.max(0, Math.min(1, (now - startedAt) / duration))
      setProgress(Math.round(progress + (target - progress) * elapsed))
      if (elapsed < 1) animation.current = requestAnimationFrame(animate)
    }

    animation.current = requestAnimationFrame(animate)
  }

  return (
    <main className="perfume-page">
      <nav className="bar" aria-label="Campanha">
        <a href="#campanhas">← Voltar ao atelier</a>
        <span>Maison Lavande · Perfume de fim de tarde</span>
      </nav>

      <section className="stage">
        <svg
          viewBox="0 0 600 760"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Frasco redondo com o ceu de Paris dentro, em uma varanda"
        >
          <EveningScene progress={progress} />
        </svg>
        <div className="tell">
          <h1 id="perfume-title" tabIndex="-1">Dix-huit heures</h1>
          <p className="line">A porta se fecha. A noite se abre.</p>
          <p className="who">O perfume comeca doce, fica envolvente e termina em misterio.</p>

          <div className="hours" role="group" aria-label="Horarios">
            {moments.map((item, index) => (
              <button key={item.time} type="button" aria-pressed={index === selected} onClick={() => goTo(index * 50)}>
                <b>{item.time}</b>{item.mood}
              </button>
            ))}
          </div>

          <label htmlFor="perfume-hour">Arraste para fechar a porta</label>
          <input
            id="perfume-hour"
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={dragTo}
            aria-valuetext={`${moment.time}, ${moment.mood}`}
          />

          <div className="now" aria-live="polite">
            <h2>{moment.phrase}</h2>
            <dl>
              {moment.notes.map(([name, effect]) => <div key={name}><dt>{name}</dt><dd>{effect}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="reel">
        <div className="wrap">
          <h2>O Reel em quatro cenas</h2>
          <p>Quinze segundos. Na terceira cena a tela quase apaga, e a espera faz o publico ficar ate o fim.</p>
          <ol className="frames">
            {reel.map(({ Scene, title, seconds, text }) => (
              <li key={title}>
                <svg viewBox="0 0 270 480" aria-hidden="true"><Scene /></svg>
                <b>{title}</b>
                <small>{seconds}</small>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stories">
        <div className="wrap">
          <h2>Tres stories para conversar</h2>
          <div className="trio">
            <article>
              <span>Enquete</span>
              <h3>Qual e o seu toque final antes de sair?</h3>
              <div>
                <div className="poll">
                  {pollAnswers.map((answer, index) => (
                    <button key={answer.label} type="button" aria-pressed={vote === index} onClick={() => setVote(index)}>{answer.label}</button>
                  ))}
                </div>
                <p className="vote" aria-live="polite">{vote === null ? 'Toque em uma resposta.' : pollAnswers[vote].result}</p>
              </div>
            </article>
            <article>
              <span>Pergunta</span>
              <h3>Que musica toca enquanto voce se arruma?</h3>
              <div className="sticker">As respostas viram playlist</div>
            </article>
            <article>
              <span>Convite</span>
              <h3>Marque a amiga que ja esta atrasada.</h3>
              <div className="sticker">@ marcar amiga</div>
            </article>
          </div>
        </div>
      </section>

      <section className="end">
        <p>A porta se fecha.<br />A noite se abre.</p>
        <small>#DixHuitHeures #ParisComIdeias #AtelierLumiere</small>
        <a href="#campanhas">Voltar ao atelier</a>
      </section>
    </main>
  )
}

export default PerfumeCampaign
