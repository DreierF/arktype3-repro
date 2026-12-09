import { c2011 } from './C2011.ts';
import { c1934 } from './C1934.ts';

const LABELS = ['history flag flag', 'reason', 'count', 'config chart state', 'context', 'section score address', 'rating empty trend', 'code limit revision', 'message compare task', 'canvas depth reason', 'mode', 'duration author'];

/** Role directory key type query. */
export function c2024(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2011(result.slice(1)), c1934(label)].join(' ');
}
