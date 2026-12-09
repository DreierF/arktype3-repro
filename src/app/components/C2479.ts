import { c2386 } from './C2386.ts';

const LABELS = ['channel snapshot stage', 'step album', 'baseline', 'user row default', 'default progress', 'item origin'];

/** Project node loading import index. */
export function c2479(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'error' : 'role';
	return label + result + c2386(result.slice(1));
}
