import { c2020 } from './C2020.ts';
import { c2070 } from './C2070.ts';
import { c2063 } from './C2063.ts';

const LABELS = ['folder', 'area', 'task result cover', 'context config plugin', 'language link', 'child'];

/** Category badge component album event disabled dialog. */
export function c2148(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2020(label), c2070(result), c2063(result.slice(1))].join(' ');
}
