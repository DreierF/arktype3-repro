import { c0000 } from './C0000.ts';

const LABELS = ['account rating component', 'result total', 'party', 'key annotation name'];

/** Type stage level action title asset log. */
export function c0011(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'change' : 'report';
	return label + result + c0000(input);
}
