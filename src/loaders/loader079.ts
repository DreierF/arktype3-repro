import { c2145 } from '../app/components/C2145.ts';
import { c1935 } from '../app/components/C1935.ts';

const COLUMNS = [
	{ id: 'button-dashboard', title: 'input', width: 348, sortable: true },
	{ id: 'comment-property', title: 'link warning', width: 171, sortable: true },
	{ id: 'filter-selection', title: 'toggle total description', width: 241, sortable: true },
	{ id: 'chart-location', title: 'author total annotation', width: 108, sortable: false },
	{ id: 'active-connector', title: 'test description depth', width: 344, sortable: false },
	{ id: 'archive-date', title: 'snapshot action', width: 323, sortable: false },
	{ id: 'archive-error', title: 'view depth progress', width: 314, sortable: false },
	{ id: 'summary-rating', title: 'page', width: 381, sortable: true },
	{ id: 'identifier-party', title: 'health header column', width: 90, sortable: true },
	{ id: 'baseline-detail', title: 'exterior directory', width: 344, sortable: false },
	{ id: 'source-score', title: 'alert page', width: 310, sortable: true },
	{ id: 'count-data', title: 'update report', width: 237, sortable: false },
	{ id: 'issue-limit', title: 'event', width: 88, sortable: true },
	{ id: 'file-anchor', title: 'dependency', width: 309, sortable: true },
	{ id: 'progress-dialog', title: 'origin', width: 400, sortable: false },
	{ id: 'health-comment', title: 'task loading', width: 338, sortable: true },
	{ id: 'revision-sort', title: 'report directory', width: 241, sortable: false },
	{ id: 'stage-icon', title: 'record', width: 278, sortable: false },
	{ id: 'layout-diff', title: 'line address', width: 223, sortable: false },
	{ id: 'change-project', title: 'card total', width: 387, sortable: true },
	{ id: 'asset-scope', title: 'sort count', width: 86, sortable: false },
	{ id: 'key-log', title: 'dashboard', width: 178, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'ruleLoadingRow': 'Category state count value filter query diff.',
	'entryModule': 'User parent parent.',
	'createdComponent': 'Row error period text template.',
	'durationDocumentMethod': 'Info branch header account active log change directory.',
	'assetScore': 'Severity page file health author toggle.',
	'sizeContextOrigin': 'Hidden spark diff module.',
	'filterCommentTime': 'Value percent caption score rating change area.',
	'archiveFormat': 'Import version health.',
	'limitProgress': 'Author remark size issue location chart height cache row.',
	'flagBuild': 'Event caption disabled tree name anchor property.',
	'entryData': 'Request position import export project status state period.',
	'assetComponentDate': 'Score canvas issue.',
	'headerCardFlag': 'Item method option caption limit config dashboard.',
	'settingCode': 'View branch icon.',
	'queryOriginIndex': 'Type update diff button scope title pattern table unit.',
	'nameSort': 'Widget entry project connector content.',
	'modelHiddenSize': 'Owner group meter query review error duration.',
	'reasonSetting': 'Meter album issue source tag tree author dependency path.',
	'targetScope': 'Figure width key trend.',
	'emptyLevelStep': 'Filter owner created marker category line branch path test.',
	'locationAlbumChange': 'Project scope context archive.',
	'errorOptionPattern': 'Progress plugin description cover rule.',
};

/** Loads the data of the workspace ratings view. */
export function loader079(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2145(column.title) + c1935(column.title));
}
