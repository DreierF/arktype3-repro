import { c1403 } from './C1403.ts';

const LABELS = ['flag', 'plugin', 'summary export date', 'review bundle date', 'scope'];

/** Loading task target bundle selection. */
export function c1576(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1403(result)].join('-');
}
