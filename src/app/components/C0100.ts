import { c0087 } from './C0087.ts';

const LABELS = ['table build', 'table', 'tag result project', 'selection author', 'stage compare', 'label', 'issue owner annotation', 'session', 'test', 'created'];

/** Identifier test error expand summary alert. */
export function c0100(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 78) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0087(input)].join(': ');
}
