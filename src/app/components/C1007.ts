import { c1005 } from './C1005.ts';
import { c0987 } from './C0987.ts';

const LABELS = ['layout total expand', 'branch language', 'asset', 'collapse archive', 'baseline group header', 'content address', 'sort clock origin', 'toggle'];

/** Tooltip directory rating path line entry test condition. */
export function c1007(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'query' : 'snapshot';
	return label + result + c1005(input) + c0987(input);
}
