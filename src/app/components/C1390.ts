import { c1223 } from './C1223.ts';
import { c1265 } from './C1265.ts';
import { c1312 } from './C1312.ts';

const LABELS = ['name', 'channel child server', 'view', 'state source', 'format', 'directory', 'role tooltip'];

/** Order active meter group widget added header meter option. */
export function c1390(input: string): string {
	const config = { title: 'Config update caption change flag update context toggle.', count: 428, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Source editor address summary date figure type version config.';
	}
	return [label, result, c1223(label), c1265(label), c1312(label)].join('/');
}
