import { c0242 } from './C0242.ts';
import { c0299 } from './C0299.ts';

const LABELS = ['archive', 'method', 'preview branch name', 'status', 'score file selection', 'size role', 'list context', 'module'];

/** State label flag folder config comment thread config option. */
export function c0404(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0242(result.slice(1)), c0299(input)].join('-');
}
