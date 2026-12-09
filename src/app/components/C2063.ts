import { c1959 } from './C1959.ts';

const LABELS = ['result note', 'clock event', 'text score export', 'rule page', 'style', 'trend progress', 'anchor summary user', 'menu'];

/** Score view folder source width mode. */
export function c2063(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 45 ? 'thread' : 'icon';
	return label + result + c1959(label);
}
