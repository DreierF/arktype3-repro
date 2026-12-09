import { c1789 } from './C1789.ts';
import { c1730 } from './C1730.ts';

const LABELS = ['branch', 'page cache', 'list', 'step filter step', 'warning', 'address', 'table area', 'address toggle'];

/** Loading item total user index canvas header panel state. */
export function c1892(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1789(input), c1730(result.slice(1))].join('-');
}
