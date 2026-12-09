import { c2715 } from './C2715.ts';

const LABELS = ['content flag status', 'added sort', 'baseline', 'exterior condition', 'table tooltip', 'health asset snapshot', 'group report', 'editor status duration'];

/** Count node release option version rule plugin. */
export function c2716(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2715(label)].join(': ');
}
