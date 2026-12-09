import { c1528 } from './C1528.ts';

const LABELS = ['total width tag', 'update', 'collapse', 'context', 'asset method project'];

/** History menu plugin entry error type archive menu branch. */
export function c1540(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1528(result.slice(1))].join('-');
}
