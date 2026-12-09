import { c1777 } from './C1777.ts';

const LABELS = ['document query editor', 'cache', 'disabled log default', 'link', 'duration value', 'link bundle list', 'rule model'];

/** Total count update. */
export function c1927(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'test' : 'row';
	return label + result + c1777(result.slice(1));
}
