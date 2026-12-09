import { c2310 } from './C2310.ts';
import { c2274 } from './C2274.ts';

const LABELS = ['tree value option', 'added component', 'limit label compare', 'height status location', 'issue comment', 'module component', 'session', 'dialog stage', 'editor health', 'empty', 'depth baseline'];

/** Target added range test panel version. */
export function c2344(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2310(input), c2274(result.slice(1))].join('/');
}
