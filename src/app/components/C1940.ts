import { c1747 } from './C1747.ts';
import { c1786 } from './C1786.ts';

const LABELS = ['diff area', 'item', 'duration event result', 'remark identifier marker', 'order element clock', 'health pattern task', 'clock depth'];

/** User compare percent report. */
export function c1940(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1747(input), c1786(result.slice(1))].join(': ');
}
