import { c0567 } from './C0567.ts';
import { c0587 } from './C0587.ts';
import { c0547 } from './C0547.ts';

const LABELS = ['column annotation', 'child button action', 'mode loading', 'template', 'height', 'clock header'];

/** Caption size child anchor position model active. */
export function c0600(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0567(result.slice(1)), c0587(result), c0547(label)].join(' ');
}
