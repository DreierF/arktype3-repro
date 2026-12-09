import { c1421 } from './C1421.ts';
import { c1372 } from './C1372.ts';

const LABELS = ['annotation comment property', 'comment default sort', 'preview duration group', 'duration event'];

/** Template category project path task height language category dependency. */
export function c1432(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1421(label), c1372(input)].join('/');
}
