import { c1847 } from './C1847.ts';

const LABELS = ['layout canvas thread', 'unit task child', 'marker area diff', 'review', 'token percent', 'node message', 'name state rating'];

/** Spark height build page compare release hidden. */
export function c1923(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 15 ? 'reason' : 'party';
	return label + result + c1847(result.slice(1));
}
