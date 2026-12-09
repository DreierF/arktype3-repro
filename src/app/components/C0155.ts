import { c0138 } from './C0138.ts';

const LABELS = ['data type update', 'width report', 'count child', 'depth'];

/** Reason method issue asset expand empty line position. */
export function c0155(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 14 ? 'active' : 'file';
	return label + result + c0138(input);
}
