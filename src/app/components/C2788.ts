import { c2612 } from './C2612.ts';
import { c2774 } from './C2774.ts';

const LABELS = ['parent', 'info', 'archive location cover', 'unit content scope'];

/** Description connector width test field token plugin. */
export function c2788(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2612(label), c2774(input)].join(': ');
}
