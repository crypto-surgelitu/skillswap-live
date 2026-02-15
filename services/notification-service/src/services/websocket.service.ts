import { Server } from 'socket.io';
import { Logger } from '@skillswap/common';
import Redis from 'ioredis';

export class WebSocketService {
  private io: Server;
  private redis: Redis;
  private connectedUsers: Map<string, Set<string>> = new Map(); // userId -> Set<socketId>

  constructor(io: Server) {
    this.io = io;
    this.redis = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: Number(process.env.REDIS_PORT) || 6379
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket) => {
      Logger.info(\WebSocket client connected: \\);

      // Authenticate user
      socket.on('authenticate', async (data: { token: string; userId: string; tenantId: string }) => {
        try {
          // TODO: Verify JWT token
          socket.data.userId = data.userId;
          socket.data.tenantId = data.tenantId;

          // Join tenant room for multi-tenant isolation
          socket.join(\	enant:\\);
          socket.join(\user:\\);

          // Track connected user
          if (!this.connectedUsers.has(data.userId)) {
            this.connectedUsers.set(data.userId, new Set());
          }
          this.connectedUsers.get(data.userId)!.add(socket.id);

          // Store in Redis for cross-instance communication
          await this.redis.sadd(\online:tenant:\\, data.userId);

          socket.emit('authenticated', { success: true });
          
          // Notify tenant of user online status
          this.io.to(\	enant:\\).emit('user_status', {
            userId: data.userId,
            status: 'online'
          });

          Logger.info(\User authenticated: \ in tenant: \\);
        } catch (error) {
          Logger.error('Authentication failed', error);
          socket.emit('authenticated', { success: false, error: 'Authentication failed' });
          socket.disconnect();
        }
      });

      // Handle user status updates
      socket.on('update_status', (status: 'online' | 'busy' | 'offline') => {
        const { userId, tenantId } = socket.data;
        if (userId && tenantId) {
          this.io.to(\	enant:\\).emit('user_status', {
            userId,
            status
          });
          Logger.info(\User status updated: \ -> \\);
        }
      });

      // Handle typing indicators for chat
      socket.on('typing', (data: { sessionId: string; isTyping: boolean }) => {
        const { userId } = socket.data;
        socket.to(\session:\\).emit('user_typing', {
          userId,
          isTyping: data.isTyping
        });
      });

      // Join session room
      socket.on('join_session', (sessionId: string) => {
        socket.join(\session:\\);
        Logger.info(\User joined session: \\);
      });

      // Leave session room
      socket.on('leave_session', (sessionId: string) => {
        socket.leave(\session:\\);
        Logger.info(\User left session: \\);
      });

      // Handle disconnection
      socket.on('disconnect', async () => {
        const { userId, tenantId } = socket.data;
        
        if (userId) {
          const userSockets = this.connectedUsers.get(userId);
          if (userSockets) {
            userSockets.delete(socket.id);
            
            // If no more connections, mark as offline
            if (userSockets.size === 0) {
              this.connectedUsers.delete(userId);
              
              if (tenantId) {
                await this.redis.srem(\online:tenant:\\, userId);
                this.io.to(\	enant:\\).emit('user_status', {
                  userId,
                  status: 'offline'
                });
              }
            }
          }
        }

        Logger.info(\WebSocket client disconnected: \\);
      });
    });
  }

  // Send notification to specific user
  async sendToUser(userId: string, event: string, data: any) {
    this.io.to(\user:\\).emit(event, data);
    Logger.info(\Notification sent to user \: \\);
  }

  // Send notification to all users in a tenant
  async sendToTenant(tenantId: string, event: string, data: any) {
    this.io.to(\	enant:\\).emit(event, data);
    Logger.info(\Notification sent to tenant \: \\);
  }

  // Send notification to session participants
  async sendToSession(sessionId: string, event: string, data: any) {
    this.io.to(\session:\\).emit(event, data);
    Logger.info(\Notification sent to session \: \\);
  }

  // Get online users in a tenant
  async getOnlineUsers(tenantId: string): Promise<string[]> {
    return await this.redis.smembers(\online:tenant:\\);
  }

  // Check if user is online
  isUserOnline(userId: string): boolean {
    return this.connectedUsers.has(userId);
  }
}
