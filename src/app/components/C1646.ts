import { c1457 } from './C1457.ts';

const LABELS = ['remark', 'state', 'state asset', 'revision', 'table added'];

/** Album reason config section width. */
export function c1646(input: string): string {
	const config = { title: 'Model date tag baseline.', count: 112, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Build annotation rule request asset origin.';
	}
	return [label, result, c1457(result)].join('-');
}
