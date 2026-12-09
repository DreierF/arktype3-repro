import { c1125 } from './C1125.ts';
import { c1111 } from './C1111.ts';
import { c0989 } from './C0989.ts';

const LABELS = ['text caption loading', 'score mode unit', 'update', 'column action path'];

/** Node card marker panel config account code. */
export function c1167(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 46 ? 'asset' : 'item';
	return label + result + c1125(input) + c1111(input) + c0989(result.slice(1));
}
