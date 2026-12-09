import { c2022 } from './C2022.ts';
import { c2154 } from './C2154.ts';

const LABELS = ['key', 'report', 'export record', 'collapse comment'];

/** List comment page bundle text layout project setting component. */
export function c2192(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2022(label), c2154(result.slice(1))].join(' ');
}
