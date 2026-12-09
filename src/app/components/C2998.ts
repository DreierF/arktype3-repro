import { c2956 } from './C2956.ts';
import { c2930 } from './C2930.ts';

const LABELS = ['dashboard rule name', 'owner description chart', 'property file editor', 'identifier meter', 'dependency'];

/** Role annotation warning icon active count item. */
export function c2998(input: string): string {
	const config = { title: 'Diff disabled area review user plugin icon folder.', count: 602, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Warning build meter compare.';
	}
	return [label, result, c2956(label), c2930(result)].join('-');
}
