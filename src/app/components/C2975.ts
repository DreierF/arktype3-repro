import { c2910 } from './C2910.ts';

const LABELS = ['action', 'record position', 'update cover', 'trend'];

/** Element limit role compare loading. */
export function c2975(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'summary' : 'task';
	return label + result + c2910(label);
}
