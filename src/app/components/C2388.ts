import { c2290 } from './C2290.ts';
import { c2246 } from './C2246.ts';

const LABELS = ['cache baseline', 'hidden', 'limit role time', 'loading branch period'];

/** Child page marker format cache. */
export function c2388(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2290(result.slice(1)), c2246(label)].join('-');
}
