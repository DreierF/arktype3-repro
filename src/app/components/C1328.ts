import { c1326 } from './C1326.ts';
import { c1265 } from './C1265.ts';

const LABELS = ['record document', 'toggle role canvas', 'sort error', 'key thread title', 'build', 'note', 'data', 'status header report', 'empty file range', 'code', 'line width'];

/** Template config server flag. */
export function c1328(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1326(result), c1265(input)].join('-');
}
