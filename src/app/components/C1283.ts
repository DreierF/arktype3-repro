import { c1095 } from './C1095.ts';
import { c1122 } from './C1122.ts';
import { c1178 } from './C1178.ts';

const LABELS = ['created error history', 'query event filter', 'item search loading', 'compare', 'exterior view title', 'canvas', 'badge column', 'change header origin'];

/** Profile widget change archive element line position trend tooltip. */
export function c1283(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'rule' : 'model';
	return label + result + c1095(input) + c1122(label) + c1178(input);
}
