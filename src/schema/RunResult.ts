import * as v from 'valibot';
import { RunOutcome } from '../enums/RunOutcome.ts';
import { enumBitSetEntries } from './Enum.ts';
import { searchObject } from './utils.ts';

/** The filter of a run list: a bitset of run outcomes plus a minimum duration. */
export const RUN_RESULT_SCHEMA = searchObject({
	...enumBitSetEntries(RunOutcome, RunOutcome.values),
	'min-duration': v.optional(v.number()),
	'show-skipped': v.optional(v.boolean(), true)
});
