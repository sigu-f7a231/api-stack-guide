// 評価は 1〜5。数値は筆者の目安で、公式なベンチマークではありません。
// learn: 学びやすさ / perf: 処理の速さ / eco: 情報量・ライブラリ・求人の多さ

export type Lang = {
  id: string
  name: string
  dot: string
  summary: string
  pros: string[]
  cons: string[]
}

export type Framework = {
  id: string
  name: string
  lang: string
  kind: string
  learn: number
  perf: number
  eco: number
  summary: string
  good: string[]
  care: string[]
  url: string
}

export const langs: Lang[] = [
  {
    id: 'ts', name: 'TypeScript', dot: '#4f7aa8',
    summary: 'フロントと同じ言語でAPIまで書ける。型でフロントとAPIの受け渡しを守れるのが最大の強み。',
    pros: ['フロントと言語を揃えられる', 'npmの部品が膨大', 'サーバーレスやエッジで動かしやすい'],
    cons: ['ライブラリの流行り廃りが早い', 'CPUを使う重い処理は苦手'],
  },
  {
    id: 'py', name: 'Python', dot: '#b58f3a',
    summary: '読みやすく、AI・データ処理のライブラリが最強。機械学習やLLMとつなぐAPIなら第一候補。',
    pros: ['文法がやさしい', 'AI・データ分析の部品が豊富', '日本語の情報が多い'],
    cons: ['素の実行速度は遅め', '型は任意なので大規模では規律が要る'],
  },
  {
    id: 'rb', name: 'Ruby', dot: '#a5524a',
    summary: 'Railsと共に「少人数で速く作る」ための言語。決まりごとに乗れば驚くほど早く形になる。',
    pros: ['書いていて気持ちいい文法', 'Railsの生産性', '国内のスタートアップ実績'],
    cons: ['実行速度は速くない', 'Rails以外の選択肢は小さめ'],
  },
  {
    id: 'php', name: 'PHP', dot: '#6f6aa6',
    summary: '安いレンタルサーバーでも動く実用派。Laravelの登場で設計も道具も現代的になった。',
    pros: ['どこでも動かせる', 'Laravelが全部入り', '案件・求人が多い'],
    cons: ['古いコードの情報が混ざる', '常駐・リアルタイム処理は工夫が要る'],
  },
  {
    id: 'go', name: 'Go', dot: '#3f8c9a',
    summary: 'シンプルな文法と高い性能を両立。標準ライブラリだけでAPIが書け、1ファイルの実行形式で配れる。',
    pros: ['速くてメモリが軽い', '並行処理が簡単', 'デプロイが楽（単一バイナリ）'],
    cons: ['書く量はやや多い', '全部入りフレームワークの文化は薄い'],
  },
  {
    id: 'rs', name: 'Rust', dot: '#9a6a45',
    summary: '最速クラスかつメモリ安全。止まってはいけない・重い処理を捌くAPIで力を発揮する。',
    pros: ['トップクラスの性能', 'バグがコンパイル時に見つかる', '省メモリでコストが下がる'],
    cons: ['学習の山が高い', 'ビルドに時間がかかる'],
  },
  {
    id: 'java', name: 'Java', dot: '#b0703c',
    summary: '銀行・大企業の基幹で使われ続ける安定株。大人数で長く保守するAPIに強い。',
    pros: ['長期保守の実績', '人材が多い', '監視・運用の道具が成熟'],
    cons: ['記述量と設定が多め', '小さく始めるには重い'],
  },
  {
    id: 'kt', name: 'Kotlin', dot: '#7d68a8',
    summary: 'Javaの資産をそのまま使える現代的な言語。Androidアプリと言語を揃えたい時にも。',
    pros: ['Javaより簡潔', 'null安全', 'Spring・Ktorどちらも使える'],
    cons: ['日本語情報はJavaより少なめ', 'ビルドがやや重い'],
  },
  {
    id: 'cs', name: 'C#', dot: '#5b8a5f',
    summary: 'Microsoftの.NETで動く高性能な言語。Azureや社内Windows環境、Unityとの相性が良い。',
    pros: ['ASP.NET Coreが速い', 'IDE（Visual Studio/Rider）が優秀', '企業システムの実績'],
    cons: ['スタートアップ界隈では少数派', 'Microsoft寄りの情報が多い'],
  },
  {
    id: 'ex', name: 'Elixir', dot: '#7b5f8e',
    summary: '大量の同時接続に強いErlang VM上の言語。チャットや通知などリアルタイムが本領。',
    pros: ['同時接続とリアルタイムに強い', '落ちても自動で立ち直る設計', 'Phoenixの生産性'],
    cons: ['人材が少ない', '関数型の考え方に慣れが要る'],
  },
  {
    id: 'sw', name: 'Swift', dot: '#c0663f',
    summary: 'iOSアプリと同じ言語でサーバーも書ける。アプリ開発者が一人でAPIまで作る時の選択肢。',
    pros: ['iOSとコードや型を共有できる', '速くて安全'],
    cons: ['サーバー用途の情報はかなり少ない', 'ホスティングの選択肢が限られる'],
  },
  {
    id: 'dt', name: 'Dart', dot: '#4a8fb0',
    summary: 'Flutterと同じ言語。Flutterアプリの裏側をまとめて一人で作りたい時に。',
    pros: ['Flutterとモデルを共有', '文法が素直'],
    cons: ['サーバー用途は発展途上', '本番事例が少ない'],
  },
]

export const frameworks: Framework[] = [
  // TypeScript
  { id: 'hono', name: 'Hono', lang: 'ts', kind: '軽量・どこでも動く', learn: 4, perf: 5, eco: 3,
    summary: 'Cloudflare Workers・Bun・Deno・Node・Vercelのどこでも同じコードで動く小さく速いフレームワーク。',
    good: ['エッジ／サーバーレスに最適', 'RPC機能でフロントに型が届く', 'Web標準APIだけで書ける'],
    care: ['認証やDB周りは自分で組み合わせる', '大規模な設計の型は自分で決める'], url: 'https://hono.dev/' },
  { id: 'express', name: 'Express', lang: 'ts', kind: '定番・最小', learn: 5, perf: 2, eco: 5,
    summary: 'Node.jsで最も歴史のある定番。情報量は随一で、学習用や既存資産の保守に。',
    good: ['どんな疑問も検索すれば答えがある', 'ミドルウェアが無数にある'],
    care: ['新規なら速さと型でFastify/Honoが有利', 'TypeScript対応は後付け'], url: 'https://expressjs.com/' },
  { id: 'fastify', name: 'Fastify', lang: 'ts', kind: '高速・堅実', learn: 4, perf: 4, eco: 4,
    summary: 'Expressの書き心地のまま速く、スキーマで入力チェックとドキュメント生成まで行える。',
    good: ['JSONスキーマで検証とOpenAPIを自動化', 'プラグイン設計が整理されている'],
    care: ['エッジ環境では動かない（Node前提）'], url: 'https://fastify.dev/' },
  { id: 'nest', name: 'NestJS', lang: 'ts', kind: '全部入り・大規模', learn: 2, perf: 3, eco: 4,
    summary: 'Angular風の構成で、DI・モジュール・ガードなど大人数開発の決まりが最初から揃う。',
    good: ['チームで書き方が揃う', 'GraphQL・WebSocket・キューも公式で対応'],
    care: ['小さなAPIには大げさ', 'デコレーターと概念が多い'], url: 'https://nestjs.com/' },
  { id: 'elysia', name: 'Elysia', lang: 'ts', kind: 'Bun専用・高速', learn: 4, perf: 5, eco: 2,
    summary: 'Bunランタイム向けの高速フレームワーク。型推論が強く、Eden Treatyでフロントに型を渡せる。',
    good: ['Bunの速さをそのまま活かせる', '型安全が徹底している'],
    care: ['Bun前提', 'まだ若く本番事例は少なめ'], url: 'https://elysiajs.com/' },
  { id: 'next', name: 'Next.js（Route Handlers）', lang: 'ts', kind: '画面と一体', learn: 3, perf: 3, eco: 5,
    summary: '画面を作るNext.jsの中にAPIも置く方式。別サーバーを立てずに済む。',
    good: ['フロントと同じリポジトリで完結', 'Vercelにそのまま載る'],
    care: ['APIだけを他アプリから使うなら独立させた方が整理しやすい'], url: 'https://nextjs.org/docs/app/building-your-application/routing/route-handlers' },
  { id: 'trpc', name: 'tRPC', lang: 'ts', kind: '型共有の仕組み', learn: 3, perf: 3, eco: 3,
    summary: 'URL設計を書かずに、サーバーの関数をフロントから型付きで呼べる仕組み。Next.jsやFastifyと組む。',
    good: ['フロントとAPIの型ズレがゼロになる'],
    care: ['TypeScript以外のクライアント（スマホアプリ等）には不向き'], url: 'https://trpc.io/' },
  { id: 'adonis', name: 'AdonisJS', lang: 'ts', kind: '全部入り', learn: 3, perf: 3, eco: 2,
    summary: 'Node版のLaravel/Rails。ORM・認証・バリデーション・メールまで公式で揃う。',
    good: ['必要な部品が最初から一式ある', 'ドキュメントが丁寧'],
    care: ['利用者は多くない'], url: 'https://adonisjs.com/' },

  // Python
  { id: 'fastapi', name: 'FastAPI', lang: 'py', kind: '型で書く・自動ドキュメント', learn: 5, perf: 4, eco: 5,
    summary: '型ヒントを書くだけで入力チェックとSwagger画面が自動で付く。Python製APIの現在の定番。',
    good: ['APIドキュメントが勝手にできる', 'AI・機械学習のコードとそのままつながる', '非同期処理に対応'],
    care: ['管理画面や認証は自分で組み合わせる'], url: 'https://fastapi.tiangolo.com/' },
  { id: 'django', name: 'Django（DRF / Ninja）', lang: 'py', kind: '全部入り', learn: 3, perf: 2, eco: 5,
    summary: 'ORM・認証・管理画面まで揃う老舗。APIはDjango REST FrameworkかDjango Ninjaで作る。',
    good: ['管理画面が自動で手に入る', 'セキュリティ対策が標準で厚い'],
    care: ['小さなAPIには重い', '非同期対応は部分的'], url: 'https://www.djangoproject.com/' },
  { id: 'flask', name: 'Flask', lang: 'py', kind: '最小', learn: 5, perf: 2, eco: 4,
    summary: '必要なものだけ足していく小さなフレームワーク。数本のエンドポイントなら最短。',
    good: ['覚えることが少ない', '小さな道具やプロトタイプに向く'],
    care: ['新規ならFastAPIの方が型と速度で有利'], url: 'https://flask.palletsprojects.com/' },
  { id: 'litestar', name: 'Litestar', lang: 'py', kind: '高速・高機能', learn: 3, perf: 4, eco: 2,
    summary: 'FastAPIに近い書き方で、DIやDB連携など大きめのアプリ向けの機能を厚くしたもの。',
    good: ['速い', 'SQLAlchemy連携が公式'],
    care: ['情報量はまだ少ない'], url: 'https://litestar.dev/' },

  // Ruby
  { id: 'rails', name: 'Ruby on Rails（API mode）', lang: 'rb', kind: '全部入り', learn: 3, perf: 2, eco: 5,
    summary: 'DB設計・認証・メール・ジョブまで「決まった書き方」で一気に作れる。--apiで画面なしのAPI専用に。',
    good: ['少人数でも作る速さが段違い', 'gemが成熟している', '国内の事例と求人が多い'],
    care: ['決まりから外れると苦労する', '速度より生産性を取る設計'], url: 'https://rubyonrails.org/' },
  { id: 'sinatra', name: 'Sinatra', lang: 'rb', kind: '最小', learn: 5, perf: 2, eco: 3,
    summary: '数行でAPIが立つRubyの軽量フレームワーク。小さな道具やWebhook受け口に。',
    good: ['とにかく短く書ける'],
    care: ['大きくなったらRailsかRodaへ'], url: 'https://sinatrarb.com/' },
  { id: 'hanami', name: 'Hanami', lang: 'rb', kind: '設計重視', learn: 2, perf: 3, eco: 1,
    summary: 'Railsより責務の分け方を厳密にしたRubyのフレームワーク。',
    good: ['大きくなっても構造が崩れにくい'],
    care: ['日本語情報がほぼない'], url: 'https://hanamirb.org/' },
  { id: 'roda', name: 'Roda', lang: 'rb', kind: '軽量・高速', learn: 3, perf: 3, eco: 1,
    summary: 'ルーティングを木構造で書くRubyの軽量フレームワーク。Sinatraより速い。',
    good: ['軽くて速い', 'プラグインで必要な分だけ足せる'],
    care: ['利用者は少ない'], url: 'https://roda.jeremyevans.net/' },

  // PHP
  { id: 'laravel', name: 'Laravel', lang: 'php', kind: '全部入り', learn: 4, perf: 2, eco: 5,
    summary: '認証（Sanctum）・キュー・メール・決済（Cashier）まで公式で揃うPHPの王道。',
    good: ['公式パッケージが充実', '日本語情報と案件が非常に多い', '安いサーバーでも動く'],
    care: ['素の速度は控えめ（Octaneで改善できる）'], url: 'https://laravel.com/' },
  { id: 'symfony', name: 'Symfony', lang: 'php', kind: '堅牢・部品式', learn: 2, perf: 3, eco: 4,
    summary: '部品の品質が高く、Laravel自体も内部で使っている。API PlatformでAPIを素早く組める。',
    good: ['長期保守に強い', 'API Platformが強力'],
    care: ['設定が多く学習に時間がかかる'], url: 'https://symfony.com/' },
  { id: 'slim', name: 'Slim', lang: 'php', kind: '最小', learn: 4, perf: 3, eco: 2,
    summary: 'PHPのマイクロフレームワーク。小さなAPIをレンタルサーバーで動かしたい時に。',
    good: ['軽い', 'どこでも動く'],
    care: ['機能は自分で足す'], url: 'https://www.slimframework.com/' },

  // Go
  { id: 'nethttp', name: '標準 net/http', lang: 'go', kind: '標準ライブラリ', learn: 3, perf: 5, eco: 4,
    summary: 'Go 1.22以降はパス変数やメソッド指定に標準で対応。外部ライブラリなしで十分なAPIが書ける。',
    good: ['依存ゼロで長く保守できる', 'Goの書き方そのものが身につく'],
    care: ['ミドルウェア等は自分で書く'], url: 'https://pkg.go.dev/net/http' },
  { id: 'gin', name: 'Gin', lang: 'go', kind: '定番', learn: 4, perf: 5, eco: 5,
    summary: 'Goで最も使われるWebフレームワーク。情報量が多く、迷ったらこれ。',
    good: ['日本語記事が多い', 'ミドルウェアが揃っている'],
    care: ['独自のContextに慣れが要る'], url: 'https://gin-gonic.com/' },
  { id: 'echo', name: 'Echo', lang: 'go', kind: '定番', learn: 4, perf: 5, eco: 4,
    summary: 'Ginと並ぶ定番。エラー処理の書き方が素直で、ドキュメントが読みやすい。',
    good: ['エラーを返すだけの素直な設計', '国内企業での採用例が多い'],
    care: ['Ginとの差は好みの範囲'], url: 'https://echo.labstack.com/' },
  { id: 'fiber', name: 'Fiber', lang: 'go', kind: 'Express風・高速', learn: 4, perf: 5, eco: 3,
    summary: 'Expressにそっくりな書き方のGoフレームワーク。Node出身者が移りやすい。',
    good: ['Express経験がそのまま活きる', '非常に速い'],
    care: ['標準net/httpと互換がない（fasthttp製）'], url: 'https://gofiber.io/' },
  { id: 'chi', name: 'chi', lang: 'go', kind: '標準準拠・軽量', learn: 4, perf: 5, eco: 3,
    summary: '標準net/httpと完全互換の小さなルーター。標準寄りで書きたい人に。',
    good: ['標準のミドルウェアがそのまま使える', '依存が小さい'],
    care: ['機能は最小限'], url: 'https://go-chi.io/' },

  // Rust
  { id: 'axum', name: 'Axum', lang: 'rs', kind: '定番・高速', learn: 2, perf: 5, eco: 4,
    summary: 'Tokioチームが作る、現在のRust製APIの第一候補。towerのミドルウェア資産が使える。',
    good: ['型でリクエストを安全に取り出せる', 'エコシステムの中心にいる'],
    care: ['Rust自体の習得が前提'], url: 'https://github.com/tokio-rs/axum' },
  { id: 'actix', name: 'Actix Web', lang: 'rs', kind: '高速', learn: 2, perf: 5, eco: 3,
    summary: 'ベンチマーク上位常連の老舗。成熟度が高く本番実績も多い。',
    good: ['非常に速い', '長く使われ安定している'],
    care: ['新規ではAxumを選ぶ人が増えている'], url: 'https://actix.rs/' },
  { id: 'rocket', name: 'Rocket', lang: 'rs', kind: '書きやすさ重視', learn: 3, perf: 4, eco: 2,
    summary: 'マクロで短く書けるRustのフレームワーク。Rust入門者でも読みやすい。',
    good: ['コードが短く読みやすい'],
    care: ['開発のペースはゆっくり'], url: 'https://rocket.rs/' },
  { id: 'loco', name: 'Loco', lang: 'rs', kind: '全部入り（Rust版Rails）', learn: 2, perf: 5, eco: 1,
    summary: 'Railsの考え方をRustに持ち込んだフレームワーク。生成コマンド・ORM・ジョブまで揃う。',
    good: ['Railsの手軽さとRustの速さ'],
    care: ['新しく事例が少ない'], url: 'https://loco.rs/' },
  { id: 'laravelrs', name: 'Laravel（Rust版）', lang: 'rs', kind: '全部入り・公式ベータ', learn: 3, perf: 5, eco: 2,
    summary: 'Laravelチームが2026年12月にベータ公開した公式のRust版。Axum・Tokioの上に、Laravelの決まりごとをRustの型チェックと組み合わせている。',
    good: ['Laravelの書き方・CLI（laravel new --rust）がそのまま使える', '認可の書き忘れやN+1をビルド時に防ぐ', 'ORM・キュー・WebSocket・Inertia（React）まで一式'],
    care: ['ベータ版（0.1.x）で、1.0までに仕様が変わる可能性', 'マイグレーションは前進のみで取り消し不可', 'ビルドがPHP版よりかなり長い'], url: 'https://laravel.com/rust/docs' },

  // Java / Kotlin
  { id: 'spring', name: 'Spring Boot', lang: 'java', kind: '全部入り・企業向け', learn: 2, perf: 4, eco: 5,
    summary: '企業システムのAPIの事実上の標準。セキュリティ・DB・監視まで何でもある。',
    good: ['大規模・長期運用の実績', '人材と情報が多い'],
    care: ['起動とメモリが重め', '覚える範囲が広い'], url: 'https://spring.io/projects/spring-boot' },
  { id: 'quarkus', name: 'Quarkus', lang: 'java', kind: 'クラウド向け・高速起動', learn: 2, perf: 5, eco: 3,
    summary: 'コンテナやサーバーレスで速く起動するよう作られたJavaフレームワーク。',
    good: ['起動が速くメモリが少ない', 'ネイティブ実行形式にできる'],
    care: ['Springほど情報は多くない'], url: 'https://quarkus.io/' },
  { id: 'micronaut', name: 'Micronaut', lang: 'java', kind: 'クラウド向け', learn: 2, perf: 4, eco: 2,
    summary: 'コンパイル時にDIを解決し、軽く速く動くJava/Kotlinフレームワーク。',
    good: ['省メモリ', 'Kotlinとも相性が良い'],
    care: ['利用者は限られる'], url: 'https://micronaut.io/' },
  { id: 'ktor', name: 'Ktor', lang: 'kt', kind: '軽量', learn: 3, perf: 4, eco: 3,
    summary: 'JetBrains製のKotlin用フレームワーク。コルーチンで非同期を素直に書ける。',
    good: ['Kotlinらしく短く書ける', 'Androidアプリと知識を共有できる'],
    care: ['機能はプラグインで組み立てる'], url: 'https://ktor.io/' },

  // C#
  { id: 'aspnet', name: 'ASP.NET Core（Minimal API）', lang: 'cs', kind: '高速・全部入り', learn: 3, perf: 5, eco: 4,
    summary: '速度は主要フレームワークで上位。Minimal APIなら数行から始められ、大規模にも伸ばせる。',
    good: ['速い', 'Entity Frameworkなど公式部品が揃う', 'Azureとの統合'],
    care: ['Linux/クラウドでも動くが情報はWindows寄り'], url: 'https://learn.microsoft.com/aspnet/core/' },

  // Elixir
  { id: 'phoenix', name: 'Phoenix', lang: 'ex', kind: '全部入り・リアルタイム', learn: 2, perf: 4, eco: 3,
    summary: 'WebSocketを大量に捌けるElixirのフレームワーク。チャット・通知・共同編集に強い。',
    good: ['1台で数十万接続も現実的', 'Channelsでリアルタイムが簡単'],
    care: ['Elixirの経験者を集めにくい'], url: 'https://www.phoenixframework.org/' },

  // Swift / Dart
  { id: 'vapor', name: 'Vapor', lang: 'sw', kind: 'Swiftサーバー', learn: 3, perf: 4, eco: 2,
    summary: 'Swiftで書くサーバーフレームワーク。iOSアプリとモデルの型を共有できる。',
    good: ['iOS開発者がそのまま書ける'],
    care: ['日本語の情報は少ない'], url: 'https://vapor.codes/' },
  { id: 'serverpod', name: 'Serverpod', lang: 'dt', kind: 'Flutter向け全部入り', learn: 3, perf: 4, eco: 1,
    summary: 'Flutterアプリ用のバックエンドをDartで作る仕組み。クライアントコードも自動生成。',
    good: ['Flutterとの連携が自動'],
    care: ['事例がまだ少ない'], url: 'https://serverpod.dev/' },
  { id: 'dartfrog', name: 'Dart Frog', lang: 'dt', kind: '最小', learn: 4, perf: 4, eco: 1,
    summary: 'ファイルを置くとそれがエンドポイントになる、Dartの軽量フレームワーク。',
    good: ['覚えることが少ない'],
    care: ['大きなアプリの事例は少ない'], url: 'https://dartfrog.vgv.dev/' },
]

// 何を大事にするか → おすすめ
export type Need = { id: string; label: string; picks: [string, string][]; note: string }

export const needs: Need[] = [
  { id: 'first', label: 'はじめてAPIを作る',
    picks: [['fastapi', '型を書くだけで入力チェックと試せる画面が付き、失敗に気づきやすい'], ['hono', 'フロントと同じTypeScriptで、無料枠のCloudflare Workersにすぐ公開できる'], ['laravel', '日本語の解説が多く、つまずいても答えが見つかる']],
    note: 'Python・JavaScriptのどちらかを少し触ったことがあれば、その言語の方を選ぶのが近道。' },
  { id: 'solo', label: '一人で速く全部作りたい',
    picks: [['rails', '生成コマンドでDB・API・テストの雛形が一気にできる'], ['laravel', '認証・決済・メール・キューが公式パッケージで揃う'], ['django', '管理画面まで自動で付く']],
    note: '「全部入り」は最初の1か月の速さが違う。ログインや管理画面を自作しなくて済む。' },
  { id: 'front', label: 'フロントと型を揃えたい',
    picks: [['hono', 'RPCモードでフロントに型がそのまま届く'], ['trpc', 'URLを書かず関数呼び出しの感覚で型付き通信'], ['elysia', 'Eden Treatyで型付きクライアントが手に入る']],
    note: '相手がReact/Vue/SvelteなどのTypeScriptなら、APIもTypeScriptにすると受け渡しのミスが減る。' },
  { id: 'edge', label: 'サーバーレス・エッジで安く動かす',
    picks: [['hono', 'Workers・Lambda・Vercel・Deno Deployに同じコードで載る'], ['nethttp', 'Lambdaでも起動が速く、メモリ課金が安い'], ['axum', 'Lambdaで最も起動が速く軽い部類']],
    note: '使った分だけ課金されるので、アクセスが少ない間はほぼ無料で運用できる。' },
  { id: 'speed', label: 'とにかく速く・大量に捌く',
    picks: [['axum', '最速クラスで省メモリ。サーバー代が下がる'], ['gin', 'Rustより書きやすく、十分すぎるほど速い'], ['aspnet', '全部入りなのに速度は上位']],
    note: '多くのAPIの遅さはDBが原因。言語を変える前にクエリとキャッシュを見直すと効くことが多い。' },
  { id: 'ai', label: 'AI・データ処理とつなぐ',
    picks: [['fastapi', '機械学習・LLM・データ分析のPythonライブラリをそのまま呼べる'], ['hono', 'LLM APIを呼ぶだけならTypeScriptでも十分で、ストリーミングも書きやすい'], ['django', 'データ管理画面が必要なら']],
    note: '自前でモデルを動かすならPython一択。外部のLLM APIを呼ぶだけならどの言語でもよい。' },
  { id: 'realtime', label: 'チャット・通知などリアルタイム',
    picks: [['phoenix', 'WebSocketを大量に同時接続できる'], ['nethttp', 'goroutineで接続ごとの処理が軽い'], ['nest', 'WebSocketゲートウェイが公式にある']],
    note: '接続数が数千を超えるまでは、どの言語でも大差はない。' },
  { id: 'team', label: '大人数・長期で保守する',
    picks: [['spring', '大企業で長年使われ、設計の型と人材が揃う'], ['nest', 'TypeScriptでも書き方をチームで揃えられる'], ['aspnet', '公式部品で統一できる']],
    note: '「誰が読んでも同じ構造」になる仕組みがあるかが、5年後の保守コストを決める。' },
  { id: 'mobile', label: 'スマホアプリの裏側',
    picks: [['fastapi', 'OpenAPIからSwift/Kotlin/Dartのクライアントを自動生成できる'], ['ktor', 'Androidと同じKotlinで書ける'], ['serverpod', 'Flutterならクライアントまで自動生成']],
    note: 'アプリの言語に寄せると一人で両方を書きやすい。OpenAPIを出せるかも大事。' },
  { id: 'cheap', label: '安いレンタルサーバーで動かす',
    picks: [['laravel', 'PHPが動く共用サーバーならどこでも'], ['slim', 'より軽く小さなAPIなら'], ['symfony', '長く保守するなら']],
    note: 'Node・Python・Goは常駐プロセスが必要なので、VPSかクラウドを使う。' },
]

// 補足：サイトの種類ごとの組み合わせ早見（API選びの参考程度）
export type Site = { cat: string; name: string; fw: string[]; memo: string }

export const sites: Site[] = [
  { cat: '紹介・発信', name: 'LP（ランディングページ）', fw: ['hono'], memo: 'APIは問い合わせフォームくらい。静的配信＋小さな関数で十分' },
  { cat: '紹介・発信', name: 'ポートフォリオ', fw: ['hono', 'next'], memo: '基本は静的。作品の更新をCMSから取るなら軽量APIを' },
  { cat: '紹介・発信', name: 'アーティスト・バンドサイト', fw: ['hono', 'laravel'], memo: 'ライブ情報やニュースの更新APIとメール配信' },
  { cat: '紹介・発信', name: 'コーポレートサイト', fw: ['laravel', 'next'], memo: 'お知らせ・採用情報をCMSで更新' },
  { cat: '紹介・発信', name: '飲食店・店舗サイト', fw: ['hono', 'laravel'], memo: 'メニュー更新と予約フォーム' },
  { cat: '紹介・発信', name: 'ブログ・Webメディア', fw: ['laravel', 'django', 'next'], memo: '記事管理・タグ・検索・会員記事' },
  { cat: '紹介・発信', name: 'ドキュメント・ヘルプセンター', fw: ['hono'], memo: '静的生成＋検索APIだけ' },
  { cat: '紹介・発信', name: 'ヘッドレスCMS（自作）', fw: ['laravel', 'django', 'nest'], memo: '記事の入稿画面と配信API' },
  { cat: '売る・予約', name: 'ECサイト', fw: ['rails', 'laravel', 'spring'], memo: '在庫・注文・決済・配送の整合性が肝' },
  { cat: '売る・予約', name: 'サブスク・D2C', fw: ['laravel', 'rails'], memo: '定期課金（Stripe等）とWebhook処理' },
  { cat: '売る・予約', name: 'デジタル商品の販売', fw: ['hono', 'laravel'], memo: '決済後のダウンロードURL発行' },
  { cat: '売る・予約', name: '予約サイト（美容院・クリニック）', fw: ['rails', 'laravel', 'django'], memo: '空き枠計算と二重予約の防止' },
  { cat: '売る・予約', name: 'チケット・イベント販売', fw: ['gin', 'rails', 'spring'], memo: '発売直後の集中アクセス対策' },
  { cat: '売る・予約', name: 'フリマ・マーケットプレイス', fw: ['rails', 'gin', 'nest'], memo: '出品・取引・評価・売上の分配' },
  { cat: '売る・予約', name: 'クラウドファンディング', fw: ['rails', 'laravel'], memo: '支援の与信と期限後の確定処理' },
  { cat: '売る・予約', name: 'モバイルオーダー・デリバリー', fw: ['gin', 'nest', 'phoenix'], memo: '注文状況のリアルタイム通知' },
  { cat: '売る・予約', name: '宿泊・旅行予約', fw: ['spring', 'rails'], memo: '外部在庫との連携と料金計算' },
  { cat: '売る・予約', name: '求人・不動産ポータル', fw: ['rails', 'laravel', 'django'], memo: '検索条件が多い。全文検索エンジンと組む' },
  { cat: '会員・コミュニティ', name: '会員制サイト・オンラインサロン', fw: ['rails', 'laravel'], memo: '会員ランクごとの閲覧制限と課金' },
  { cat: '会員・コミュニティ', name: 'ファンクラブ', fw: ['laravel', 'rails'], memo: '限定コンテンツと会費の継続課金' },
  { cat: '会員・コミュニティ', name: 'SNS', fw: ['gin', 'rails', 'axum'], memo: 'タイムライン生成とフォロー関係が重い' },
  { cat: '会員・コミュニティ', name: '掲示板・Q&A・フォーラム', fw: ['rails', 'django', 'laravel'], memo: '投稿・通報・モデレーション' },
  { cat: '会員・コミュニティ', name: '口コミ・レビューサイト', fw: ['rails', 'laravel'], memo: '評価の集計とスパム対策' },
  { cat: '会員・コミュニティ', name: 'マッチングサービス', fw: ['rails', 'gin', 'phoenix'], memo: '条件検索・いいね・メッセージ' },
  { cat: '会員・コミュニティ', name: 'チャット・メッセージ', fw: ['phoenix', 'nethttp', 'nest'], memo: 'WebSocketと既読管理' },
  { cat: '学ぶ', name: '講座プラットフォーム（LMS）', fw: ['rails', 'laravel', 'django'], memo: '講座・受講・進捗・修了証・課金' },
  { cat: '学ぶ', name: 'オンライン授業・ライブ講義', fw: ['phoenix', 'nest'], memo: '配信は外部サービス、出欠やチャットをAPIで' },
  { cat: '学ぶ', name: 'クイズ・資格試験対策', fw: ['fastapi', 'rails'], memo: '出題・採点・苦手分析' },
  { cat: '学ぶ', name: '社内研修', fw: ['django', 'spring', 'aspnet'], memo: '社内認証（SSO）との連携' },
  { cat: '業務・管理', name: '管理画面・ダッシュボード', fw: ['django', 'rails', 'laravel'], memo: 'CRUDの量が多いので全部入りが楽' },
  { cat: '業務・管理', name: '社内ツール・申請ワークフロー', fw: ['django', 'laravel', 'aspnet'], memo: '承認フローと権限管理' },
  { cat: '業務・管理', name: '顧客管理（CRM）', fw: ['rails', 'laravel', 'spring'], memo: '履歴の蓄積と検索' },
  { cat: '業務・管理', name: '在庫・受発注', fw: ['spring', 'aspnet', 'laravel'], memo: '数量のずれを出さないトランザクション設計' },
  { cat: '業務・管理', name: '勤怠・シフト管理', fw: ['rails', 'laravel'], memo: '日付・時間帯の計算が多い' },
  { cat: '業務・管理', name: '請求書・会計', fw: ['spring', 'rails', 'aspnet'], memo: '金額計算の正確さと監査ログ' },
  { cat: '業務・管理', name: '問い合わせ管理・ヘルプデスク', fw: ['rails', 'laravel'], memo: 'メール取り込みと担当割り振り' },
  { cat: 'SaaS・大規模', name: 'BtoB SaaS', fw: ['rails', 'nest', 'gin'], memo: 'テナント分離・権限・課金' },
  { cat: 'SaaS・大規模', name: '動画・音楽配信', fw: ['gin', 'axum', 'spring'], memo: '配信はCDN、APIは視聴権限と再生履歴' },
  { cat: 'SaaS・大規模', name: 'ライブ配信・投げ銭', fw: ['phoenix', 'gin'], memo: 'コメントの大量同時配信' },
  { cat: 'SaaS・大規模', name: '共同編集ツール', fw: ['phoenix', 'axum', 'hono'], memo: 'CRDTなどの同期とWebSocket' },
  { cat: 'SaaS・大規模', name: 'ゲームのサーバー', fw: ['axum', 'nethttp', 'aspnet'], memo: 'ランキング・課金・マッチング。Unityなら C#' },
  { cat: 'SaaS・大規模', name: 'IoT・センサーデータ収集', fw: ['nethttp', 'axum'], memo: '大量の小さな書き込みを捌く' },
  { cat: 'SaaS・大規模', name: '地図・位置情報サービス', fw: ['django', 'gin'], memo: 'PostGISとの組み合わせ（GeoDjangoが強い）' },
  { cat: 'SaaS・大規模', name: '決済・フィンテック', fw: ['spring', 'gin', 'axum'], memo: '冪等性・監査・堅牢さが最優先' },
  { cat: '開発者・AI', name: '公開API（開発者向け）', fw: ['fastapi', 'gin', 'hono'], memo: 'OpenAPIドキュメントとレート制限' },
  { cat: '開発者・AI', name: 'スマホアプリのバックエンド', fw: ['fastapi', 'rails', 'ktor'], memo: 'プッシュ通知と認証' },
  { cat: '開発者・AI', name: 'AIチャット・LLMアプリ', fw: ['fastapi', 'hono'], memo: '回答のストリーミング配信' },
  { cat: '開発者・AI', name: 'RAG・社内文書検索', fw: ['fastapi', 'django'], memo: '文書の分割・ベクトル検索' },
  { cat: '開発者・AI', name: 'データ分析ダッシュボード', fw: ['fastapi', 'django'], memo: 'pandas等で集計して返す' },
  { cat: '開発者・AI', name: 'スクレイピング・定期バッチ', fw: ['fastapi', 'nethttp'], memo: '取得・整形・保存の定期実行' },
  { cat: '開発者・AI', name: 'Webhook受け口・連携ハブ', fw: ['hono', 'sinatra', 'chi'], memo: '外部サービスの通知を受けて振り分け' },
  { cat: '開発者・AI', name: '短縮URL・リダイレクト', fw: ['hono', 'axum'], memo: 'エッジで速く返すだけ' },
]

// ランキング（中身は rankdata.ts）
export type RankEntry = { name: string; lang: string; value: number; label: string; note: string; desc?: string; fw: string | null }
export type RankSet = { all: RankEntry[]; byLang: Record<string, RankEntry[]> }
