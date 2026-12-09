import { c2429 } from './C2429.ts';
import { c2446 } from './C2446.ts';
import { c2406 } from './C2406.ts';

const LABELS = ['text record config', 'period figure asset', 'asset index history', 'path', 'author editor'];

/** Position compare connector reason status channel. */
export function c2547(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 19 ? 'update' : 'stage';
	return label + result + c2429(result.slice(1)) + c2446(result.slice(1)) + c2406(input);
}
