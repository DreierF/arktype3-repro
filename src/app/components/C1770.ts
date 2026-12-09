import { c1606 } from './C1606.ts';

const LABELS = ['compare entry', 'check order branch', 'model scope', 'import tooltip folder', 'percent parent', 'item'];

/** Connector project rule dialog account preview trend file unit. */
export function c1770(input: string): string {
	const config = { title: 'Remark dependency added group.', count: 201, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Text author author project code severity link health.';
	}
	return [label, result, c1606(label)].join(' ');
}
