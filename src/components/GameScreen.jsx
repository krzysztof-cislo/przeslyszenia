import { useState, useEffect } from 'react'
import Timer from './Timer'

export default function GameScreen({
  teams,
  song,
  songNumber,
  totalSongs,
  currentTeamIndex,
  onAdjustScore,
  onNextSong,
  onReset,
}) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    setRevealed(false)
  }, [song.id])

  const embedUrl = `https://www.youtube.com/embed/${song.youtubeId}?start=${song.start}&rel=0`

  return (
    <div className="game-screen">
      <header className="scoreboard">
        <TeamPanel
          team={teams[0]}
          isActive={currentTeamIndex === 0}
          onAdd={() => onAdjustScore(0, +1)}
          onSub={() => onAdjustScore(0, -1)}
          side="left"
        />
        <div className="scoreboard-center">
          <div className="song-counter">{songNumber} / {totalSongs}</div>
          <div className="active-label">
            Zgaduje: <strong>{teams[currentTeamIndex].name}</strong>
          </div>
        </div>
        <TeamPanel
          team={teams[1]}
          isActive={currentTeamIndex === 1}
          onAdd={() => onAdjustScore(1, +1)}
          onSub={() => onAdjustScore(1, -1)}
          side="right"
        />
      </header>

      <main className="game-main">
        <div className="video-wrap">
          <iframe
            key={song.id}
            src={embedUrl}
            title={`${song.artist} – ${song.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <Timer songKey={song.id} />

        <div className="answer-section">
          {revealed ? (
            <div className="answer-reveal">
              <div className="answer-song">
                {song.artist} — <em>{song.title}</em>
              </div>
              <div className="answer-text">{song.answer}</div>
            </div>
          ) : (
            <button className="btn btn-reveal" onClick={() => setRevealed(true)}>
              👁 Pokaż odpowiedź
            </button>
          )}
        </div>

        <div className="game-footer">
          <button className="btn btn-next" onClick={onNextSong}>
            {songNumber < totalSongs ? 'Następna piosenka →' : 'Zakończ grę'}
          </button>
          <button className="btn btn-reset" onClick={() => { if (confirm('Na pewno zresetować grę?')) onReset() }}>
            Resetuj grę
          </button>
        </div>
      </main>
    </div>
  )
}

function TeamPanel({ team, isActive, onAdd, onSub, side }) {
  return (
    <div className={`team-panel team-panel-${side} ${isActive ? 'team-active' : ''}`}>
      <div className="team-name">{team.name}</div>
      <div className="team-score">{team.score}</div>
      <div className="team-controls">
        <button className="btn btn-score btn-minus" onClick={onSub}>−</button>
        <button className="btn btn-score btn-plus" onClick={onAdd}>+</button>
      </div>
    </div>
  )
}
