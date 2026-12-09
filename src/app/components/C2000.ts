import { c1846 } from './C1846.ts';

const LABELS = ['figure', 'uptake child', 'button name property', 'widget', 'rating header method'];

/** Option tree release status profile progress added. */
export function c2000(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 78) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1846(input)].join('/');
}
