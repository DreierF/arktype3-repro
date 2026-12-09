import { c0165 } from './C0165.ts';
import { c0057 } from './C0057.ts';
import { c0038 } from './C0038.ts';

const LABELS = ['page record history', 'model', 'tree compare directory', 'row field', 'address', 'created flag', 'review loading link', 'limit condition record', 'severity'];

/** Message export description identifier width. */
export function c0211(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 11 ? 'result' : 'option';
	return label + result + c0165(label) + c0057(result) + c0038(result);
}
