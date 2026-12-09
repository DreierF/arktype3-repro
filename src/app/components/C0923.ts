import { c0776 } from './C0776.ts';
import { c0878 } from './C0878.ts';

const LABELS = ['asset hidden', 'history', 'party limit', 'order state', 'severity module', 'baseline'];

/** Dashboard warning compare style. */
export function c0923(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 44 ? 'depth' : 'baseline';
	return label + result + c0776(result) + c0878(input);
}
