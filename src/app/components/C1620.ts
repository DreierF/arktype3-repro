import { c1494 } from './C1494.ts';
import { c1535 } from './C1535.ts';

const LABELS = ['score source', 'spark update active', 'mode', 'caption module depth', 'text code task', 'header', 'request', 'component state', 'project', 'column index table'];

/** Owner badge description label status clock table event sort. */
export function c1620(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1494(result.slice(1)), c1535(result)].join('-');
}
