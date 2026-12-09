import { c0340 } from './C0340.ts';
import { c0352 } from './C0352.ts';
import { c0220 } from './C0220.ts';

const LABELS = ['name', 'address', 'result', 'unit version', 'header role', 'input tree', 'disabled uptake code', 'status alert', 'document total content', 'percent', 'import task'];

/** Model pattern area identifier request flag data release item. */
export function c0407(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 20 ? 'caption' : 'state';
	return label + result + c0340(result.slice(1)) + c0352(label) + c0220(input);
}
