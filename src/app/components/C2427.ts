import { c2309 } from './C2309.ts';
import { c2341 } from './C2341.ts';
import { c2335 } from './C2335.ts';

const LABELS = ['note note', 'canvas dependency report', 'time hidden', 'import widget check', 'result', 'template header', 'widget limit', 'percent label', 'active', 'empty width'];

/** Value exterior toggle. */
export function c2427(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'category' : 'chart';
	return label + result + c2309(result) + c2341(input) + c2335(result);
}
