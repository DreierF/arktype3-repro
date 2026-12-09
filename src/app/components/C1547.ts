import { c1464 } from './C1464.ts';

const LABELS = ['filter meter', 'exterior', 'bundle comment section', 'directory compare', 'spark sort line', 'template file', 'page', 'toggle stage', 'connector build cache'];

/** Server tree progress header field range value message server. */
export function c1547(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 49 ? 'collapse' : 'position';
	return label + result + c1464(result.slice(1));
}
