import { c0815 } from './C0815.ts';

const LABELS = ['anchor request', 'baseline', 'health widget', 'filter', 'annotation', 'value sort', 'collapse width', 'cover panel', 'total', 'dashboard', 'warning description', 'field progress line'];

/** Position path component width file rating archive depth dependency. */
export function c0864(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0815(result)].join(': ');
}
