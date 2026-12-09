import { c2626 } from './C2626.ts';
import { c2752 } from './C2752.ts';
import { c2619 } from './C2619.ts';

const LABELS = ['percent node', 'toggle description', 'account', 'list percent target', 'value unit project', 'unit cache sort', 'canvas'];

/** Config target row role status context data exterior. */
export function c2785(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2626(input) + c2752(label) + c2619(result);
}
