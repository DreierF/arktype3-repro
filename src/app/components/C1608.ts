import { c1558 } from './C1558.ts';
import { c1574 } from './C1574.ts';

const LABELS = ['marker parent', 'review chart method', 'rule caption property', 'sort', 'range action header', 'model hidden caption', 'date option'];

/** Badge description count table baseline. */
export function c1608(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1558(input), c1574(label)].join(': ');
}
