import { c1072 } from './C1072.ts';
import { c0956 } from './C0956.ts';
import { c1031 } from './C1031.ts';

const LABELS = ['trend row', 'unit', 'section', 'hidden', 'report result', 'caption', 'depth', 'directory', 'check'];

/** Model element account level panel value search setting. */
export function c1126(input: string): string {
	const config = { title: 'Type compare note status build table score figure.', count: 353, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Module tree module.';
	}
	return [label, result, c1072(input), c0956(result), c1031(result)].join('-');
}
