import { c1360 } from './C1360.ts';
import { c1375 } from './C1375.ts';
import { c1407 } from './C1407.ts';

const LABELS = ['field', 'scope', 'version selection', 'meter', 'test toggle', 'change total'];

/** Token widget view profile category owner. */
export function c1520(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1360(result), c1375(result), c1407(result.slice(1))].join(': ');
}
