import { c2321 } from './C2321.ts';
import { c2306 } from './C2306.ts';

const LABELS = ['step width', 'total loading path', 'model', 'entry', 'spark', 'location profile'];

/** Child message module model build. */
export function c2436(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 61) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2321(result.slice(1)), c2306(result)].join(': ');
}
