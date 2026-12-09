import { c0995 } from './C0995.ts';
import { c1155 } from './C1155.ts';

const LABELS = ['condition', 'rule rule', 'title entry', 'preview', 'state', 'order'];

/** State component header component text option release note update. */
export function c1180(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0995(result.slice(1)), c1155(label)].join(': ');
}
