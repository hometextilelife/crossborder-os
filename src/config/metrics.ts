import rawMetrics from './registry-metrics.json';

/**
 * 全站唯一数据与定价口径源（Single Source of Truth）
 * 任何页面引用实体数、备案数、公开目录档案数或服务定价时，统一从此模块读取，
 * 避免跨页数字冲突。registry-metrics.json 由 data-pipeline/sync_to_site.py 自动刷新。
 */
const totalEntities = Number(rawMetrics.total_entities) || 4874;
const totalFilings = Number(rawMetrics.total_registrations) || 8609;
const publishedProfiles = Number(rawMetrics.published_profiles) || 601;

export const SITE_METRICS = {
  /** 跨美/欧/巴 5 大官方公开源去重归并后的中国制造实体总数 */
  totalEntities,
  totalEntitiesFormatted: totalEntities.toLocaleString('en-US'),
  /** 官方证书与注册备案总数 */
  totalFilings,
  totalFilingsFormatted: totalFilings.toLocaleString('en-US'),
  /** 站点公开预渲染的精选出口商档案页数量（仅公开注册快照，尚未人工尽调） */
  publishedProfiles,
  publishedProfilesFormatted: publishedProfiles.toLocaleString('en-US'),
  /** 最近一次官方注册源同步日期 */
  lastRegistrySyncDate: rawMetrics.generated_at || '2026-12-05',
  /** 法规指引与合规文案最近人工复核日期 */
  regulatoryLastReviewed: '2026-12-06',
  /** 样报实际页数（与 public/downloads/*.pdf 严格一致） */
  drinkwareSamplePages: 5,
  medicalSamplePages: 3,
  bodies: rawMetrics.bodies,
} as const;

export const SITE_SLA = {
  certReport: 'Instant automated PDF delivery',
  fullDossier: 'Instant automated digital package',
  deskHours: '24/7 Automated Self-Service Platform · Support: support@sinodossier.com',
  clockRule:
    'Digital verification software passes, automated PDF compliance dossiers, and bilingual verification templates are generated and delivered electronically immediately upon checkout confirmation.',
} as const;

export const SITE_PRICING = {
  certAuditUsd: 99,
  certAuditLabel: '$99',
  fullDossierUsd: 299,
  fullDossierLabel: '$299',
  shortlistPackUsd: 699,
  shortlistPackLabel: '$699',
  monitoringMonthlyUsd: 49,
  monitoringMonthlyLabel: '$49/mo',
  monitoringAnnualUsd: 299,
  monitoringAnnualLabel: '$299/yr',
  rush12hAddOnUsd: 50,
  videoWalkthroughAddOnUsd: 49,
  upgradeWindowDays: 7,
  creditWindowDays: 7,
} as const;
