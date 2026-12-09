import { c1056 } from './C1056.ts';

const LABELS = ['clock time description', 'config figure', 'title', 'file album filter', 'line', 'progress text', 'uptake meter setting', 'score', 'duration style', 'layout template'];

/** Branch view key. */
export function c1188(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1056(input)].join(': ');
}
