import { c0066 } from './C0066.ts';
import { c0210 } from './C0210.ts';
import { c0035 } from './C0035.ts';

const LABELS = ['percent', 'language uptake', 'chart', 'entry percent', 'test', 'connector snapshot', 'mode action card'];

/** Title thread search tag panel order tooltip data. */
export function c0235(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 49 ? 'date' : 'element';
	return label + result + c0066(input) + c0210(result) + c0035(input);
}
