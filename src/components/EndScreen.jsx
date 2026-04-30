export default function EndScreen({ teams, onReset }) {
  const maxScore = Math.max(teams[0].score, teams[1].score)
  const winners = teams.filter(t => t.score === maxScore)
  const isDraw = winners.length === 2

  return (
    <div className="end-screen">
      <h1 className="end-title">Koniec gry!</h1>

      {isDraw ? (
        <div className="end-result end-draw">Remis! 🤝</div>
      ) : (
        <div className="end-result end-winner">
          🏆 Wygrywa: <strong>{winners[0].name}</strong>
        </div>
      )}

      <div className="end-scores">
        {teams.map((team, i) => (
          <div
            key={i}
            className={`end-team ${!isDraw && team.score === maxScore ? 'end-team-winner' : ''}`}
          >
            <span className="end-team-name">{team.name}</span>
            <span className="end-team-score">{team.score} pkt</span>
          </div>
        ))}
      </div>

      <button className="btn btn-start" onClick={onReset}>
        Zagraj jeszcze raz
      </button>
    </div>
  )
}
