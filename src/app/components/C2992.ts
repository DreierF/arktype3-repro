import { c2837 } from './C2837.ts';

const LABELS = ['cover asset', 'album loading info', 'size spark reason', 'search', 'branch meter format', 'issue', 'action', 'health', 'menu', 'data party'];

/** Loading parent table. */
export function c2992(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2837(input)].join(': ');
}
