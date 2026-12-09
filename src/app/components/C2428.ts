import { c2322 } from './C2322.ts';

const LABELS = ['button component', 'order target', 'expand area label', 'label toggle', 'status', 'list profile', 'range step state', 'range', 'tooltip', 'unit'];

/** Button canvas state date page directory figure review session. */
export function c2428(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2322(label)].join(': ');
}
