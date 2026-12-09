import { c2211 } from './C2211.ts';
import { c2194 } from './C2194.ts';

const LABELS = ['tooltip width', 'position list', 'entry dialog selection', 'mode folder', 'address', 'cover token', 'module exterior', 'period', 'config task', 'title scope session', 'album total'];

/** Progress channel layout. */
export function c2287(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'figure' : 'format';
	return label + result + c2211(result) + c2194(input);
}
