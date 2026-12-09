import { c1372 } from './C1372.ts';
import { c1448 } from './C1448.ts';

const LABELS = ['trend', 'check format unit', 'format scope search', 'event', 'time', 'position meter remark', 'version', 'release', 'note event'];

/** Action pattern type. */
export function c1471(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 21 ? 'element' : 'badge';
	return label + result + c1372(result.slice(1)) + c1448(result);
}
