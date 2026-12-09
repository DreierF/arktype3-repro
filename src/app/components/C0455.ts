import { c0259 } from './C0259.ts';

const LABELS = ['table', 'dashboard percent', 'health panel table', 'pattern', 'cover', 'status'];

/** Source annotation error. */
export function c0455(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 22 ? 'empty' : 'location';
	return label + result + c0259(input);
}
