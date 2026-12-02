import type { Locale } from './translations';

export interface LocalizedBlueprintCopy {
  shortTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  cardSummary: string;
}

export const BLUEPRINT_I18N: Record<
  'notion-ecom-radar-agent' | 'global-ugc-matrix-agent' | 'crossborder-ops-finance-os',
  Partial<Record<Locale, LocalizedBlueprintCopy>>
> = {
  'notion-ecom-radar-agent': {
    es: {
      shortTitle: 'Radar de Productos Notion',
      heroTitle:
        'Convertí Notion en un Radar IA Automático de Productos Ganadores para Shopify y TikTok Shop',
      heroSubtitle:
        'Deja de perder 12 horas a la semana revisando anuncios y reseñas de 1 estrella. Conecta Notion + Make/n8n + Apify + Pipiads para puntuar productos de 0 a 100 y enviar borradores a Shopify con 1 clic.',
      cardSummary:
        'Extrae anuncios ganadores de TikTok y reseñas de 1–3 estrellas, puntúa cada producto 0–100 con IA, rellena Notion y crea borradores en Shopify.',
    },
    de: {
      shortTitle: 'Notion Produkt-Radar',
      heroTitle:
        'So machst du Notion zum vollautomatischen KI-Produktradar für Shopify & TikTok Shop',
      heroSubtitle:
        'Spare 12 Stunden pro Woche bei der Produktsuche: Verbinde Notion + Make/n8n + Apify + Pipiads, bewerte Produkte von 0–100 und pushe Gewinner mit 1 Klick als Shopify-Entwurf.',
      cardSummary:
        'Scrapt TikTok-Gewinner-Ads & 1–3-Sterne-Reviews, bewertet Produkte 0–100 per KI-Skill, befüllt Notion und erstellt Shopify-Entwürfe.',
    },
    fr: {
      shortTitle: 'Radar Produits Notion',
      heroTitle:
        'Transformez Notion en Radar Produits IA Automatisé pour Shopify & TikTok Shop',
      heroSubtitle:
        'Arrêtez de perdre 12h/semaine sur les pubs et avis 1 étoile. Reliez Notion + Make/n8n + Apify + Pipiads pour noter chaque produit sur 100 et créer vos brouillons Shopify en 1 clic.',
      cardSummary:
        'Scrape les pubs TikTok gagnantes et avis 1–3 étoiles, note les produits sur 100, remplit Notion et pousse les fiches dans Shopify.',
    },
    ja: {
      shortTitle: 'Notion商品リサーチレーダー',
      heroTitle:
        'NotionをShopify・TikTok Shop向け「全自動AI売れ筋商品レーダー」に変える設計図',
      heroSubtitle:
        '毎週12時間の広告チェックと低評価レビュー分析を自動化。Notion + Make/n8n + Apify + Pipiadsを連携し、商品を100点満点でスコアリングしてShopify下書きまで自動生成します。',
      cardSummary:
        'TikTok勝ち広告と星1〜3レビューを自動取得し、AIスキルで100点評価・Notion蓄積・Shopify下書き作成まで一気通貫で自動化。',
    },
  },
  'global-ugc-matrix-agent': {
    es: {
      shortTitle: 'Matriz UGC Global',
      heroTitle:
        'Convierte 1 Video Ganador en una Matriz UGC en 3 Países y Embudo Automático en beehiiv',
      heroSubtitle:
        'Escala un solo producto ganador en EE. UU., España y Alemania sin agencia: combina ElevenLabs + HeyGen + AdsPower + beehiiv en un servidor n8n de $4.99/mes o Make.com.',
      cardSummary:
        'Convierte 1 anuncio ganador en guiones nativos US/ES/DE, voces ElevenLabs, perfiles AdsPower aislados y correos semanales en beehiiv.',
    },
    de: {
      shortTitle: 'Globale UGC-Matrix',
      heroTitle:
        'Aus 1 Gewinner-Video in 3 Länder: Mehrsprachige UGC-Matrix & beehiiv-Retention-Agent',
      heroSubtitle:
        'Skaliere dein Produkt nach USA, Spanien und DACH ohne teure Agentur: Kombiniere ElevenLabs + HeyGen + AdsPower + beehiiv auf einem $4,99-n8n-VPS.',
      cardSummary:
        'Verwandelt 1 Gewinner-Clip in native US/ES/DE-Skripte, KI-Voiceovers, getrennte AdsPower-Profile und automatische beehiiv-Newsletter.',
    },
    fr: {
      shortTitle: 'Matrice UGC Globale',
      heroTitle:
        'Transformez 1 Vidéo Gagnante en Matrice UGC 3 Pays et Funnel beehiiv Automatisé',
      heroSubtitle:
        'Déployez un produit gagnant aux USA, en Espagne et en Allemagne sans agence : combinez ElevenLabs + HeyGen + AdsPower + beehiiv sur Make ou n8n à $4,99/mois.',
      cardSummary:
        'Adapte 1 vidéo produit en scripts natifs US/ES/DE, voix ElevenLabs, profils AdsPower isolés et emails de rétention beehiiv.',
    },
    ja: {
      shortTitle: '多言語UGCマトリクス',
      heroTitle:
        '1本の勝ち商品動画を3カ国UGCクリエイティブ＆beehiiv自動メルマガへ展開するAI設計図',
      heroSubtitle:
        '外注代理店なしで米国・スペイン・ドイツ市場へ同時展開。ElevenLabs + HeyGen + AdsPower + beehiivを月額$4.99のn8n VPSまたはMakeで統合自動化します。',
      cardSummary:
        '1本の勝ち動画から英語・西語・独語スクリプト、AIナレーション、AdsPowerアカウント管理、beehiivメルマガ下書きまで自動生成。',
    },
  },
  'crossborder-ops-finance-os': {
    es: {
      shortTitle: 'Ops y Margen FX OS',
      heroTitle:
        'Automatiza Reseñas Negativas, Borradores de Soporte y Alertas de Comisiones FX',
      heroSubtitle:
        'Protege la reputación de tus tiendas en Amazon y Shopify y deja de perder un 3% en transferencias bancarias. Conecta Firecrawl + ClickUp + Wise + Helium 10 24/7.',
      cardSummary:
        'Vigila reseñas negativas con Firecrawl, redacta respuestas nativas, detecta fugas FX para Wise y enruta tickets P0 en ClickUp.',
    },
    de: {
      shortTitle: 'Ops & FX-Marge OS',
      heroTitle:
        'Negative Reviews, mehrsprachiger Support & Bank-FX-Gebühren vollautomatisch im Griff',
      heroSubtitle:
        'Schütze dein Amazon-FBA- & Shopify-Rating und stoppe 3 % versteckte Wechselkursverluste mit Firecrawl + ClickUp + Wise Business + Helium 10 rund um die Uhr.',
      cardSummary:
        'Überwacht 1-Sterne-Reviews via Firecrawl, entwirft Antworten, meldet FX-Verluste für Wise und erstellt P0-Tickets in ClickUp.',
    },
    fr: {
      shortTitle: 'Ops & Marge FX OS',
      heroTitle:
        'Automatisez le Tri des Avis Négatifs, le Support Multilingue et les Alertes Frais FX',
      heroSubtitle:
        'Protégez vos boutiques Amazon & Shopify et récupérez 3 % de marge sur vos virements internationaux avec Firecrawl + ClickUp + Wise + Helium 10.',
      cardSummary:
        'Surveille les avis 1 étoile via Firecrawl, rédige les réponses clients, alerte sur les frais FX Wise et crée des tickets P0 dans ClickUp.',
    },
    ja: {
      shortTitle: '越境Ops＆為替防御OS',
      heroTitle:
        'Amazon・Shopifyの低評価監視・多言語CS下書き・銀行為替ロス検知を24時間自動化',
      heroSubtitle:
        '不良ロットによる低評価急増と国際送金の隠れ3%為替ロスを未然に防御。Firecrawl + ClickUp + Wise Business + Helium 10をAIエージェントで直結します。',
      cardSummary:
        'Firecrawlで低評価を監視し、多言語返信案の作成・Wise向け為替ロス検知・ClickUpのP0緊急タスク化までを自動化。',
    },
  },
};

export const COMPARISON_I18N: Record<
  string,
  Partial<Record<Locale, { headline: string; bottomLine: string }>>
> = {
  'make-vs-n8n': {
    es: {
      headline: 'Make.com vs. n8n (Cloud y VPS de $5) para Agentes IA de Ecommerce',
      bottomLine:
        'Empieza gratis en Make.com (1.000 ops/mes) para validar en 15 minutos; migra a n8n autohospedado en un VPS Hostinger de $4.99/mes cuando escales volumen.',
    },
    de: {
      headline: 'Make.com vs. n8n (Cloud & $5 Self-Hosted VPS) für E-Commerce-KI-Agenten',
      bottomLine:
        'Starte kostenlos mit Make.com (1.000 Ops/Monat) für schnelles Setup; wechsle bei hohem Volumen auf Self-Hosted n8n auf einem $4,99 Hostinger VPS.',
    },
    fr: {
      headline: 'Make.com vs n8n (Cloud & VPS à $5) pour les Agents IA E-commerce',
      bottomLine:
        'Démarrez gratuitement sur Make.com (1 000 ops/mois) pour valider vite ; passez à n8n auto-hébergé sur un VPS Hostinger à $4,99/mois pour le gros volume.',
    },
    ja: {
      headline: 'Make.com vs n8n（クラウド＆月額$5 VPS）：越境EC向けAI自動化徹底比較',
      bottomLine:
        '最初はMake.com無料枠（月1,000回）で15分検証し、商品リサーチ量が増えたら月額$4.99のHostinger VPS版n8nへ移行するのが最安・最強です。',
    },
  },
  'adspower-vs-multilogin': {
    es: {
      headline: 'AdsPower vs. Multilogin (2026): Mejor Navegador Antidetect para TikTok Shop',
      bottomLine:
        'AdsPower gana en relación calidad-precio y RPA sin código (5 perfiles gratis); Multilogin destaca para agencias con proxies residenciales integrados.',
    },
    de: {
      headline: 'AdsPower vs. Multilogin (2026): Bester Antidetect-Browser für TikTok Shop',
      bottomLine:
        'AdsPower gewinnt bei Preis-Leistung & No-Code-RPA (5 Gratis-Profile); Multilogin punktet bei Agenturen dank integrierter Residential-Proxies.',
    },
    fr: {
      headline: 'AdsPower vs Multilogin (2026) : Quel Navigateur Antidetect pour TikTok Shop ?',
      bottomLine:
        'AdsPower gagne sur le rapport qualité-prix et le RPA (5 profils gratuits) ; Multilogin s’impose pour les agences avec proxies résidentiels inclus.',
    },
    ja: {
      headline: 'AdsPower vs Multilogin（2026）：TikTok Shop複数アカウント管理はどっち？',
      bottomLine:
        'コスパとノーコードRPA（無料5プロファイル）ならAdsPower、レジデンシャルプロキシ込みの堅牢性重視ならMultiloginが最適です。',
    },
  },
  'wise-vs-payoneer': {
    es: {
      headline: 'Wise Business vs. Payoneer (2026): Menores Comisiones FX para Shopify y Amazon',
      bottomLine:
        'Muchos vendedores combinan ambos: Wise Business para el tipo de cambio real (~0,45%) y Payoneer como respaldo nativo de marketplaces.',
    },
    de: {
      headline: 'Wise Business vs. Payoneer (2026): Günstigste FX-Gebühren für Shopify & Amazon',
      bottomLine:
        'Viele 7-stellige Händler nutzen beide: Wise Business als Hauptkonto zum echten Wechselkurs (~0,45 %) und Payoneer als Marktplatz-Backup.',
    },
    fr: {
      headline: 'Wise Business vs Payoneer (2026) : Frais FX les Plus Bas pour Shopify & Amazon',
      bottomLine:
        'La plupart des vendeurs gardent les deux : Wise Business pour le taux réel (~0,45 %) et Payoneer comme rail natif pour les marketplaces.',
    },
    ja: {
      headline: 'Wise Business vs Payoneer（2026）：Shopify・Amazon越境売上の為替手数料比較',
      bottomLine:
        '実勢レート（約0.45%）で利益を守るWise Businessをメイン口座にし、Amazonなどモール直結用にPayoneerを併用する二刀流が王道です。',
    },
  },
  'beehiiv-vs-klaviyo': {
    es: {
      headline: 'beehiiv vs. Klaviyo (2026): Ahorra en Email Marketing como Marca DTC',
      bottomLine:
        'Empieza en beehiiv (gratis hasta 2.500 suscriptores y precio plano) si vendes con contenido; pasa a Klaviyo solo al superar $50k–$100k/mes con muchos SKUs.',
    },
    de: {
      headline: 'beehiiv vs. Klaviyo (2026): E-Mail-Marketing für schlanke DTC-Marken',
      bottomLine:
        'Starte mit beehiiv (bis 2.500 Kontakte gratis & Flatrate) für content-getriebenes DTC; Klaviyo lohnt sich erst bei großen Multi-SKU-Shops.',
    },
    fr: {
      headline: 'beehiiv vs Klaviyo (2026) : Quelle Plateforme Email pour Marques DTC ?',
      bottomLine:
        'Démarrez sur beehiiv (gratuit jusqu’à 2 500 abonnés) pour réduire vos coûts fixes ; passez sur Klaviyo uniquement à forte volumétrie multi-SKU.',
    },
    ja: {
      headline: 'beehiiv vs Klaviyo（2026）：小規模DTCブランドがメール固定費を抑える選び方',
      bottomLine:
        '登録者2,500人まで無料のbeehiivで固定費を抑えて週次配信を回し、SKUが多く複雑なカート落ち自動化が必要になった段階でKlaviyoを検討するのが賢明です。',
    },
  },
  'elevenlabs-vs-heygen': {
    es: {
      headline: 'ElevenLabs vs. HeyGen (2026): Voz IA vs. Doblaje con Lip-Sync para Anuncios',
      bottomLine:
        'Empieza con ElevenLabs ($5/mes) para demos de producto y B-roll; añade HeyGen cuando un anuncio con presentador supere 3x ROAS.',
    },
    de: {
      headline: 'ElevenLabs vs. HeyGen (2026): KI-Voiceover vs. Lip-Sync-Übersetzung für Ads',
      bottomLine:
        'Starte mit ElevenLabs ($5/Mo) für Produkt-Demos & B-Roll; ergänze HeyGen für Talking-Head-Gewinner mit starkem ROAS.',
    },
    fr: {
      headline: 'ElevenLabs vs HeyGen (2026) : Voix IA vs Doublage Vidéo pour Pubs UGC',
      bottomLine:
        'Commencez par ElevenLabs ($5/mois) pour vos démos produit ; ajoutez HeyGen dès qu’une pub face-caméra dépasse 3x de ROAS.',
    },
    ja: {
      headline: 'ElevenLabs vs HeyGen（2026）：越境UGC動画の音声AIとリップシンク翻訳比較',
      bottomLine:
        '商品デモや手元動画の多言語化は月額$5のElevenLabsが最速高ROI、顔出し勝ち広告の海外展開にはHeyGenを組み合わせるのが鉄板です。',
    },
  },
};
