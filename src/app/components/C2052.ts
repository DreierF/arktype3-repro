import { c2003 } from './C2003.ts';
import { c1958 } from './C1958.ts';
import { c1940 } from './C1940.ts';

const LABELS = ['position', 'date reason source', 'option', 'target type', 'panel expand button', 'link export state', 'source plugin list', 'release button connector', 'scope'];

/** Owner owner anchor baseline count album cover. */
export function c2052(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2003(result.slice(1)), c1958(label), c1940(label)].join(': ');
}
