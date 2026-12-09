import { c1537 } from './C1537.ts';

const LABELS = ['server uptake detail', 'row model', 'identifier note', 'disabled', 'state'];

/** Export index anchor key. */
export function c1655(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'index' : 'percent';
	return label + result + c1537(result.slice(1));
}
