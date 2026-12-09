import { c2950 } from './C2950.ts';

const LABELS = ['marker account party', 'file token', 'document', 'total flag position', 'card log', 'spark request marker', 'message'];

/** Asset search field plugin. */
export function c2955(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 48 ? 'figure' : 'text';
	return label + result + c2950(input);
}
