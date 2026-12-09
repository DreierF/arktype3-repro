import { c1525 } from './C1525.ts';

const LABELS = ['default order child', 'note caption', 'update button value', 'rating target unit'];

/** Origin key style. */
export function c1640(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1525(input)].join('-');
}
