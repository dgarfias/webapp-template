import jwt from 'jsonwebtoken';
import { env } from '$env/dynamic/private';

const SECRET = env.JWT_SECRET || 'default-secret';
const EXPIRES_IN = '1d'; // 1 day

export function signToken(payload: object) {
	return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
}

export function verifyToken(token: string) {
	try {
		return jwt.verify(token, SECRET);
	} catch (e) {
		return null;
	}
}

export async function hashPassword(password: string) {
	return await Bun.password.hash(password);
}

export async function verifyPassword(password: string, hash: string) {
	return await Bun.password.verify(password, hash);
}
