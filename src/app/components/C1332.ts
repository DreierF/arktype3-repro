import { c1253 } from './C1253.ts';
import { c1282 } from './C1282.ts';

const LABELS = ['setting', 'editor context', 'data account', 'progress', 'scope', 'row area'];

/** Level alert document sort user plugin. */
export function c1332(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1253(label), c1282(result)].join('/');
}
