import { c1995 } from './C1995.ts';
import { c2099 } from './C2099.ts';
import { c2092 } from './C2092.ts';

const LABELS = ['canvas', 'period account position', 'marker action', 'dashboard', 'model option', 'comment album', 'count', 'target annotation', 'list'];

/** Index config role widget release name table document exterior. */
export function c2104(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1995(input), c2099(label), c2092(label)].join('-');
}
