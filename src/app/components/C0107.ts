import { c0019 } from './C0019.ts';
import { c0067 } from './C0067.ts';

const LABELS = ['result', 'filter', 'marker code cover', 'uptake', 'total', 'setting task', 'label', 'view', 'exterior config unit', 'author type'];

/** Date format connector canvas pattern export stage record comment. */
export function c0107(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 12 ? 'flag' : 'range';
	return label + result + c0019(result) + c0067(input);
}
