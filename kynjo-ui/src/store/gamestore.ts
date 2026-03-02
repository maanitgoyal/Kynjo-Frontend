import { create } from "zustand";

type Role = "host" | "participant" | "mc" | null

interface GameState {
    socket: WebSocket | null
    connected: boolean

    roomCode: string | null
    role: Role
    players: number

    connect: () => void
    createRoom: () => void
    joinRoom: (code: string, name: string) => void
}

const WS_URL = "ws://3.111.95.194:8000/ws"

export const useGameStore = create<GameState>((set, get) => ({
    socket: null,
    connected: false,
    roomCode: null,
    role: null,
    players: 0,
    connect: () => {
        console.log("👉 connect() called")
        if (get().socket) return
        const ws = new WebSocket(WS_URL)
        ws.onopen = () => {
            console.log("WS Connected")
            set({socket: ws, connected: true})
        }
        ws.onclose = () => {
            console.log("❌ WS disconnected")
            set({ socket: null, connected: false })
        }
        ws.onmessage = (event) => {
            const msg = JSON.parse(event.data)
            console.log("Message:", msg)

            switch (msg.type) {
                case "room_created":
                    set({
                        roomCode: msg.data.code,
                        role: "host",
                    })
                    break
                case "room_joined":
                    set({
                        roomCode: msg.data.code,
                        players: msg.data.players,
                    })
                    break
                case "error":
                    alert(msg.data.message)
                    break
                default:
                    break;
            }
        }
    },
    createRoom: () => {
        const ws = get().socket
        if (!ws) return
        ws.send(JSON.stringify({type: "create_room"}))
    },
    joinRoom: (code, name) => {
        const ws = get().socket
        if (!ws) return
        ws.send(
            JSON.stringify({
                type: "join_room",
                data: {code, name}
            })
        )
    }
}))