import { c0109 } from './C0109.ts';
import { c0073 } from './C0073.ts';

const LABELS = ['icon message index', 'value', 'percent bundle', 'search depth', 'widget', 'album log', 'component caption data', 'bundle'];

/** Panel archive search. */
export function c0152(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0109(input), c0073(input)].join(' ');
}
