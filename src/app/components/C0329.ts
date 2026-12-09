import { c0289 } from './C0289.ts';
import { c0267 } from './C0267.ts';
import { c0210 } from './C0210.ts';

const LABELS = ['log width', 'label order sort', 'duration history field', 'baseline height', 'area'];

/** Note profile chart row import description data check. */
export function c0329(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0289(result) + c0267(result) + c0210(input);
}
