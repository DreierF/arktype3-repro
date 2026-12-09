import { c0775 } from './C0775.ts';
import { c0720 } from './C0720.ts';

const LABELS = ['option', 'module category', 'width export import', 'canvas issue input', 'stage', 'value title', 'version model', 'format line method'];

/** Loading width file album archive detail component comment result. */
export function c0798(input: string): string {
	const config = { title: 'Reason field disabled style server archive.', count: 373, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Category loading line.';
	}
	return [label, result, c0775(result.slice(1)), c0720(result)].join('-');
}
