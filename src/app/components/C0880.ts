import { c0705 } from './C0705.ts';

const LABELS = ['percent key position', 'index node header', 'code duration note', 'history error record', 'flag', 'time'];

/** Column request thread scope progress layout. */
export function c0880(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0705(result)].join(': ');
}
