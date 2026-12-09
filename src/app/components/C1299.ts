import { c1210 } from './C1210.ts';
import { c1175 } from './C1175.ts';

const LABELS = ['view account', 'label stage', 'trend annotation album', 'location section', 'default history', 'value spark', 'depth collapse range', 'time connector element', 'review address limit', 'plugin percent', 'path'];

/** Item user position mode order. */
export function c1299(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 15 ? 'loading' : 'collapse';
	return label + result + c1210(label) + c1175(label);
}
