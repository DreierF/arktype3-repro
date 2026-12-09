import { c0000 } from './C0000.ts';

const LABELS = ['value', 'preview', 'remark width log', 'style'];

/** Rule cover card created. */
export function c0091(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 30 ? 'child' : 'time';
	return label + result + c0000(input);
}
