import { c2430 } from './C2430.ts';
import { c2453 } from './C2453.ts';

const LABELS = ['meter', 'file', 'stage collapse', 'range state state', 'type'];

/** Area update content line. */
export function c2488(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2430(input), c2453(label)].join('-');
}
