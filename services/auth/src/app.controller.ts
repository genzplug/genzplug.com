import { Body, Controller, Get, Post } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Controller()
export class AppController {
	private readonly jwt: JwtService = new JwtService({ secret: process.env.JWT_SECRET || 'dev' });

	@Get('/health')
	health() {
		return { status: 'ok', service: 'auth', timestamp: new Date().toISOString() };
	}

	@Post('/login')
	login(@Body() body: { username: string; password: string }) {
		// Stub: accept anything non-empty
		if (!body?.username || !body?.password) {
			return { error: 'invalid_credentials' };
		}
		const token = this.jwt.sign({ sub: body.username });
		return { access_token: token };
	}
}