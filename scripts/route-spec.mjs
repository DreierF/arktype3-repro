// The route table of the reproduction. It is independent of the schema library: scripts/generate-routes.mjs turns it
// into one route module per entry, and scripts/generate-app.mjs creates a view and a loader per entry.
//
// The table mirrors the search schemas of a real app with 135 view routes:
// - 49 routes compose shared fragments (SNAPSHOT, EVENT_FILTER, the item filter and so on), 23 of them several.
// - 86 routes declare one to thirteen parameters of their own and no fragment.
// - The snapshot reference morph (SNAPSHOT_REF) is the most shared fragment. SNAPSHOT, the diff fragment, the measure
//   table fragment and the item list fragment contain it.
//
// Own parameter kinds, one letter each:
//   s 'string?'        S string = ''        b boolean = false   B boolean = true   o 'boolean?'
//   n 'number?'        N number = 0         a string[] = []     l literal union with default
//   e enum entry name with default (helper call)                 i id: string | number, piped to String
//   c snapshot reference (required)         C snapshot reference (optional)
//   r row range (optional, morph)

/** Splits `count` simple routes into own-parameter kinds, deterministically. */
function simpleRoutes(section, names, seed) {
	const random = mulberry32(seed);
	const kinds = 'sssssssssssbbbbnnnllaaeBSN';
	return names.map(name => {
		const roll = random();
		let count = 1;
		if (roll > 0.55) count = 2;
		if (roll > 0.73) count = 3;
		if (roll > 0.85) count = 4;
		if (roll > 0.92) count = 6;
		if (roll > 0.97) count = 8;
		let own = '';
		for (let k = 0; k < count; k++) own += kinds[Math.floor(random() * kinds.length)];
		return { section, name, fragments: [], own };
	});
}

const T = 'SNAPSHOT';
const EF = 'EVENT_FILTER';
const MS = 'MEASURE_SELECTION';
const SRC = 'SOURCE_SELECTION';
const SQ = 'SAVED_QUERY_VIEW';
const DS = 'DISPLAY_SETTINGS';
const DIFF = 'COMMON_DIFF';
const SEG = 'SEGMENT';
const MT = 'MEASURE_TABLE';

const composed = (section, name, fragments, own = '') => ({ section, name, fragments, own });

/** The routes in the order the route tree lists them. */
export const ROUTES = [
	composed('events', 'feed', [EF, T]),
	composed('events', 'timeline', [EF, T], 's'),
	composed('events', 'detail', [MS], 'sb'),
	composed('events', 'ticket', [EF, SRC], 'issbBbbBBlb'),
	composed('events', 'tickets', [SQ, T]),
	composed('events', 'review', [EF], 'se'),
	composed('events', 'entry-history', [EF, SRC, DS, T], 'nnb'),
	...simpleRoutes('admin', ['options', 'users', 'groups', 'group-edit', 'roles', 'role-edit', 'backups', 'backup-status', 'instances', 'accounts'], 1),
	composed('layouts', 'overview', [T], 's'),
	composed('layouts', 'edit', [T], 's'),
	composed('layouts', 'view', [T]),
	composed('layouts', 'import', [T], 'sssb'),
	...simpleRoutes('reports', ['overview', 'duplicates', 'names', 'licenses', 'samples', 'strings', 'stack', 'similar'], 2),
	composed('compare', 'documents', [], 'sssscc' + 'snnosbb'),
	composed('compare', 'annotations', [], 'Csssbn'),
	composed('compare', 'tags', [], 'css'),
	composed('compare', 'models', [], 'cssss'),
	composed('boards', 'show', [T], 'sb'),
	composed('boards', 'new', [T]),
	composed('boards', 'edit', [T], 's'),
	...simpleRoutes('boards', ['sharing', 'collections', 'collection-edit', 'collection-roles'], 3),
	composed('diff', 'changes', [DIFF, EF]),
	composed('diff', 'files', [DIFF]),
	composed('diff', 'items', [DIFF], 'bebbbl'),
	composed('diff', 'input', [DIFF]),
	composed('diff', 'measures', [DIFF, MS], 'l'),
	composed('diff', 'heatmap', [DIFF, SRC]),
	composed('diff', 'runs', [DIFF, SEG]),
	composed('diff', 'map', [DIFF]),
	composed('items', 'detail', [T, 'ITEM_SEARCH'], 's'),
	composed('items', 'list', ['ITEM_LIST']),
	composed('items', 'tagged', ['ITEM_LIST']),
	composed('measures', 'layouts', [MT]),
	composed('measures', 'documents', [MT]),
	composed('measures', 'document', [DS, SRC, T, 'ITEM_FILTER_SEARCH', MS], 'bbbrssssbssss'),
	composed('measures', 'scopes', [MT]),
	composed('measures', 'tickets', [MT]),
	composed('measures', 'assets', [MT]),
	composed('measures', 'tags', [MT]),
	composed('measures', 'run-detail', [SQ, T], 'as'),
	composed('measures', 'run-query', [SQ, T, SEG, 'RUN_RESULT']),
	composed('measures', 'runs', [MT, SEG], 'l'),
	...simpleRoutes(
		'workspace',
		[
			'templates', 'template-compare', 'template-create', 'template-edit', 'template-history', 'template-roles',
			'presets', 'event-tree', 'connectors', 'create', 'edit', 'imports', 'item-descriptions',
			'measure-description-edit', 'measure-descriptions', 'rating-copy', 'rating-edit', 'rating-roles',
			'ratings', 'options', 'rollbacks', 'agent-config', 'agent-create', 'agent-edit', 'agent-roles',
			'agent-run', 'agents', 'overview', 'roles', 'trigger', 'labels', 'webhooks'
		],
		4
	),
	composed('planning', 'tasks', [T, 'TASK_FILTERS']),
	composed('planning', 'task-edit', ['TASK_FILTERS'], 'nb'),
	composed('planning', 'audit', [T], 's'),
	...simpleRoutes(
		'planning',
		['report-edit', 'report-roles', 'report-view', 'reports', 'review-edit', 'review-roles', 'reviews', 'task-view', 'report-present', 'report-print', 'goals', 'goal-edit'],
		5
	),
	composed('documents', 'detail', [T], 'ss'),
	composed('documents', 'overview', [SQ, T], 's'),
	composed('search', 'search', ['SEARCH_VIEW']),
	...simpleRoutes('system', ['config-log', 'custom-log', 'license', 'import-log', 'event-log', 'service-log', 'worker-log', 'health'], 6),
	composed('heatmap', 'changed', [SRC, T], 's'),
	composed('heatmap', 'all', [SRC, T], 's'),
	composed('heatmap', 'layouts', ['HEATMAP_VIEW', SRC, T]),
	composed('heatmap', 'scopes', ['HEATMAP_VIEW', SRC, T]),
	composed('heatmap', 'documents', ['HEATMAP_VIEW', SRC, T]),
	composed('heatmap', 'unlinked', ['HEATMAP_VIEW', SRC, T]),
	composed('heatmap', 'tickets', [SRC, SQ], 'es'),
	composed('heatmap', 'inventory', [T]),
	...simpleRoutes('user', ['show', 'edit', 'tokens', 'preferences', 'sessions', 'notifications', 'access-keys', 'linked-accounts'], 7)
].map((route, index) => ({ ...route, index, id: String(index).padStart(3, '0') }));

/** The module and export of each fragment. */
export const FRAGMENTS = {
	SNAPSHOT: { module: 'Snapshot', name: 'SNAPSHOT_SCHEMA' },
	EVENT_FILTER: { module: 'EventFilter', name: 'EVENT_FILTER_SCHEMA' },
	MEASURE_SELECTION: { module: 'MeasureSelection', name: 'MEASURE_SELECTION_SCHEMA' },
	SOURCE_SELECTION: { module: 'SourceSelection', name: 'SOURCE_SELECTION_SCHEMA' },
	SAVED_QUERY_VIEW: { module: 'SavedQuery', name: 'SAVED_QUERY_VIEW_SCHEMA' },
	DISPLAY_SETTINGS: { module: 'DisplaySettings', name: 'DISPLAY_SETTINGS_SCHEMA' },
	COMMON_DIFF: { module: 'Diff', name: 'COMMON_DIFF_SEARCH_SCHEMA' },
	SEGMENT: { module: 'Segment', name: 'SEGMENT_SCHEMA' },
	ITEM_SEARCH: { module: 'ItemSearch', name: 'ITEM_SEARCH_SCHEMA' },
	ITEM_LIST: { module: 'ItemList', name: 'ITEM_LIST_SEARCH_SCHEMA' },
	MEASURE_TABLE: { module: 'MeasureTable', name: 'MEASURE_TABLE_SEARCH_SCHEMA' },
	ITEM_FILTER_SEARCH: { module: 'ItemFilter', name: 'ITEM_FILTER_SEARCH_SCHEMA' },
	RUN_RESULT: { module: 'RunResult', name: 'RUN_RESULT_SCHEMA' },
	TASK_FILTERS: { module: 'TaskFilters', name: 'TASK_FILTERS_SCHEMA' },
	SEARCH_VIEW: { module: 'SearchView', name: 'SEARCH_VIEW_SCHEMA' },
	HEATMAP_VIEW: { module: 'HeatmapView', name: 'HEATMAP_VIEW_SCHEMA' }
};

/** Per fragment, the keys it declares, a valid non-default value for some of them and an invalid value for a defaulted one. */
export const FRAGMENT_SAMPLES = {
	SNAPSHOT: { keys: ['at'], valid: { at: 'main:1700000000000' }, invalid: { at: true } },
	EVENT_FILTER: {
		keys: ['CREATED', 'MOVED', 'REVIEWED', 'IMPORTED', 'ARCHIVED', 'LINKED', 'users', 'groups', 'event-message', 'event-attribute', 'exclude-other-channels', 'exclude-empty-events'],
		valid: { REVIEWED: false, users: ['alice'], 'event-attribute': 'HAS_ALERTS' },
		invalid: { 'event-attribute': 'SOMETIMES' }
	},
	MEASURE_SELECTION: { keys: ['measures', 'rating-profile'], valid: { measures: ['size', 'rating'] }, invalid: { measures: 'size' } },
	SOURCE_SELECTION: {
		keys: ['segments', 'all-segments', 'data-sources', 'include-children', 'state-filter'],
		valid: { segments: ['north'], 'state-filter': 'UNCHECKED' },
		invalid: { 'state-filter': 'MAYBE' }
	},
	SAVED_QUERY_VIEW: {
		keys: ['query', 'saved-query', 'sort-by', 'sort-order', 'visible-columns'],
		valid: { query: 'status = open', 'sort-order': 'DESCENDING' },
		invalid: { 'sort-order': 'SIDEWAYS' }
	},
	DISPLAY_SETTINGS: { keys: ['display-mode', 'show-annotations', 'highlight-changes'], valid: { 'display-mode': 'NORMAL' }, invalid: { 'display-mode': 'HUGE' } },
	COMMON_DIFF: {
		keys: ['filter', 'rating-filters', 'included-folders', 'excluded-folders', 'category-rules', 'regex', 'category', 'review-note', 'custom-filter-query', 'saved-filter-query', 'invert', 'exclude-regex', 'added-to-list', 'visibility', 'selected-tab', 'from', 'to', 'group', 'showMerged'],
		valid: { from: 'main:1690000000000', to: { channel: 'main', timestamp: 1700000000000, previous: null }, visibility: 'NONE' },
		invalid: { visibility: 'SOMETIMES' }
	},
	SEGMENT: { keys: ['segments', 'all-segments'], valid: { segments: ['north', 'south'] }, invalid: { 'all-segments': 'no' } },
	ITEM_SEARCH: {
		keys: ['filter', 'rating-filters', 'included-folders', 'excluded-folders', 'category-rules', 'regex', 'category', 'review-note', 'custom-filter-query', 'saved-filter-query', 'invert', 'exclude-regex', 'added-to-list', 'visibility', 'baseline', 'changedItems', 'changedItemsOnly', 'search-text', 'max-results', 'include-archived'],
		valid: { 'search-text': 'draft', baseline: 'timestamp:1690000000000' },
		invalid: { 'max-results': 'many' }
	},
	ITEM_LIST: {
		keys: ['filter', 'rating-filters', 'included-folders', 'excluded-folders', 'category-rules', 'regex', 'category', 'review-note', 'custom-filter-query', 'saved-filter-query', 'invert', 'exclude-regex', 'added-to-list', 'visibility', 'selected-tab', 'at', 'baseline', 'changedItems', 'changedItemsOnly', 'sort-by', 'sort-order', 'page', 'page-size', 'selected-item', 'show-sidebar'],
		valid: { at: 'release:LATEST', 'sort-order': 'DESCENDING', page: 2, regex: 'foo' },
		invalid: { page: 'first' }
	},
	MEASURE_TABLE: {
		keys: ['at', 'measures', 'rating-profile', 'trend', 'show-all-measures', 'sort-column', 'sort-order', 'show-tree', 'baseline'],
		valid: { at: 1700000000000, trend: true, measures: ['size'] },
		invalid: { trend: 'yes' }
	},
	ITEM_FILTER_SEARCH: {
		keys: ['filter', 'rating-filters', 'included-folders', 'excluded-folders', 'category-rules', 'regex', 'category', 'review-note', 'custom-filter-query', 'saved-filter-query', 'invert', 'exclude-regex', 'added-to-list', 'visibility', 'selected-tab'],
		valid: { 'selected-tab': 'text', filter: ['Comments'] },
		invalid: { 'selected-tab': 'other' }
	},
	RUN_RESULT: { keys: ['SUCCEEDED', 'IGNORED', 'SKIPPED', 'FAILED', 'ERROR', 'min-duration', 'show-skipped'], valid: { FAILED: false, 'min-duration': 10 }, invalid: { 'show-skipped': 1 } },
	TASK_FILTERS: {
		keys: ['NEW', 'ACTIVE', 'DONE', 'APPROVED', 'DROPPED', 'author', 'assignee', 'tags', 'sort-by', 'sort-order'],
		valid: { DONE: true, tags: ['urgent'] },
		invalid: { NEW: 'yes' }
	},
	SEARCH_VIEW: { keys: ['q', 'search-scope', 'page', 'case-sensitive', 'whole-word', 'path'], valid: { q: 'parse', 'search-scope': 'TEXT' }, invalid: { 'search-scope': 'EVERYTHING' } },
	HEATMAP_VIEW: {
		keys: ['baseline', 'end', 'filter-query', 'cell-states', 'hide-unchanged', 'show-details', 'map-mode'],
		valid: { baseline: 'revision:abc123', 'map-mode': 'rows' },
		invalid: { 'map-mode': 'circles' }
	}
};

/** The enums an own parameter of kind `e` may take, as [enum class, default entry]. */
export const OWN_ENUMS = [
	['SortOrder', 'ASCENDING', 'DESCENDING'],
	['LogLevel', 'INFO', 'ERROR'],
	['SortOrder', 'DESCENDING', 'ASCENDING'],
	['EventAttribute', 'ANY_EVENT', 'HAS_ALERTS']
];

/** The literal unions an own parameter of kind `l` may take. The first value is the default. */
export const OWN_LITERALS = [
	['overview', 'details', 'history'],
	['list', 'tree'],
	['files', 'folders', 'items', 'events'],
	['table', 'chart', 'map'],
	['all', 'changed', 'unchanged']
];

const WORDS = [
	'selected', 'scope', 'mode', 'section', 'column', 'layout', 'anchor', 'focus', 'preview', 'source', 'target', 'origin',
	'variant', 'context', 'range', 'panel', 'overlay', 'outline', 'legend', 'chart', 'grouping', 'owner', 'reviewer',
	'label', 'element', 'entry', 'node', 'container', 'region', 'snapshot', 'version', 'release', 'stage', 'channel',
	'topic', 'template', 'widget', 'profile', 'connector', 'provider', 'account', 'session', 'token', 'feature', 'rule',
	'check', 'report', 'goal', 'item', 'detail'
];

/** @return The own parameters of the route as [key, kind, variant], with keys that no fragment of the route declares. */
export function ownParameters(route) {
	const taken = new Set(route.fragments.flatMap(fragment => FRAGMENT_SAMPLES[fragment].keys));
	const random = mulberry32(1000 + route.index);
	const result = [];
	for (const kind of route.own) {
		let key;
		do {
			const word = WORDS[Math.floor(random() * WORDS.length)];
			key = keyFor(kind, word);
		} while (taken.has(key));
		taken.add(key);
		result.push([key, kind, Math.floor(random() * 1000)]);
	}
	return result;
}

function keyFor(kind, word) {
	switch (kind) {
		case 'b':
		case 'B':
		case 'o':
			return `show-${word}`;
		case 'n':
		case 'N':
			return `${word}-index`;
		case 'a':
			return `${word}s`;
		case 'l':
			return `${word}-mode`;
		case 'e':
			return `${word}-order`;
		case 'c':
		case 'C':
			return `${word}-ref`;
		case 'i':
			return 'id';
		case 'r':
			return 'selection';
		default:
			return word;
	}
}

/** @return A valid, non-default value of an own parameter. */
export function validValue(kind, variant) {
	switch (kind) {
		case 's':
		case 'S':
			return `value-${variant}`;
		case 'b':
			return true;
		case 'B':
			return false;
		case 'o':
			return variant % 2 === 0;
		case 'n':
		case 'N':
			return variant;
		case 'a':
			return [`first-${variant}`, `second-${variant}`];
		case 'l':
			return OWN_LITERALS[variant % OWN_LITERALS.length].at(-1);
		case 'e':
			return OWN_ENUMS[variant % OWN_ENUMS.length][2];
		case 'c':
		case 'C':
			return variant % 2 === 0 ? `feature-${variant}:LATEST` : 1_600_000_000_000 + variant;
		case 'i':
			return variant;
		case 'r':
			return `${variant}-${variant + 7}`;
	}
	throw new Error(`unknown kind ${kind}`);
}

/** @return A value of the wrong type for an own parameter. */
export function invalidValue(kind) {
	if (kind === 's' || kind === 'S') {
		return 17;
	}
	// The snapshot reference reads any string as a channel name.
	if (kind === 'c' || kind === 'C') {
		return true;
	}
	return 'not-valid';
}

/** @return The search the route needs at least: a value for each required parameter. */
export function requiredSearch(route) {
	const search = {};
	for (const [key, kind, variant] of ownParameters(route)) {
		if (kind === 'c' || kind === 'i') {
			search[key] = validValue(kind, variant);
		}
	}
	return search;
}

/** @return Named sample searches that scripts/generate-app.mjs writes to src/samples.ts. */
export function samplesOf(route) {
	const required = requiredSearch(route);
	const own = ownParameters(route);
	const samples = { minimal: required };
	const full = { ...required };
	for (const fragment of route.fragments) Object.assign(full, FRAGMENT_SAMPLES[fragment].valid);
	for (const [key, kind, variant] of own) full[key] = validValue(kind, variant);
	samples.full = full;
	const defaulted = own.find(([, kind]) => 'SbBNale'.includes(kind));
	if (defaulted) {
		samples.fallback = { ...required, [defaulted[0]]: invalidValue(defaulted[1]) };
	} else if (route.fragments.length > 0) {
		samples.fallback = { ...required, ...FRAGMENT_SAMPLES[route.fragments[0]].invalid };
	}
	const optional = own.find(([, kind]) => 'sonCr'.includes(kind));
	if (optional) {
		samples.rejected = { ...required, [optional[0]]: invalidValue(optional[1]) };
	}
	return samples;
}

/** A small seeded random number generator, so that every run generates the same files. */
export function mulberry32(seed) {
	let state = seed >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
