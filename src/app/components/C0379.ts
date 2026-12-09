import { c0235 } from './C0235.ts';

const LABELS = ['log view figure', 'data', 'method count', 'source tree document', 'stage update', 'author entry', 'account rule', 'dialog', 'button', 'message template'];

/** Property query name profile parent description step review clock. */
export function c0379(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 25 ? 'summary' : 'asset';
	return label + result + c0235(result.slice(1));
}
