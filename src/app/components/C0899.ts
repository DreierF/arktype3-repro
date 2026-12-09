import { c0792 } from './C0792.ts';
import { c0835 } from './C0835.ts';
import { c0878 } from './C0878.ts';

const LABELS = ['rating', 'line album', 'column disabled', 'loading name', 'task file baseline', 'style', 'name', 'import role', 'warning', 'expand cover marker', 'report'];

/** Rating anchor parent cover author state text. */
export function c0899(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 41 ? 'severity' : 'type';
	return label + result + c0792(input) + c0835(result.slice(1)) + c0878(result);
}
