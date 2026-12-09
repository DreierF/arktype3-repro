import { c0187 } from './C0187.ts';
import { c0304 } from './C0304.ts';

const LABELS = ['description party', 'table', 'module expand date', 'meter spark'];

/** Dependency range address text. */
export function c0331(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'source' : 'collapse';
	return label + result + c0187(input) + c0304(result);
}
