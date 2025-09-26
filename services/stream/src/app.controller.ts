import { Controller, Get, Query } from '@nestjs/common';
import { AccessToken } from 'livekit-server-sdk';

@Controller()
export class AppController {
	@Get('/health')
	health() {
		return { status: 'ok', service: 'stream', timestamp: new Date().toISOString() };
	}

	@Get('/token')
	getToken(@Query('identity') identity: string) {
		const apiKey = process.env.LIVEKIT_API_KEY || 'dev_key';
		const apiSecret = process.env.LIVEKIT_API_SECRET || 'dev_secret';
		const roomName = 'demo';
		const at = new AccessToken(apiKey, apiSecret, {
			identity: identity || 'guest',
		});
		at.addGrant({ roomJoin: true, room: roomName, canPublish: true, canSubscribe: true });
		return { token: at.toJwt() };
	}
}