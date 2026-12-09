import { c2059 } from './C2059.ts';

const LABELS = ['channel condition code', 'token rating plugin', 'time', 'editor bundle', 'error', 'hidden', 'node role', 'branch language', 'hidden warning', 'list query'];

/** Asset height score uptake. */
export function c2064(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2059(input)].join('/');
}
