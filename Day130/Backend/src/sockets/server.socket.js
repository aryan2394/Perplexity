import { Server } from "socket.io";


let io;

export function initSocket(httpServer) {
    const allowedOrigins = (process.env.CLIENT_URL || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean);

    if (process.env.NODE_ENV !== "production") {
        allowedOrigins.push("http://localhost:5173");
    }

    io = new Server(httpServer, {
        cors: {
            origin: allowedOrigins.length > 0 ? allowedOrigins : true,
            credentials: true,
        },
    })

    console.log("Socket.io server is RUNNING")

    io.on("connection", (socket) => {
        console.log("A user connected: " + socket.id)
    })
}

export function getIO() {
    if (!io) {
        throw new Error("Socket.io not initialized")
    }

    return io
}