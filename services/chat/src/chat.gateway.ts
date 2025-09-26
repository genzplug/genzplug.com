import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer, MessageBody } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
	@WebSocketServer()
	server!: Server;

	handleConnection() {}

	handleDisconnect() {}

	@SubscribeMessage('chat:message')
	handleChat(@MessageBody() payload: { room: string; user: string; message: string }) {
		if (!payload?.room || !payload?.message) return;
		this.server.to(payload.room).emit('chat:message', {
			user: payload.user || 'guest',
			message: payload.message,
			timestamp: Date.now(),
		});
	}
}