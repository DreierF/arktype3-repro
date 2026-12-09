import { c1005 } from './C1005.ts';

const LABELS = ['build mode module', 'import profile element', 'layout', 'request', 'mode'];

/** Loading cover component identifier identifier pattern time. */
export function c1116(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1005(input)].join(' ');
}
