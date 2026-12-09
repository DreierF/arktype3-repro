import { c1648 } from './C1648.ts';
import { c1489 } from './C1489.ts';

const LABELS = ['selection source tag', 'export canvas tag', 'scope input', 'mode path snapshot', 'header entry', 'expand export identifier'];

/** Model progress note result. */
export function c1663(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'category' : 'alert';
	return label + result + c1648(input) + c1489(result);
}
