import { c0812 } from './C0812.ts';

const LABELS = ['date', 'alert album row', 'figure marker', 'record order', 'setting event', 'sort test mode', 'tree uptake export', 'note server'];

/** Record test type. */
export function c0947(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 41 ? 'property' : 'severity';
	return label + result + c0812(result);
}
