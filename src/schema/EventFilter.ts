import * as v from 'valibot';
import { EventAttribute } from '../enums/EventAttribute.ts';
import { EventKind } from '../enums/EventKind.ts';
import { enumBitSetEntries, enumType } from './Enum.ts';
import { getDefaults, getSchemaKeys, searchObject } from './utils.ts';

/** The event filter of the event views: a bitset of event kinds plus user, group and message filters. */
export const EVENT_FILTER_SCHEMA = searchObject({
	...enumBitSetEntries(EventKind, EventKind.values),
	users: v.optional(v.array(v.string()), () => []),
	groups: v.optional(v.array(v.string()), () => []),
	'event-message': v.optional(v.string(), ''),
	'event-attribute': enumType(EventAttribute, EventAttribute.ANY_EVENT),
	'exclude-other-channels': v.optional(v.boolean(), false),
	'exclude-empty-events': v.optional(v.boolean(), false)
});

/** The parameters of the event filter, which views persist together. */
export const EVENT_FILTER_SEARCH_PARAMS = getSchemaKeys(EVENT_FILTER_SCHEMA);

/** The event filter that filters nothing. */
export const EVENT_FILTER_DEFAULTS = getDefaults(EVENT_FILTER_SCHEMA);
