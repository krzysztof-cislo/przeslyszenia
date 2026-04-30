import { useState } from 'react'

export default function SetupScreen({ onStart }) {
  const [names, setNames] = useState(['', ''])

  function handleSubmit(e) {
    e.preventDefault()
    const t1 = names[0].trim() || 'Drużyna 1'
    const t2 = names[1].trim() || 'Drużyna 2'
    onStart([t1, t2])
  }

  return (
    <div className="setup-screen">
      <h1 className="setup-title">🎵 Przesłyszenia</h1>
      <p className="setup-subtitle">Zgadnij co słychać po polsku w obcojęzycznej piosence</p>
      <form onSubmit={handleSubmit} className="setup-form">
        <div className="setup-teams">
          <div className="setup-team">
            <label>Drużyna 1</label>
            <input
              type="text"
              value={names[0]}
              onChange={e => setNames([e.target.value, names[1]])}
              placeholder="np. Czerwoni"
              maxLength={30}
            />
          </div>
          <div className="setup-vs">VS</div>
          <div className="setup-team">
            <label>Drużyna 2</label>
            <input
              type="text"
              value={names[1]}
              onChange={e => setNames([names[0], e.target.value])}
              placeholder="np. Niebiescy"
              maxLength={30}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-start">
          Start gry!
        </button>
      </form>
    </div>
  )
}
