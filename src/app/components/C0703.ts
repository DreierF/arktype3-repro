import { c0586 } from './C0586.ts';

const LABELS = ['table rule', 'server baseline', 'severity', 'check version progress', 'location name rating', 'uptake disabled', 'export'];

/** Line panel template note. */
export function c0703(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 42 ? 'preview' : 'template';
	return label + result + c0586(result);
}
