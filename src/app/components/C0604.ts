import { c0528 } from './C0528.ts';

const LABELS = ['model', 'card', 'history panel file', 'code'];

/** Default flag anchor unit album diff reason note page. */
export function c0604(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0528(label)].join('/');
}
