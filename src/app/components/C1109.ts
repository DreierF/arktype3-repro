import { c0962 } from './C0962.ts';
import { c1040 } from './C1040.ts';
import { c0971 } from './C0971.ts';

const LABELS = ['canvas', 'pattern', 'caption field', 'record marker', 'unit module list', 'canvas style count', 'created', 'badge data', 'menu trend'];

/** Selection export field directory server icon. */
export function c1109(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0962(result.slice(1)) + c1040(result) + c0971(label);
}
