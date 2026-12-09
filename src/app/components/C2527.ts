import { c2448 } from './C2448.ts';

const LABELS = ['data check', 'line', 'address path', 'size baseline profile', 'language badge', 'depth bundle meter', 'group language', 'anchor', 'limit key bundle', 'position issue clock'];

/** Issue component query. */
export function c2527(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 28 ? 'trend' : 'history';
	return label + result + c2448(result);
}
