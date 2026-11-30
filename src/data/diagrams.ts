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
    slug: 'vpc-peering-route-tables',
    title: {
      ja: '検証アカウントのVPC、ピアリング接続、ルートテーブル',
      en: 'VPCs, peering connections, and route tables in a test account',
    },
    summary: {
      ja: 'stg1からstg4の各環境のfront VPCとmicrosvc VPCが、ルートテーブルで経路を引き、ピアリング接続を通って環境内の相手VPCと共有の運用VPCにつながる様子を動かして示す図解。別環境宛ての通信が届かない理由(推移的ルーティングをしない)も確認できる。',
      en: 'An animated diagram of front and microsvc VPCs in four environments (stg1 to stg4) looking up route tables and reaching the peer VPC in the same environment and a shared operations VPC over peering connections. It also shows why traffic to another environment does not get through (no transitive routing).',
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
