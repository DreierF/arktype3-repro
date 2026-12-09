import { c2162 } from './C2162.ts';
import { c2109 } from './C2109.ts';
import { c2123 } from './C2123.ts';

const LABELS = ['period branch context', 'table section editor', 'alert', 'anchor', 'total page', 'option', 'dependency uptake'];

/** Plugin tooltip menu name template session revision. */
export function c2181(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2162(label) + c2109(result.slice(1)) + c2123(result);
}
