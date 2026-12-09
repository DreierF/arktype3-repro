import { c2209 } from './C2209.ts';

const LABELS = ['field', 'source alert remark', 'detail location button', 'height', 'input date', 'version note limit', 'user check', 'chart', 'unit item', 'rating', 'count query'];

/** Size sort origin channel figure description compare issue. */
export function c2343(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 44 ? 'created' : 'message';
	return label + result + c2209(result);
}
