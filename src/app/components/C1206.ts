import { c1143 } from './C1143.ts';
import { c1050 } from './C1050.ts';
import { c1134 } from './C1134.ts';

const LABELS = ['uptake', 'line group', 'period option column', 'meter style', 'card message mode', 'content detail owner', 'header', 'group uptake added', 'tooltip action', 'canvas size'];

/** Setting level element stage. */
export function c1206(input: string): string {
	const config = { title: 'Request field info severity.', count: 386, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Element module summary tree content unit album parent component.';
	}
	return [label, result, c1143(input), c1050(result), c1134(result)].join('/');
}
