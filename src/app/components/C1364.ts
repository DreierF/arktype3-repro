import { c1245 } from './C1245.ts';
import { c1283 } from './C1283.ts';
import { c1233 } from './C1233.ts';

const LABELS = ['column role', 'created row', 'issue', 'uptake text', 'cover time', 'identifier title spark', 'compare element', 'header', 'marker', 'disabled baseline'];

/** Mode height dialog type. */
export function c1364(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1245(result), c1283(label), c1233(result)].join(' ');
}
