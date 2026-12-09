import { c0758 } from './C0758.ts';

const LABELS = ['icon', 'input key', 'flag', 'project event alert', 'default', 'comment area'];

/** Branch review document empty title page account total. */
export function c0780(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0758(label)].join('/');
}
