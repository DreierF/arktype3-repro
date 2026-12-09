import { c2375 } from './C2375.ts';

const LABELS = ['folder editor snapshot', 'format archive condition', 'table tree', 'rating tag input', 'scope identifier asset', 'cache', 'review', 'album bundle anchor', 'position language', 'cover order'];

/** Role entry folder toggle. */
export function c2512(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2375(label)].join('/');
}
