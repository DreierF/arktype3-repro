import { c1556 } from './C1556.ts';

const LABELS = ['log account', 'comment', 'header check description', 'anchor', 'created', 'check branch detail', 'index', 'build check height'];

/** Config severity field. */
export function c1607(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'file' : 'test';
	return label + result + c1556(result);
}
