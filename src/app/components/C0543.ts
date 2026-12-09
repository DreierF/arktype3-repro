import { c0507 } from './C0507.ts';

const LABELS = ['channel chart parent', 'comment', 'preview type badge', 'expand created content', 'component expand', 'model', 'language title update', 'release step step', 'config icon'];

/** Level address thread change line test anchor sort. */
export function c0543(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'method' : 'profile';
	return label + result + c0507(label);
}
