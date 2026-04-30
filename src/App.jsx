import { useState, useEffect } from 'react'
import { songs } from './data/songs'
import SetupScreen from './components/SetupScreen'
import GameScreen from './components/GameScreen'
import EndScreen from './components/EndScreen'

const STORAGE_KEY = 'przeslyszenia-game-state'

const defaultState = {
  phase: 'setup',
  teams: [{ name: '', score: 0 }, { name: '', score: 0 }],
  currentSongIndex: 0,
  currentTeamIndex: 0,
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : defaultState
  } catch {
    return defaultState
  }
}

export default function App() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  function startGame(teamNames) {
    setState({
      phase: 'playing',
      teams: [
        { name: teamNames[0], score: 0 },
        { name: teamNames[1], score: 0 },
      ],
      currentSongIndex: 0,
      currentTeamIndex: 0,
    })
  }

  function adjustScore(teamIndex, delta) {
    setState(prev => {
      const teams = prev.teams.map((t, i) =>
        i === teamIndex ? { ...t, score: Math.max(0, t.score + delta) } : t
      )
      return { ...prev, teams }
    })
  }

  function nextSong() {
    setState(prev => {
      const nextIndex = prev.currentSongIndex + 1
      if (nextIndex >= songs.length) {
        return { ...prev, phase: 'ended' }
      }
      return {
        ...prev,
        currentSongIndex: nextIndex,
        currentTeamIndex: (prev.currentTeamIndex + 1) % 2,
      }
    })
  }

  function resetGame() {
    setState(defaultState)
    localStorage.removeItem(STORAGE_KEY)
  }

  if (state.phase === 'setup') {
    return <SetupScreen onStart={startGame} />
  }

  if (state.phase === 'ended') {
    return <EndScreen teams={state.teams} onReset={resetGame} />
  }

  return (
    <GameScreen
      teams={state.teams}
      song={songs[state.currentSongIndex]}
      songNumber={state.currentSongIndex + 1}
      totalSongs={songs.length}
      currentTeamIndex={state.currentTeamIndex}
      onAdjustScore={adjustScore}
      onNextSong={nextSong}
      onReset={resetGame}
    />
  )
}
