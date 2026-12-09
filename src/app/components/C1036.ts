import { c0978 } from './C0978.ts';

const LABELS = ['warning tag diff', 'toggle', 'user', 'task branch', 'time party'];

/** Album preview value author import button element. */
export function c1036(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0978(result)].join(': ');
}
