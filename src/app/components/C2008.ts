import { c1905 } from './C1905.ts';
import { c1857 } from './C1857.ts';
import { c1826 } from './C1826.ts';

const LABELS = ['type selection', 'widget snapshot flag', 'asset language', 'sort branch', 'height item', 'size severity', 'score meter node', 'key history', 'owner', 'parent group', 'count default'];

/** Index annotation level item. */
export function c2008(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1905(input), c1857(input), c1826(result.slice(1))].join('/');
}
