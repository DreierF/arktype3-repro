import { c0367 } from './C0367.ts';
import { c0496 } from './C0496.ts';

const LABELS = ['revision selection disabled', 'text', 'alert folder', 'header branch index', 'summary address change', 'info user', 'uptake active canvas'];

/** Editor user tree menu layout position. */
export function c0528(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0367(label), c0496(input)].join(': ');
}
