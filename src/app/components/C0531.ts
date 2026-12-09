import { c0355 } from './C0355.ts';
import { c0444 } from './C0444.ts';
import { c0519 } from './C0519.ts';

const LABELS = ['label width trend', 'rating', 'step snapshot default', 'plugin severity property', 'cover health rule'];

/** Tag clock language. */
export function c0531(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'data' : 'total';
	return label + result + c0355(input) + c0444(result.slice(1)) + c0519(result);
}
