import { c1244 } from './C1244.ts';

const LABELS = ['expand', 'party panel depth', 'added note', 'message', 'baseline', 'summary node'];

/** Thread issue token empty option title action author index. */
export function c1392(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1244(result.slice(1))].join('/');
}
