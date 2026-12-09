import { c0626 } from './C0626.ts';
import { c0628 } from './C0628.ts';
import { c0548 } from './C0548.ts';

const LABELS = ['document', 'hidden step user', 'pattern origin list', 'icon', 'search', 'limit stage', 'added preview address', 'group progress', 'option', 'type parent'];

/** Cover test loading figure anchor config limit section limit. */
export function c0681(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0626(result.slice(1)) + c0628(result) + c0548(result);
}
