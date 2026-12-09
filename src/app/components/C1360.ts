import { c1315 } from './C1315.ts';
import { c1227 } from './C1227.ts';

const LABELS = ['unit input tag', 'text review', 'anchor', 'owner plugin', 'selection build', 'detail added account', 'added', 'folder', 'time type change', 'target name'];

/** Page state depth category query address chart diff. */
export function c1360(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1315(result.slice(1)), c1227(result)].join(': ');
}
