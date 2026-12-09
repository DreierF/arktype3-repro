import { c2562 } from './C2562.ts';
import { c2577 } from './C2577.ts';

const LABELS = ['branch', 'bundle party figure', 'status baseline folder', 'review', 'severity', 'item level clock', 'clock limit', 'height method', 'option dialog', 'expand module card', 'page', 'widget expand role'];

/** Height anchor order error child path level branch. */
export function c2688(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 26) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2562(label), c2577(input)].join(' ');
}
