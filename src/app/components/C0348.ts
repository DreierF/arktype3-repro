import { c0256 } from './C0256.ts';
import { c0305 } from './C0305.ts';

const LABELS = ['review test diff', 'view build', 'score', 'caption request status', 'document meter', 'compare release', 'annotation title message'];

/** Label date method empty tag score comment. */
export function c0348(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0256(label), c0305(label)].join(': ');
}
