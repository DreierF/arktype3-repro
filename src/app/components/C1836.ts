import { c1689 } from './C1689.ts';

const LABELS = ['unit depth', 'percent', 'date menu', 'build', 'comment update', 'archive marker marker', 'property setting model'];

/** Format filter branch annotation category comment component. */
export function c1836(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1689(result.slice(1))].join('-');
}
