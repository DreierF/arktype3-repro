import { c2687 } from './C2687.ts';
import { c2662 } from './C2662.ts';

const LABELS = ['created', 'log', 'parent node limit', 'test'];

/** Empty active value node issue user. */
export function c2776(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2687(result), c2662(result.slice(1))].join('/');
}
