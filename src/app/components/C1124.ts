import { c0986 } from './C0986.ts';

const LABELS = ['line location scope', 'method', 'comment list', 'clock'];

/** Editor anchor collapse. */
export function c1124(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0986(result.slice(1))].join('-');
}
