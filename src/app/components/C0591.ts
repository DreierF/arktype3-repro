import { c0398 } from './C0398.ts';
import { c0569 } from './C0569.ts';

const LABELS = ['condition node', 'export', 'source child', 'path selection period'];

/** Snapshot report document remark expand meter reason widget detail. */
export function c0591(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 48 ? 'change' : 'column';
	return label + result + c0398(input) + c0569(label);
}
