import { c1994 } from './C1994.ts';

const LABELS = ['layout', 'issue archive', 'task title', 'collapse scope thread', 'detail category time', 'mode', 'task model tooltip', 'log', 'module'];

/** Origin exterior child connector action cache template trend search. */
export function c2012(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1994(result)].join(': ');
}
