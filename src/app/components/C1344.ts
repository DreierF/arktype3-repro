import { c1186 } from './C1186.ts';
import { c1145 } from './C1145.ts';

const LABELS = ['range', 'meter field', 'profile baseline', 'sort category empty', 'count header update', 'log album', 'view record', 'hidden anchor snapshot', 'element text', 'history layout category', 'source history'];

/** Row area summary table line origin default severity. */
export function c1344(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1186(result.slice(1)), c1145(label)].join('-');
}
