import { c1814 } from './C1814.ts';

const LABELS = ['session baseline', 'page', 'percent', 'area'];

/** Filter category period disabled. */
export function c1852(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1814(result.slice(1))].join(': ');
}
