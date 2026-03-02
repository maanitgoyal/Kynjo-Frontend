const WS_URL = "ws://3.111.95.194:8000/ws"

export function createSocket() {
  const ws = new WebSocket(WS_URL)

  ws.onopen = () => {
    console.log("✅ WebSocket connected")
  }

  ws.onclose = () => {
    console.log("❌ WebSocket disconnected")
  }

  ws.onerror = (err) => {
    console.error("WebSocket error", err)
  }

  return ws
}
