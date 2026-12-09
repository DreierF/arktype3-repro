import { c0541 } from './C0541.ts';
import { c0640 } from './C0640.ts';
import { c0587 } from './C0587.ts';

const LABELS = ['state', 'party change dashboard', 'input', 'revision', 'alert compare report', 'menu', 'range'];

/** Link severity unit data exterior channel sort step label. */
export function c0671(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'percent' : 'cache';
	return label + result + c0541(label) + c0640(input) + c0587(input);
}
