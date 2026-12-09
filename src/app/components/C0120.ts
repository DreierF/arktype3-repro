import { c0066 } from './C0066.ts';
import { c0076 } from './C0076.ts';

const LABELS = ['export text', 'height mode cache', 'added marker parent', 'link', 'reason item cache', 'build log', 'position time branch', 'date widget'];

/** Version data dependency remark parent order. */
export function c0120(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 53) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0066(label), c0076(label)].join(' ');
}
