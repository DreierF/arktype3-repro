import { c2399 } from './C2399.ts';
import { c2421 } from './C2421.ts';
import { c2267 } from './C2267.ts';

const LABELS = ['line depth', 'branch', 'file row', 'disabled', 'trend update limit', 'data cache', 'config event', 'depth', 'author'];

/** Created diff document added. */
export function c2448(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2399(input), c2421(label), c2267(result.slice(1))].join('-');
}
