import { c1215 } from './C1215.ts';
import { c1100 } from './C1100.ts';

const LABELS = ['trend', 'detail category', 'score config', 'file', 'model height layout', 'exterior step'];

/** Badge text dashboard reason tooltip album collapse export size. */
export function c1252(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1215(input), c1100(input)].join('/');
}
