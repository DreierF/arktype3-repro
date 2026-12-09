import { c2376 } from './C2376.ts';
import { c2572 } from './C2572.ts';

const LABELS = ['group project badge', 'channel', 'link', 'view expand', 'build tag'];

/** Cover figure clock scope context. */
export function c2576(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2376(result), c2572(result.slice(1))].join(' ');
}
