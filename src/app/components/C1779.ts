import { c1580 } from './C1580.ts';
import { c1773 } from './C1773.ts';

const LABELS = ['party', 'archive config', 'file icon', 'cache', 'clock', 'widget button empty', 'identifier comment summary', 'test count source', 'request query property'];

/** Note document category content width score page hidden comment. */
export function c1779(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 32 ? 'progress' : 'import';
	return label + result + c1580(input) + c1773(input);
}
