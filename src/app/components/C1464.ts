import { c1368 } from './C1368.ts';
import { c1367 } from './C1367.ts';

const LABELS = ['error input time', 'marker', 'score', 'baseline child model', 'percent', 'active', 'column user', 'type annotation', 'stage', 'summary project total', 'warning hidden'];

/** Path baseline flag change export count report cache height. */
export function c1464(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1368(result), c1367(input)].join(': ');
}
