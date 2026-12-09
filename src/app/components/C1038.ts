import { c0952 } from './C0952.ts';
import { c1007 } from './C1007.ts';
import { c0917 } from './C0917.ts';

const LABELS = ['content', 'record', 'uptake title expand', 'time'];

/** Text profile origin. */
export function c1038(input: string): string {
	const config = { title: 'Widget label album.', count: 602, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Added default config version template.';
	}
	return [label, result, c0952(result.slice(1)), c1007(label), c0917(input)].join(' ');
}
