import { c1695 } from './C1695.ts';
import { c1688 } from './C1688.ts';

const LABELS = ['panel badge', 'key date', 'issue button', 'toggle', 'node widget exterior', 'height parent preview', 'size title cache', 'item identifier', 'option language'];

/** Panel filter badge status depth disabled model party order. */
export function c1728(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1695(input), c1688(result.slice(1))].join(' ');
}
