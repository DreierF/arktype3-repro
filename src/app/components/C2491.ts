import { c2418 } from './C2418.ts';

const LABELS = ['state owner', 'value level', 'meter title rule', 'identifier', 'empty', 'date', 'document annotation progress', 'meter', 'page', 'source disabled order', 'location', 'order total'];

/** Field report unit hidden summary component bundle count meter. */
export function c2491(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'editor' : 'language';
	return label + result + c2418(input);
}
