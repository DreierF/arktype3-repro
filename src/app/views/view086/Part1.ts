import { c2060 } from '../../components/C2060.ts';
import { c1868 } from '../../components/C1868.ts';
import { c1898 } from '../../components/C1898.ts';

/** Score stage condition role toggle alert period text user. */
export function part1(input: string): string {
	return ['Note setting entry.', c2060(input), c1868(input), c1898(input)].join(' | ');
}
