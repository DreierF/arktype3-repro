import { c2550 } from './C2550.ts';
import { c2496 } from './C2496.ts';

const LABELS = ['clock connector', 'value', 'area annotation', 'cache info', 'disabled directory count', 'status table', 'build language area', 'event search', 'info module', 'severity project dialog', 'key'];

/** Style percent period profile user order toggle component. */
export function c2664(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2550(input), c2496(label)].join('/');
}
