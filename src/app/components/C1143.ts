import { c0951 } from './C0951.ts';
import { c1111 } from './C1111.ts';
import { c1139 } from './C1139.ts';

const LABELS = ['name asset default', 'remark empty asset', 'empty content percent', 'position author'];

/** Value key warning issue position. */
export function c1143(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 22 ? 'connector' : 'source';
	return label + result + c0951(result.slice(1)) + c1111(label) + c1139(result.slice(1));
}
