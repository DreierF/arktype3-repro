import { c2541 } from './C2541.ts';
import { c2440 } from './C2440.ts';
import { c2493 } from './C2493.ts';

const LABELS = ['compare editor', 'anchor release event', 'card channel position', 'diff option', 'dashboard disabled input', 'module anchor duration', 'order parent comment'];

/** Check address anchor info. */
export function c2615(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'config' : 'sort';
	return label + result + c2541(result) + c2440(result.slice(1)) + c2493(result.slice(1));
}
