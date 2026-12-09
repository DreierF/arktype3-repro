import { c1208 } from './C1208.ts';
import { c1400 } from './C1400.ts';

const LABELS = ['date depth key', 'depth', 'setting component directory', 'preview', 'group detail', 'component', 'template update', 'build', 'total source'];

/** View summary update column message width report size status. */
export function c1403(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 43 ? 'data' : 'branch';
	return label + result + c1208(result.slice(1)) + c1400(result.slice(1));
}
