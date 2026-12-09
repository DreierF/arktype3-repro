import { c0103 } from './C0103.ts';

const LABELS = ['name', 'title', 'context depth header', 'request note state', 'caption key', 'page', 'position', 'archive key text', 'session mode note', 'condition health action'];

/** Trend issue directory history dependency field figure percent target. */
export function c0132(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0103(label)].join(' ');
}
