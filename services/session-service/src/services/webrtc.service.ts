import { Server, Socket } from 'socket.io';
import { Logger } from '@skillswap/common';

export class WebRTCService {
  private io: Server;
  private activeSessions: Map<string, any> = new Map();

  constructor(io: Server) {
    this.io = io;
    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket: Socket) => {
      Logger.info(\WebRTC client connected: \\);

      socket.on('join-session', (data: { sessionId: string; userId: string }) => {
        socket.join(data.sessionId);
        socket.to(data.sessionId).emit('user-joined', { userId: data.userId, socketId: socket.id });
      });

      socket.on('offer', (data: any) => {
        socket.to(data.sessionId).emit('offer', { offer: data.offer, socketId: socket.id });
      });

      socket.on('answer', (data: any) => {
        socket.to(data.sessionId).emit('answer', { answer: data.answer, socketId: socket.id });
      });

      socket.on('ice-candidate', (data: any) => {
        socket.to(data.sessionId).emit('ice-candidate', { candidate: data.candidate });
      });

      socket.on('disconnect', () => {
        Logger.info(\Client disconnected: \\);
      });
    });
  }
}
