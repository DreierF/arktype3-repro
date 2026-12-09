import { c0402 } from './C0402.ts';
import { c0447 } from './C0447.ts';

const LABELS = ['setting log', 'tag text tooltip', 'preview history', 'column count', 'label text', 'issue field pattern'];

/** Entry percent setting input. */
export function c0476(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0402(result.slice(1)), c0447(label)].join(': ');
}
