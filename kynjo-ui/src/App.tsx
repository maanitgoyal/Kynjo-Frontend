import { useEffect } from "react"
import { useGameStore } from "./store/gamestore"

function App() {
  const {
    connect,
    connected,
    createRoom,
    roomCode,
    role,
    players,
  } = useGameStore()

  useEffect(() => {
    connect()
  }, [connect])

  return (
    <div style={{ padding: 40 }}>
      <div className="min-h-screen bg-black flex items-center justify-center">
      <h1 className="text-6xl font-bold text-purple-600">
        Tailwind Active
      </h1>
    </div>

      <h1>Kynjo</h1>

      {!connected && <p>Connecting...</p>}

      {connected && !roomCode && (
        <button onClick={createRoom}>Create Room</button>
      )}

      {roomCode && (
        <>
          <h2>Room Code: {roomCode}</h2>
          <p>Role: {role}</p>
          <p>Players: {players}</p>
        </>
      )}
    </div>
  )
}

export default App
