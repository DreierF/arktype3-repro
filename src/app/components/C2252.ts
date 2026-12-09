import { c2175 } from './C2175.ts';

const LABELS = ['marker', 'dashboard rating version', 'log thread', 'disabled filter', 'role', 'default style layout', 'category tree', 'collapse folder', 'party', 'default list', 'result', 'warning column source'];

/** Editor revision issue menu. */
export function c2252(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2175(result.slice(1))].join(' ');
}
