import { c2109 } from './C2109.ts';
import { c2198 } from './C2198.ts';
import { c2199 } from './C2199.ts';

const LABELS = ['reason', 'reason', 'tag dashboard', 'snapshot tooltip', 'snapshot editor', 'sort'];

/** Summary value condition meter model version cache title. */
export function c2276(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2109(result), c2198(result), c2199(result.slice(1))].join(': ');
}
