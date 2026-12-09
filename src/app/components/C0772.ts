import { c0583 } from './C0583.ts';
import { c0667 } from './C0667.ts';
import { c0745 } from './C0745.ts';

const LABELS = ['scope server', 'baseline action', 'clock plugin', 'branch component plugin', 'mode selection widget', 'node', 'file token cover', 'project release', 'tag toggle', 'history', 'canvas'];

/** Trend model connector row unit. */
export function c0772(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0583(input), c0667(result.slice(1)), c0745(result)].join('-');
}
