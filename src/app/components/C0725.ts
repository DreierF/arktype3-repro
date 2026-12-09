import { c0557 } from './C0557.ts';
import { c0699 } from './C0699.ts';

const LABELS = ['server tooltip style', 'path history', 'project', 'limit', 'unit', 'total depth', 'version limit format', 'component page'];

/** Test rating tag menu tooltip type address release size. */
export function c0725(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0557(result) + c0699(input);
}
