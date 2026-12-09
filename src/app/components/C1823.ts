import { c1797 } from './C1797.ts';
import { c1792 } from './C1792.ts';

const LABELS = ['progress snapshot', 'bundle', 'link row', 'unit version'];

/** Period update directory condition uptake release level build owner. */
export function c1823(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 35 ? 'menu' : 'input';
	return label + result + c1797(label) + c1792(result.slice(1));
}
