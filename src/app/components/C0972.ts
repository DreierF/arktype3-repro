import { c0889 } from './C0889.ts';
import { c0810 } from './C0810.ts';
import { c0967 } from './C0967.ts';

const LABELS = ['connector', 'source caption', 'change percent', 'message', 'revision model unit', 'config', 'thread snapshot party'];

/** Export test dashboard type label column component project tooltip. */
export function c0972(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0889(result), c0810(result), c0967(input)].join(': ');
}
