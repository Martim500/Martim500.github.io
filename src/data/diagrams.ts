// 動く図解の一覧。図解本体は単体のHTMLで、public/diagrams/<slug>/index.html に置く。
// 公開URLは /diagrams/<slug>/ 。ここに1件足すと、一覧ページ(/diagrams/)に出る。
//
// 追加例:
//   {
//     slug: 's3-lambda-event',
//     title: { ja: '日本語タイトル', en: 'English title' },
//     summary: { ja: '1文の説明', en: 'One-sentence description' },
//     date: '2026-11',
//   },
//
// 機密(会社の内部構成のうち未公開のもの、顧客名、アカウントID)は書かない。

import type { Lang } from './site';

export interface Diagram {
  slug: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  date: string; // YYYY-MM
}

export const diagrams: Diagram[] = [
  {
    slug: 'firehose-aurora-log-3patterns',
    title: {
      ja: 'Data Firehose 配信3パターン(Aurora のログ3種類)',
      en: 'Three Data Firehose delivery patterns for three kinds of Aurora logs',
    },
    summary: {
      ja: 'Aurora の全クエリログ、IAM 認証エラー、エラーログが、それぞれ別の Firehose を通って S3 とサードパーティ監視サービスへ届く様子を動かして示す図解。監視サービスへの配信失敗、S3 への書き込み拒否、24時間経過でのデータ消失も切り替えて確認できる。',
      en: 'An animated diagram of three kinds of Aurora logs (all queries, IAM auth errors, and errors) flowing through separate Firehose streams to S3 and a third-party monitoring service. You can also toggle delivery failures, denied S3 writes, and data loss after 24 hours.',
    },
    date: '2026-12',
  },
  {
    slug: 'firehose-pattern2-aurora-nfw',
    title: {
      ja: 'Firehose パターン②: 監視サービスと S3 の両方に全件送る(Aurora と Network Firewall)',
      en: 'Firehose pattern 2: sending every record to both a monitoring service and S3 (Aurora and Network Firewall)',
    },
    summary: {
      ja: 'Aurora の IAM 認証エラーログと Network Firewall の Alert ログが、Firehose から監視サービスへの本配信と S3 へのバックアップの両方に全件流れる様子を動かして示す図解。配信失敗時にエラー出力プレフィックスへ退避する流れも確認できる。',
      en: 'An animated diagram of Aurora IAM auth error logs and Network Firewall alert logs sent by Firehose to a monitoring service while every record is also backed up to S3. It also shows how failed deliveries are moved to the error output prefix.',
    },
    date: '2026-12',
  },
  {
    slug: 'vpc-peering-route-tables',
    title: {
      ja: 'マルチVPC構成のピアリング接続とルートテーブル',
      en: 'Peering connections and route tables in a multi-VPC setup',
    },
    summary: {
      ja: 'multi1からmulti4の各環境のフロントVPCとバックVPCが、ルートテーブルで経路を引き、ピアリング接続を通って環境内の相手VPCと共通VPCにつながる様子を動かして示す図解。別環境宛ての通信が届かない理由(推移的ルーティングをしない)も確認できる。',
      en: 'An animated diagram of front and back VPCs in four environments (multi1 to multi4) looking up route tables and reaching the peer VPC in the same environment and a common VPC over peering connections. It also shows why traffic to another environment does not get through (no transitive routing).',
    },
    date: '2026-11',
  },
  {
    slug: 'waf-apigw-alb-path-routing',
    title: {
      ja: 'WAF・API Gateway・ALBによるパス振り分けと迂回アクセスの排除',
      en: 'Path routing with WAF, API Gateway, and ALB, and blocking requests that bypass the WAF',
    },
    summary: {
      ja: 'サードパーティWAF、API Gatewayのベースパスマッピング、VPC Link経由の内部ALBの構成で、パスごとの振り分けを動かして示す図解。WAFを通らない直接アクセスを、ALBのリスナールールでX-Forwarded-Forを判定して403にする流れも確認できる。',
      en: 'An animated diagram of path-based routing through a third-party WAF, API Gateway base path mappings, and an internal ALB behind a VPC Link. It also shows how direct requests that skip the WAF are rejected with 403 by ALB listener rules that check X-Forwarded-For.',
    },
    date: '2026-11',
  },
  {
    slug: 'vpc-nfw-waf-alb-ec2',
    title: {
      ja: '名前解決からEC2まで: Route 53、NFW、WAF、ALBを通る通信',
      en: 'From DNS to EC2: traffic through Route 53, Network Firewall, WAF, and ALB',
    },
    summary: {
      ja: 'DNSキャッシュとRoute 53での名前解決から、IGWのエッジルートでNetwork Firewallを経由し、AWS WAF付きのALBを通ってPrivateサブネットのEC2に届くまでの通信を動かして示す図解。',
      en: 'An animated diagram of a request resolved via DNS cache and Route 53, routed through Network Firewall by IGW ingress routing, then through an ALB with AWS WAF to an EC2 instance in a private subnet.',
    },
    date: '2026-11',
  },
];
