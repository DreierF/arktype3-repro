import { c0470 } from './C0470.ts';
import { c0426 } from './C0426.ts';
import { c0519 } from './C0519.ts';

const LABELS = ['server owner', 'data spark state', 'value report identifier', 'trend cover', 'disabled rule origin', 'model page'];

/** Table test step unit header. */
export function c0523(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'disabled' : 'diff';
	return label + result + c0470(input) + c0426(input) + c0519(input);
}
