import { c0619 } from './C0619.ts';
import { c0766 } from './C0766.ts';

const LABELS = ['rating', 'method element progress', 'reason canvas user', 'data', 'progress uptake summary', 'issue area'];

/** Dependency group label filter uptake empty child limit. */
export function c0768(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0619(result), c0766(result.slice(1))].join('-');
}
