import { c2586 } from './C2586.ts';

const LABELS = ['width author', 'request meter', 'template', 'content category', 'collapse', 'album list channel', 'height action', 'build'];

/** Module total score. */
export function c2783(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 37 ? 'error' : 'rating';
	return label + result + c2586(input);
}
