import { type } from 'arktype';
import { EventAttribute } from '../enums/EventAttribute.ts';
import { EventKind } from '../enums/EventKind.ts';
import { enumBitSetType, enumType } from './Enum.ts';
import { getDefaults, getSchemaKeys } from './utils.ts';

/** The event filter of the event views: a bitset of event kinds plus user, group and message filters. */
export const EVENT_FILTER_SCHEMA = enumBitSetType(EventKind, EventKind.values).and({
	users: type('string[]').default(() => []),
	groups: type('string[]').default(() => []),
	'event-message': type('string').default(''),
	'event-attribute': enumType(EventAttribute, EventAttribute.ANY_EVENT),
	'exclude-other-channels': 'boolean = false',
	'exclude-empty-events': 'boolean = false'
});

/** The parameters of the event filter, which views persist together. */
export const EVENT_FILTER_SEARCH_PARAMS = getSchemaKeys(EVENT_FILTER_SCHEMA);

/** The event filter that filters nothing. */
export const EVENT_FILTER_DEFAULTS = getDefaults(EVENT_FILTER_SCHEMA);
