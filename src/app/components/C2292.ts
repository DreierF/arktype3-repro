import { c2258 } from './C2258.ts';
import { c2137 } from './C2137.ts';

const LABELS = ['area tag', 'directory', 'review session height', 'depth', 'channel user rule', 'format', 'name field', 'chart label count'];

/** Exterior version level album trend progress. */
export function c2292(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2258(result), c2137(label)].join('/');
}
