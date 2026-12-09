import { c2349 } from './C2349.ts';
import { c2435 } from './C2435.ts';
import { c2370 } from './C2370.ts';

const LABELS = ['document name issue', 'owner document', 'role unit percent', 'table', 'child date code', 'default', 'diff user review', 'item'];

/** Version data scope toggle import author action status. */
export function c2501(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2349(result.slice(1)) + c2435(result) + c2370(label);
}
