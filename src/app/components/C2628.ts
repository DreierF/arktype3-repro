import { c2611 } from './C2611.ts';
import { c2573 } from './C2573.ts';

const LABELS = ['header', 'height', 'filter', 'dependency target key', 'note progress exterior', 'tooltip text channel'];

/** Tooltip target preview marker figure tooltip. */
export function c2628(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2611(label), c2573(result.slice(1))].join('-');
}
