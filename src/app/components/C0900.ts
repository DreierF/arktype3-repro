import { c0873 } from './C0873.ts';
import { c0868 } from './C0868.ts';

const LABELS = ['path uptake', 'duration', 'condition default field', 'component list score', 'review input', 'rule', 'setting state', 'section tag header'];

/** Language action duration uptake layout origin error archive depth. */
export function c0900(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0873(input), c0868(label)].join('-');
}
