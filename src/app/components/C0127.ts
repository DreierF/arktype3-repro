import { c0021 } from './C0021.ts';
import { c0000 } from './C0000.ts';
import { c0074 } from './C0074.ts';

const LABELS = ['config', 'marker target asset', 'exterior session severity', 'dialog', 'remark code page', 'channel'];

/** Loading flag query entry. */
export function c0127(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 21 ? 'snapshot' : 'config';
	return label + result + c0021(result) + c0000(result) + c0074(input);
}
