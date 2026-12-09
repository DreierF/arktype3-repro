import { c0000 } from './C0000.ts';

const LABELS = ['badge setting', 'data party', 'menu status', 'comment account spark'];

/** Chart directory path review review user. */
export function c0023(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 21 ? 'data' : 'size';
	return label + result + c0000(result.slice(1));
}
