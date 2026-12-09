import { c0205 } from './C0205.ts';
import { c0164 } from './C0164.ts';

const LABELS = ['element compare record', 'comment table', 'record link', 'uptake', 'summary source', 'channel content group', 'level', 'server origin', 'file document type', 'link', 'baseline', 'description'];

/** Status import width duration annotation. */
export function c0243(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 38 ? 'trend' : 'text';
	return label + result + c0205(result.slice(1)) + c0164(result);
}
