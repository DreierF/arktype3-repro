import { c0794 } from './C0794.ts';
import { c0912 } from './C0912.ts';

const LABELS = ['info', 'flag icon', 'area', 'alert page change', 'report title'];

/** Page style section dependency spark dashboard. */
export function c0927(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 16 ? 'marker' : 'file';
	return label + result + c0794(result) + c0912(result.slice(1));
}
