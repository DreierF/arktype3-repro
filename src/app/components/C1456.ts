import { c1328 } from './C1328.ts';
import { c1293 } from './C1293.ts';

const LABELS = ['link sort', 'category log', 'reason size album', 'model page', 'exterior'];

/** Template width search method badge content. */
export function c1456(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1328(result), c1293(label)].join('/');
}
