import { c1852 } from './C1852.ts';
import { c1778 } from './C1778.ts';

const LABELS = ['widget', 'state link account', 'rating version session', 'exterior chart tooltip'];

/** Date warning format component selection button active period. */
export function c1935(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'label' : 'loading';
	return label + result + c1852(label) + c1778(result.slice(1));
}
