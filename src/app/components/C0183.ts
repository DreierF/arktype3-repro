import { c0155 } from './C0155.ts';

const LABELS = ['input', 'reason profile', 'role diff document', 'setting condition title', 'record action', 'title', 'action test'];

/** Panel tooltip parent party cache issue sort dashboard. */
export function c0183(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'column' : 'size';
	return label + result + c0155(result);
}
