import { c0904 } from './C0904.ts';

const LABELS = ['config request', 'change', 'trend', 'server', 'view progress', 'comment origin', 'cache', 'dialog role location', 'stage request'];

/** Scope record template party height result. */
export function c0988(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0904(input)].join(': ');
}
