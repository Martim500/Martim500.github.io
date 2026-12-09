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
    slug: 'serverless-api-monitoring',
    title: {
      ja: 'サーバーレスな Web API と監視: API Gateway、Lambda、DynamoDB、CloudWatch',
      en: 'A serverless web API and its monitoring: API Gateway, Lambda, DynamoDB, and CloudWatch',
    },
    summary: {
      ja: 'API Gateway、Lambda、DynamoDB で作る Web API の流れと、CloudWatch Logs、メトリクスとアラーム、SNS による通知、X-Ray のトレースを動かして示す図解。Lambda の例外(502)やアクセス集中(429)を起こして、アラームが発報し通知が届くまでを確認できる。',
      en: 'An animated diagram of a web API built with API Gateway, Lambda, and DynamoDB, monitored with CloudWatch Logs, metrics and alarms, SNS notifications, and X-Ray traces. You can trigger Lambda exceptions (502) and throttling (429) and watch an alarm fire and a notification go out.',
    },
    date: '2026-12',
  },
  {
    slug: 'firehose-delivery-patterns',
    title: {
      ja: 'Data Firehose の扱い方: 配信先とバックアップの3パターン',
      en: 'Working with Data Firehose: three patterns for destinations and backup',
    },
    summary: {
      ja: 'CloudWatch Logs のログを Data Firehose で送るときの3つの設定(S3 だけに送る、HTTP エンドポイントと S3 に全件送る、失敗分だけ S3 に残す)を並べて動かす図解。HTTP エンドポイントへの配信失敗、S3 への書き込み拒否、Lambda 変換の失敗、24時間経過でのデータ消失も切り替えて確認できる。',
      en: 'An animated diagram comparing three Data Firehose setups for CloudWatch Logs: S3 only, HTTP endpoint plus a full S3 backup, and HTTP endpoint with only failed records kept in S3. You can also toggle HTTP delivery failures, denied S3 writes, Lambda transformation failures, and data loss after 24 hours.',
    },
    date: '2026-12',
  },
  {
    slug: 'firehose-sources-and-backup',
    title: {
      ja: 'Data Firehose の扱い方: 2つの入口と全件バックアップ',
      en: 'Working with Data Firehose: two ways in and a full S3 backup',
    },
    summary: {
      ja: 'Data Firehose にログを入れる2つの経路(CloudWatch Logs のサブスクリプションフィルター経由と、AWS サービスからの直接送信)と、HTTP エンドポイントへ送りながら全件を S3 にバックアップする設定を動かして示す図解。配信に失敗したレコードがエラー出力プレフィックスへ退避する流れも確認できる。',
      en: 'An animated diagram of two ways to get logs into Data Firehose (through a CloudWatch Logs subscription filter, or sent directly by an AWS service) and a setup that delivers to an HTTP endpoint while backing up every record to S3. It also shows failed records being moved to the error output prefix.',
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
      ja: '環境AからDの各環境の Web VPC と App VPC が、ルートテーブルで経路を引き、ピアリング接続を通って環境内の相手VPCと共有VPCにつながる様子を動かして示す図解。別環境宛ての通信が届かない理由(推移的ルーティングをしない)も確認できる。',
      en: 'An animated diagram of Web and App VPCs in four environments (A to D) looking up route tables and reaching the peer VPC in the same environment and a shared VPC over peering connections. It also shows why traffic to another environment does not get through (no transitive routing).',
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
