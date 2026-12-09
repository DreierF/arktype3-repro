import { c2172 } from './C2172.ts';
import { c2117 } from './C2117.ts';
import { c2074 } from './C2074.ts';

const LABELS = ['format', 'revision badge', 'record', 'comment', 'pattern row', 'rating scope', 'location'];

/** Dashboard user total group type clock scope. */
export function c2228(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2172(result), c2117(result), c2074(result)].join(': ');
}
