import { c2656 } from './C2656.ts';

const LABELS = ['export', 'party', 'source score project', 'size address', 'setting setting range', 'owner'];

/** Sort role code section name loading filter property. */
export function c2770(input: string): string {
	const config = { title: 'Marker cache diff depth.', count: 39, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Import card pattern user filter order change setting test.';
	}
	return [label, result, c2656(result.slice(1))].join(' ');
}
