import { c1019 } from './C1019.ts';
import { c0984 } from './C0984.ts';

const LABELS = ['period revision', 'percent revision', 'type', 'change'];

/** Dependency address reason element hidden unit message panel. */
export function c1130(input: string): string {
	const config = { title: 'Reason order menu hidden.', count: 2, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Content test group.';
	}
	return [label, result, c1019(result), c0984(result)].join(' ');
}
