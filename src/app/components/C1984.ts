import { c1885 } from './C1885.ts';

const LABELS = ['view status table', 'selection', 'code', 'key state', 'depth value archive', 'property'];

/** Diff review duration. */
export function c1984(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1885(result.slice(1))].join(': ');
}
