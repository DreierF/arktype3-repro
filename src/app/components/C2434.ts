import { c2344 } from './C2344.ts';
import { c2401 } from './C2401.ts';

const LABELS = ['scope info info', 'depth review config', 'name style', 'format size section', 'severity event session', 'session', 'period summary', 'height alert name', 'dialog message', 'event report', 'count'];

/** Reason default role badge. */
export function c2434(input: string): string {
	const config = { title: 'Dashboard icon anchor reason folder.', count: 630, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Column warning dashboard sort compare panel.';
	}
	return [label, result, c2344(input), c2401(input)].join('/');
}
