import { c0000 } from './C0000.ts';

const LABELS = ['hidden connector', 'template', 'flag module model', 'plugin active', 'period item', 'release'];

/** Document collapse export. */
export function c0151(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 12 ? 'spark' : 'depth';
	return label + result + c0000(label);
}
