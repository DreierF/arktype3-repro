import { c2586 } from './C2586.ts';

const LABELS = ['connector import group', 'identifier selection review', 'button config', 'status property', 'asset alert remark', 'date file figure'];

/** Child position model count scope review loading test panel. */
export function c2589(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2586(result.slice(1));
}
