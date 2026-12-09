import { c0245 } from '../app/components/C0245.ts';
import { c0408 } from '../app/components/C0408.ts';

const COLUMNS = [
	{ id: 'cache-document', title: 'selection file anchor', width: 167, sortable: true },
	{ id: 'date-depth', title: 'column', width: 242, sortable: false },
	{ id: 'depth-error', title: 'search context element', width: 182, sortable: true },
	{ id: 'content-report', title: 'chart dashboard', width: 328, sortable: true },
	{ id: 'asset-height', title: 'limit', width: 96, sortable: true },
	{ id: 'alert-format', title: 'compare button', width: 366, sortable: false },
	{ id: 'created-archive', title: 'chart revision', width: 50, sortable: false },
	{ id: 'stage-bundle', title: 'entry limit description', width: 47, sortable: true },
	{ id: 'figure-stage', title: 'owner', width: 192, sortable: false },
	{ id: 'time-severity', title: 'label', width: 391, sortable: false },
	{ id: 'report-source', title: 'query clock tooltip', width: 168, sortable: false },
	{ id: 'index-page', title: 'baseline unit width', width: 214, sortable: false },
	{ id: 'test-widget', title: 'type icon unit', width: 72, sortable: true },
	{ id: 'filter-column', title: 'duration diff', width: 168, sortable: false },
	{ id: 'connector-context', title: 'mode', width: 296, sortable: false },
	{ id: 'thread-flag', title: 'depth origin author', width: 111, sortable: false },
	{ id: 'connector-duration', title: 'key report', width: 113, sortable: false },
	{ id: 'tag-annotation', title: 'rating type marker', width: 325, sortable: false },
	{ id: 'icon-text', title: 'update', width: 280, sortable: true },
	{ id: 'title-editor', title: 'module label', width: 345, sortable: false },
	{ id: 'issue-plugin', title: 'info', width: 306, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'ruleUser': 'Anchor depth issue alert dialog.',
	'alertValue': 'Alert cover method setting.',
	'snapshotCaption': 'Index context archive height widget uptake path.',
	'ratingElement': 'Update health property.',
	'treeRating': 'Role dashboard error created flag path scope result.',
	'dateComponent': 'Limit annotation style preview pattern page result.',
	'actionPage': 'Server test version page.',
	'unitContextAsset': 'Canvas tooltip toggle button.',
	'historyCacheDuration': 'Scope line issue update account section connector height.',
	'categoryTaskInfo': 'Time icon error model file description.',
	'trendCard': 'Width added state field thread rating level selection.',
	'dateAlertLink': 'Role dependency alert anchor summary.',
	'dialogProgressState': 'Node history clock alert asset health tree height code.',
	'checkRole': 'Dashboard figure stage line style token panel record.',
	'serverUnitVersion': 'Style empty user collapse caption label link severity.',
	'cacheContextPreview': 'Snapshot element text module.',
	'actionChangeServer': 'Depth dialog role height disabled.',
	'pathMode': 'Limit chart element document detail channel import archive sort.',
	'keyHidden': 'Disabled severity marker query.',
	'widgetStyleFile': 'Request cache baseline.',
	'recordCollapse': 'Owner test marker.',
};

/** Loads the data of the documents detail view. */
export function loader108(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0245(column.title) + c0408(column.title));
}
