import { c0556 } from '../../components/C0556.ts';
import { c1958 } from '../../components/C1958.ts';
import { c1837 } from '../../components/C1837.ts';
import { c1368 } from '../../components/C1368.ts';

/** Child page review rating search build. */
export function part4(input: string): string {
	return ['Content profile text.', c0556(input), c1958(input), c1837(input), c1368(input)].join(' | ');
}
