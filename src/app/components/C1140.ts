import { c1131 } from './C1131.ts';
import { c0944 } from './C0944.ts';

const LABELS = ['line percent view', 'row', 'option import format', 'progress panel diff', 'directory index'];

/** Marker import clock view request name model spark. */
export function c1140(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 44) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1131(result), c0944(label)].join('/');
}
