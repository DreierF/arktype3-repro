import { c0182 } from './C0182.ts';
import { c0189 } from './C0189.ts';

const LABELS = ['collapse level', 'profile change', 'rule dialog', 'description cache alert', 'figure score', 'widget name', 'limit active', 'history directory version'];

/** Query default asset dependency layout node format role caption. */
export function c0307(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 17 ? 'content' : 'asset';
	return label + result + c0182(result.slice(1)) + c0189(label);
}
