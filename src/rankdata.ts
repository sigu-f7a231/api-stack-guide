// scratchpad の集計スクリプトから生成（2026年12月19日）
import type { RankSet } from './data'

export const candidates = {"stars": 163, "dl": 74}

export const bench: RankSet = {
 "all": [
  {
   "name": "may-minihttp",
   "lang": "rs",
   "value": 1327379,
   "label": "1,327,379 件/秒",
   "note": "全518構成中 1位・軽量",
   "fw": null,
   "desc": "Rust製のごく小さなHTTPサーバー。コルーチンライブラリ「may」の上で動き、速さのために機能を削ったもの。"
  },
  {
   "name": "ntex",
   "lang": "rs",
   "value": 1210349,
   "label": "1,210,349 件/秒",
   "note": "全518構成中 4位・軽量",
   "fw": null,
   "desc": "Actix Webの作者が始めた、Rustの高速なWebフレームワーク。"
  },
  {
   "name": "xitca-web",
   "lang": "rs",
   "value": 1146712,
   "label": "1,146,712 件/秒",
   "note": "全518構成中 6位・軽量",
   "fw": null,
   "desc": "依存を少なくして速さを重視した、Rustの軽量Webフレームワーク。"
  },
  {
   "name": "Axum",
   "lang": "rs",
   "value": 1114266,
   "label": "1,114,266 件/秒",
   "note": "全518構成中 8位・全部入り",
   "fw": "axum",
   "desc": "Tokioチームが作るRustのWebフレームワーク。現在のRust製APIの第一候補。"
  },
  {
   "name": "hyper",
   "lang": "rs",
   "value": 1066645,
   "label": "1,066,645 件/秒",
   "note": "全518構成中 11位・軽量",
   "fw": null,
   "desc": "Rustの低レベルなHTTPライブラリ。AxumやwarpなどがこれをHTTP処理の土台にしている。"
  },
  {
   "name": "Viz",
   "lang": "rs",
   "value": 1060106,
   "label": "1,060,106 件/秒",
   "note": "全518構成中 12位・全部入り",
   "fw": null,
   "desc": "hyperの上に作られた、Rustの小さなWebフレームワーク。"
  },
  {
   "name": "Vert.x",
   "lang": "java",
   "value": 1040600,
   "label": "1,040,600 件/秒",
   "note": "全518構成中 14位・素のサーバー",
   "fw": null,
   "desc": "少ないスレッドで大量の接続を捌く、イベント駆動のJavaツールキット。"
  },
  {
   "name": "Quarkus",
   "lang": "java",
   "value": 1028408,
   "label": "1,028,408 件/秒",
   "note": "全518構成中 15位・軽量",
   "fw": "quarkus",
   "desc": "コンテナやサーバーレスで速く起動するよう作られたJavaフレームワーク。"
  },
  {
   "name": "just-js",
   "lang": "ts",
   "value": 982024,
   "label": "982,024 件/秒",
   "note": "全518構成中 16位・素のサーバー",
   "fw": null,
   "desc": "V8で動く、ごく小さなJavaScriptの実行環境。実用より速さの実験という色が強い。"
  },
  {
   "name": "Salvo",
   "lang": "rs",
   "value": 969747,
   "label": "969,747 件/秒",
   "note": "全518構成中 17位・軽量",
   "fw": null,
   "desc": "書きやすさと機能の多さを両立した、Rustのフレームワーク。HTTP/3にも対応。"
  },
  {
   "name": "fasthttp",
   "lang": "go",
   "value": 959399,
   "label": "959,399 件/秒",
   "note": "全518構成中 18位・素のサーバー",
   "fw": null,
   "desc": "Go製の高速なHTTPライブラリ。標準のnet/httpより速いが互換性はない。Fiberの土台。"
  },
  {
   "name": "Atreugo",
   "lang": "go",
   "value": 933522,
   "label": "933,522 件/秒",
   "note": "全518構成中 21位・素のサーバー",
   "fw": null,
   "desc": "fasthttpの上に作られた、Goの軽量フレームワーク。"
  },
  {
   "name": "Jooby",
   "lang": "java",
   "value": 917719,
   "label": "917,719 件/秒",
   "note": "全518構成中 22位・全部入り",
   "fw": null,
   "desc": "JavaとKotlinで使える、必要な機能をモジュールで足していくフレームワーク。"
  },
  {
   "name": "OfficeFloor",
   "lang": "java",
   "value": 911342,
   "label": "911,342 件/秒",
   "note": "全518構成中 24位・素のサーバー",
   "fw": null,
   "desc": "独自の設計思想を持つJavaのフレームワーク。利用者は多くない。"
  },
  {
   "name": "Gearbox",
   "lang": "go",
   "value": 896791,
   "label": "896,791 件/秒",
   "note": "全518構成中 26位・素のサーバー",
   "fw": null,
   "desc": "fasthttpの上に作られた、Goの軽量フレームワーク。"
  },
  {
   "name": "Vert.x Web",
   "lang": "java",
   "value": 856756,
   "label": "856,756 件/秒",
   "note": "全518構成中 28位・軽量",
   "fw": null,
   "desc": "Vert.xにルーティングなどWeb向けの機能を足したもの。"
  },
  {
   "name": "Fiber",
   "lang": "go",
   "value": 848213,
   "label": "848,213 件/秒",
   "note": "全518構成中 29位・素のサーバー",
   "fw": "fiber",
   "desc": "Expressにそっくりな書き方のGoフレームワーク。fasthttpの上で動き非常に速い。"
  },
  {
   "name": "Inverno",
   "lang": "java",
   "value": 798618,
   "label": "798,618 件/秒",
   "note": "全518構成中 31位・軽量",
   "fw": null,
   "desc": "コンパイル時に部品の組み立てを済ませる、Javaのリアクティブなフレームワーク。"
  },
  {
   "name": "php-ngx",
   "lang": "php",
   "value": 785962,
   "label": "785,962 件/秒",
   "note": "全518構成中 32位・素のサーバー",
   "fw": null,
   "desc": "Webサーバーのnginxの中で、PHPを直接動かす仕組み。"
  },
  {
   "name": "Workerman",
   "lang": "php",
   "value": 742578,
   "label": "742,578 件/秒",
   "note": "全518構成中 35位・素のサーバー",
   "fw": null,
   "desc": "PHPを常駐型のサーバーとして動かすための非同期フレームワーク。webmanの土台。"
  }
 ],
 "byLang": {
  "cs": [
   {
    "name": "ASP.NET Core",
    "lang": "cs",
    "value": 741878,
    "label": "741,878 件/秒",
    "note": "全518構成中 36位・素のサーバー",
    "fw": "aspnet",
    "desc": "Microsoftの.NET製Webフレームワーク。速く、Minimal APIなら数行から書ける。"
   },
   {
    "name": "ASP.NET Core（Minimal API）",
    "lang": "cs",
    "value": 609967,
    "label": "609,967 件/秒",
    "note": "全518構成中 54位・軽量",
    "fw": "aspnet",
    "desc": "ASP.NET Coreを、クラスを作らず数行で書く書き方。"
   },
   {
    "name": "ZYSocket-v",
    "lang": "cs",
    "value": 513416,
    "label": "513,416 件/秒",
    "note": "全518構成中 66位・全部入り",
    "fw": null,
    "desc": "C#製の通信ライブラリ。利用者は多くない。"
   },
   {
    "name": "Ben",
    "lang": "cs",
    "value": 445901,
    "label": "445,901 件/秒",
    "note": "全518構成中 84位・軽量",
    "fw": null,
    "desc": "C#製の小さなWebフレームワーク。情報はほとんどない。"
   },
   {
    "name": "BeetleX",
    "lang": "cs",
    "value": 347055,
    "label": "347,055 件/秒",
    "note": "全518構成中 112位・素のサーバー",
    "fw": null,
    "desc": "C#製の高性能なネットワーク・HTTPライブラリ。"
   }
  ],
  "dt": [
   {
    "name": "Angel3",
    "lang": "dt",
    "value": 5928,
    "label": "5,928 件/秒",
    "note": "全518構成中 507位・全部入り",
    "fw": null,
    "desc": "Dartのフルスタックフレームワーク。開発が止まったAngelを引き継いだもの。"
   }
  ],
  "ex": [
   {
    "name": "Phoenix",
    "lang": "ex",
    "value": 175739,
    "label": "175,739 件/秒",
    "note": "全518構成中 217位・全部入り",
    "fw": "phoenix",
    "desc": "大量の同時接続に強いElixirのフルスタックフレームワーク。"
   },
   {
    "name": "Plug",
    "lang": "ex",
    "value": 78286,
    "label": "78,286 件/秒",
    "note": "全518構成中 333位・軽量",
    "fw": null,
    "desc": "ElixirのWebアプリの共通部品をつなぐ仕様とライブラリ。PhoenixもPlugでできている。"
   }
  ],
  "go": [
   {
    "name": "fasthttp",
    "lang": "go",
    "value": 959399,
    "label": "959,399 件/秒",
    "note": "全518構成中 18位・素のサーバー",
    "fw": null,
    "desc": "Go製の高速なHTTPライブラリ。標準のnet/httpより速いが互換性はない。Fiberの土台。"
   },
   {
    "name": "Atreugo",
    "lang": "go",
    "value": 933522,
    "label": "933,522 件/秒",
    "note": "全518構成中 21位・素のサーバー",
    "fw": null,
    "desc": "fasthttpの上に作られた、Goの軽量フレームワーク。"
   },
   {
    "name": "Gearbox",
    "lang": "go",
    "value": 896791,
    "label": "896,791 件/秒",
    "note": "全518構成中 26位・素のサーバー",
    "fw": null,
    "desc": "fasthttpの上に作られた、Goの軽量フレームワーク。"
   },
   {
    "name": "Fiber",
    "lang": "go",
    "value": 848213,
    "label": "848,213 件/秒",
    "note": "全518構成中 29位・素のサーバー",
    "fw": "fiber",
    "desc": "Expressにそっくりな書き方のGoフレームワーク。fasthttpの上で動き非常に速い。"
   },
   {
    "name": "標準 net/http",
    "lang": "go",
    "value": 715434,
    "label": "715,434 件/秒",
    "note": "全518構成中 40位・素のサーバー",
    "fw": "nethttp",
    "desc": "Goの標準ライブラリに入っているHTTPサーバー。外部ライブラリなしでAPIが書ける。"
   }
  ],
  "java": [
   {
    "name": "Vert.x",
    "lang": "java",
    "value": 1040600,
    "label": "1,040,600 件/秒",
    "note": "全518構成中 14位・素のサーバー",
    "fw": null,
    "desc": "少ないスレッドで大量の接続を捌く、イベント駆動のJavaツールキット。"
   },
   {
    "name": "Quarkus",
    "lang": "java",
    "value": 1028408,
    "label": "1,028,408 件/秒",
    "note": "全518構成中 15位・軽量",
    "fw": "quarkus",
    "desc": "コンテナやサーバーレスで速く起動するよう作られたJavaフレームワーク。"
   },
   {
    "name": "Jooby",
    "lang": "java",
    "value": 917719,
    "label": "917,719 件/秒",
    "note": "全518構成中 22位・全部入り",
    "fw": null,
    "desc": "JavaとKotlinで使える、必要な機能をモジュールで足していくフレームワーク。"
   },
   {
    "name": "OfficeFloor",
    "lang": "java",
    "value": 911342,
    "label": "911,342 件/秒",
    "note": "全518構成中 24位・素のサーバー",
    "fw": null,
    "desc": "独自の設計思想を持つJavaのフレームワーク。利用者は多くない。"
   },
   {
    "name": "Vert.x Web",
    "lang": "java",
    "value": 856756,
    "label": "856,756 件/秒",
    "note": "全518構成中 28位・軽量",
    "fw": null,
    "desc": "Vert.xにルーティングなどWeb向けの機能を足したもの。"
   }
  ],
  "kt": [
   {
    "name": "Hexagon",
    "lang": "kt",
    "value": 505747,
    "label": "505,747 件/秒",
    "note": "全518構成中 67位・軽量",
    "fw": null,
    "desc": "Kotlin製の軽量マイクロサービス向けツールキット。リポジトリはアーカイブ済み。"
   },
   {
    "name": "http4k",
    "lang": "kt",
    "value": 483035,
    "label": "483,035 件/秒",
    "note": "全518構成中 71位・軽量",
    "fw": null,
    "desc": "「関数としてのサーバー」という考え方で作られた、Kotlinの小さなツールキット。テストしやすい。"
   },
   {
    "name": "Ktor",
    "lang": "kt",
    "value": 247407,
    "label": "247,407 件/秒",
    "note": "全518構成中 177位・軽量",
    "fw": "ktor",
    "desc": "JetBrains製のKotlin用フレームワーク。コルーチンで非同期処理を素直に書ける。"
   },
   {
    "name": "Pellet",
    "lang": "kt",
    "value": 154280,
    "label": "154,280 件/秒",
    "note": "全518構成中 244位・軽量",
    "fw": null,
    "desc": "Kotlinの軽量Webフレームワーク。利用者は多くない。"
   }
  ],
  "php": [
   {
    "name": "php-ngx",
    "lang": "php",
    "value": 785962,
    "label": "785,962 件/秒",
    "note": "全518構成中 32位・素のサーバー",
    "fw": null,
    "desc": "Webサーバーのnginxの中で、PHPを直接動かす仕組み。"
   },
   {
    "name": "Workerman",
    "lang": "php",
    "value": 742578,
    "label": "742,578 件/秒",
    "note": "全518構成中 35位・素のサーバー",
    "fw": null,
    "desc": "PHPを常駐型のサーバーとして動かすための非同期フレームワーク。webmanの土台。"
   },
   {
    "name": "Swoole",
    "lang": "php",
    "value": 735140,
    "label": "735,140 件/秒",
    "note": "全518構成中 38位・素のサーバー",
    "fw": null,
    "desc": "PHPに非同期処理と常駐サーバーの機能を加える拡張機能。"
   },
   {
    "name": "webman",
    "lang": "php",
    "value": 733134,
    "label": "733,134 件/秒",
    "note": "全518構成中 39位・軽量",
    "fw": null,
    "desc": "Workermanの上で動くPHPのフレームワーク。Laravelに近い書き方で速い。"
   },
   {
    "name": "Ubiquity",
    "lang": "php",
    "value": 677832,
    "label": "677,832 件/秒",
    "note": "全518構成中 44位・全部入り",
    "fw": null,
    "desc": "速さを売りにしたPHPのフルスタックフレームワーク。"
   }
  ],
  "py": [
   {
    "name": "FastWSGI",
    "lang": "py",
    "value": 174439,
    "label": "174,439 件/秒",
    "note": "全518構成中 219位・軽量",
    "fw": null,
    "desc": "C言語で書かれた、Python用の高速なWebサーバー。"
   },
   {
    "name": "Granian",
    "lang": "py",
    "value": 164333,
    "label": "164,333 件/秒",
    "note": "全518構成中 228位・素のサーバー",
    "fw": null,
    "desc": "Rustで書かれた、Python用のWebサーバー。Uvicornなどの代わりに使う。"
   },
   {
    "name": "BlackSheep",
    "lang": "py",
    "value": 162523,
    "label": "162,523 件/秒",
    "note": "全518構成中 229位・軽量",
    "fw": null,
    "desc": "FastAPIに近い書き方で速い、Pythonの非同期フレームワーク。"
   },
   {
    "name": "Panther",
    "lang": "py",
    "value": 155131,
    "label": "155,131 件/秒",
    "note": "全518構成中 240位・軽量",
    "fw": null,
    "desc": "Pythonの非同期Webフレームワーク。利用者は多くない。"
   },
   {
    "name": "apidaora",
    "lang": "py",
    "value": 141430,
    "label": "141,430 件/秒",
    "note": "全518構成中 257位・軽量",
    "fw": null,
    "desc": "型ヒントでAPIを書く、Pythonの小さなフレームワーク。"
   }
  ],
  "rb": [
   {
    "name": "Rack",
    "lang": "rb",
    "value": 239863,
    "label": "239,863 件/秒",
    "note": "全518構成中 183位・軽量",
    "fw": null,
    "desc": "RubyのWebサーバーとフレームワークをつなぐ共通の仕組み。RailsもSinatraもこの上で動く。"
   },
   {
    "name": "Rage",
    "lang": "rb",
    "value": 170256,
    "label": "170,256 件/秒",
    "note": "全518構成中 225位・軽量",
    "fw": null,
    "desc": "Railsに近い書き方で非同期に動く、RubyのAPI向けフレームワーク。"
   },
   {
    "name": "Roda",
    "lang": "rb",
    "value": 165712,
    "label": "165,712 件/秒",
    "note": "全518構成中 227位・軽量",
    "fw": "roda",
    "desc": "ルーティングを木構造で書く、Rubyの軽量で速いフレームワーク。"
   },
   {
    "name": "Sinatra",
    "lang": "rb",
    "value": 102637,
    "label": "102,637 件/秒",
    "note": "全518構成中 299位・軽量",
    "fw": "sinatra",
    "desc": "数行でWebアプリやAPIを立てられるRubyの軽量フレームワーク。"
   },
   {
    "name": "Ruby on Rails",
    "lang": "rb",
    "value": 47969,
    "label": "47,969 件/秒",
    "note": "全518構成中 386位・全部入り",
    "fw": "rails",
    "desc": "DB設計・認証・メール・ジョブまで決まった書き方で一気に作れる全部入りフレームワーク。"
   }
  ],
  "rs": [
   {
    "name": "may-minihttp",
    "lang": "rs",
    "value": 1327379,
    "label": "1,327,379 件/秒",
    "note": "全518構成中 1位・軽量",
    "fw": null,
    "desc": "Rust製のごく小さなHTTPサーバー。コルーチンライブラリ「may」の上で動き、速さのために機能を削ったもの。"
   },
   {
    "name": "ntex",
    "lang": "rs",
    "value": 1210349,
    "label": "1,210,349 件/秒",
    "note": "全518構成中 4位・軽量",
    "fw": null,
    "desc": "Actix Webの作者が始めた、Rustの高速なWebフレームワーク。"
   },
   {
    "name": "xitca-web",
    "lang": "rs",
    "value": 1146712,
    "label": "1,146,712 件/秒",
    "note": "全518構成中 6位・軽量",
    "fw": null,
    "desc": "依存を少なくして速さを重視した、Rustの軽量Webフレームワーク。"
   },
   {
    "name": "Axum",
    "lang": "rs",
    "value": 1114266,
    "label": "1,114,266 件/秒",
    "note": "全518構成中 8位・全部入り",
    "fw": "axum",
    "desc": "Tokioチームが作るRustのWebフレームワーク。現在のRust製APIの第一候補。"
   },
   {
    "name": "hyper",
    "lang": "rs",
    "value": 1066645,
    "label": "1,066,645 件/秒",
    "note": "全518構成中 11位・軽量",
    "fw": null,
    "desc": "Rustの低レベルなHTTPライブラリ。AxumやwarpなどがこれをHTTP処理の土台にしている。"
   }
  ],
  "sw": [
   {
    "name": "Hummingbird",
    "lang": "sw",
    "value": 57038,
    "label": "57,038 件/秒",
    "note": "全518構成中 374位・軽量",
    "fw": null,
    "desc": "SwiftNIOの上に作られた、Swiftの軽量フレームワーク。"
   },
   {
    "name": "Vapor",
    "lang": "sw",
    "value": 14801,
    "label": "14,801 件/秒",
    "note": "全518構成中 486位・全部入り",
    "fw": "vapor",
    "desc": "Swiftで書くサーバーフレームワークの最有力。iOSアプリと型を共有できる。"
   }
  ],
  "ts": [
   {
    "name": "just-js",
    "lang": "ts",
    "value": 982024,
    "label": "982,024 件/秒",
    "note": "全518構成中 16位・素のサーバー",
    "fw": null,
    "desc": "V8で動く、ごく小さなJavaScriptの実行環境。実用より速さの実験という色が強い。"
   },
   {
    "name": "uWebSockets.js",
    "lang": "ts",
    "value": 483035,
    "label": "483,035 件/秒",
    "note": "全518構成中 70位・素のサーバー",
    "fw": null,
    "desc": "C++製の高速なサーバーを、Node.jsから使えるようにしたもの。"
   },
   {
    "name": "HyperExpress",
    "lang": "ts",
    "value": 382213,
    "label": "382,213 件/秒",
    "note": "全518構成中 106位・軽量",
    "fw": null,
    "desc": "uWebSockets.jsの上で、Express風に書けるNode.jsのフレームワーク。"
   },
   {
    "name": "Ultimate Express",
    "lang": "ts",
    "value": 352482,
    "label": "352,482 件/秒",
    "note": "全518構成中 110位・軽量",
    "fw": null,
    "desc": "Expressと同じ書き方のまま、uWebSockets.jsの上で速く動かす実装。"
   },
   {
    "name": "Mesh",
    "lang": "ts",
    "value": 326198,
    "label": "326,198 件/秒",
    "note": "全518構成中 121位・素のサーバー",
    "fw": null,
    "desc": "Node.js製の軽量フレームワーク。情報は少ない。"
   }
  ]
 }
}

export const trend: RankSet = {
 "byLang": {
  "ts": [
   {
    "name": "Hono",
    "lang": "ts",
    "value": 32.37,
    "label": "1年で32.37倍",
    "note": "npmの月間DL 1,427万→4.6億。MCP SDKが依存に入れたことが伸びの大半",
    "desc": "Web標準APIだけで書く小さく速いフレームワーク。Cloudflare Workers・Bun・Deno・Nodeのどこでも動く。",
    "fw": "hono"
   },
   {
    "name": "h3",
    "lang": "ts",
    "value": 14.32,
    "label": "1年で14.32倍",
    "note": "npmの月間DL 1,192万→1.7億。Nuxt（Nitro）の土台として一緒に入る分が多い",
    "desc": "Nuxtのサーバー部分（Nitro）を支える軽量HTTPフレームワーク。単体でも使える。",
    "fw": null
   },
   {
    "name": "Elysia",
    "lang": "ts",
    "value": 13.31,
    "label": "1年で13.31倍",
    "note": "npmの月間DL 68万→905万",
    "desc": "Bun向けの高速フレームワーク。型推論が強く、フロントに型付きクライアントを渡せる。",
    "fw": "elysia"
   },
   {
    "name": "Fastify",
    "lang": "ts",
    "value": 7.32,
    "label": "1年で7.32倍",
    "note": "npmの月間DL 1,333万→9,762万",
    "desc": "Expressに近い書き方で速く、スキーマで入力チェックとAPI仕様書を自動化できる。",
    "fw": "fastify"
   },
   {
    "name": "AdonisJS",
    "lang": "ts",
    "value": 6.59,
    "label": "1年で6.59倍",
    "note": "npmの月間DL 20万→129万",
    "desc": "ORM・認証・バリデーションまで公式で揃う、Node版のLaravel/Rails。",
    "fw": "adonis"
   }
  ],
  "py": [
   {
    "name": "Django Ninja",
    "lang": "py",
    "value": 5.45,
    "label": "1年で5.45倍",
    "note": "PyPIの月間DL 97万→530万",
    "desc": "DjangoのままFastAPIのように型ヒントでAPIを書けるようにする拡張。",
    "fw": "django"
   },
   {
    "name": "Starlette",
    "lang": "py",
    "value": 3.12,
    "label": "1年で3.12倍",
    "note": "PyPIの月間DL 2.3億→7.2億。FastAPIの土台なので、FastAPIの伸びにつられて増える",
    "desc": "FastAPIの土台になっている軽量ASGIフレームワーク。WebSocketやバックグラウンド処理も担う。",
    "fw": null
   },
   {
    "name": "FastAPI",
    "lang": "py",
    "value": 2.6,
    "label": "1年で2.60倍",
    "note": "PyPIの月間DL 2.1億→5.6億",
    "desc": "型ヒントを書くだけで入力チェックとAPIドキュメントが付く、PythonのAPI定番。",
    "fw": "fastapi"
   },
   {
    "name": "aiohttp",
    "lang": "py",
    "value": 2.08,
    "label": "1年で2.08倍",
    "note": "PyPIの月間DL 2.7億→5.6億。HTTPクライアントとしての利用が大半",
    "desc": "非同期のHTTPクライアント兼サーバー。Webサーバー機能より通信ライブラリとしての利用が多い。",
    "fw": null
   },
   {
    "name": "Falcon",
    "lang": "py",
    "value": 2.06,
    "label": "1年で2.06倍",
    "note": "PyPIの月間DL 78万→160万",
    "desc": "余計な機能を持たない、REST APIとマイクロサービス向けの高速フレームワーク。",
    "fw": null
   }
  ],
  "rb": [
   {
    "name": "Grape",
    "lang": "rb",
    "value": 1.76,
    "label": "1年で1.76倍",
    "note": "RubyGemsの月間DL 56万→99万",
    "desc": "RubyでREST APIを書くための小さなDSL。Railsの中に組み込んでも使える。",
    "fw": null
   },
   {
    "name": "Rack",
    "lang": "rb",
    "value": 1.72,
    "label": "1年で1.72倍",
    "note": "RubyGemsの月間DL 1,356万→2,337万",
    "desc": "RubyのWebサーバーとフレームワークをつなぐ共通の仕組み。RailsもSinatraもこの上で動く。",
    "fw": null
   },
   {
    "name": "Ruby on Rails",
    "lang": "rb",
    "value": 1.71,
    "label": "1年で1.71倍",
    "note": "RubyGemsの月間DL 846万→1,443万",
    "desc": "DB設計・認証・メール・ジョブまで決まった書き方で一気に作れる全部入りフレームワーク。",
    "fw": "rails"
   },
   {
    "name": "Sinatra",
    "lang": "rb",
    "value": 1.38,
    "label": "1年で1.38倍",
    "note": "RubyGemsの月間DL 294万→404万",
    "desc": "数行でWebアプリやAPIを立てられるRubyの軽量フレームワーク。",
    "fw": "sinatra"
   },
   {
    "name": "grape-swagger",
    "lang": "rb",
    "value": 1.36,
    "label": "1年で1.36倍",
    "note": "RubyGemsの月間DL 38万→52万",
    "desc": "Grapeで書いたAPIからSwagger（OpenAPI）の仕様書を自動生成する拡張。",
    "fw": null
   }
  ],
  "php": [
   {
    "name": "CodeIgniter 4",
    "lang": "php",
    "value": 6.0,
    "label": "1年で6.00倍",
    "note": "Packagistの11月の1日平均DLを比較",
    "desc": "軽くて覚えることが少ないPHPフレームワーク。レンタルサーバーでも動かしやすい。",
    "fw": null
   },
   {
    "name": "Laravel",
    "lang": "php",
    "value": 3.82,
    "label": "1年で3.82倍",
    "note": "Packagistの11月の1日平均DLを比較",
    "desc": "認証・キュー・メール・決済まで公式で揃う、PHPの王道フルスタックフレームワーク。",
    "fw": "laravel"
   },
   {
    "name": "Symfony",
    "lang": "php",
    "value": 2.71,
    "label": "1年で2.71倍",
    "note": "Packagistの11月の1日平均DLを比較",
    "desc": "部品の品質が高い堅牢なPHPフレームワーク。Laravelも内部で部品を使っている。",
    "fw": "symfony"
   },
   {
    "name": "CakePHP",
    "lang": "php",
    "value": 2.56,
    "label": "1年で2.56倍",
    "note": "Packagistの11月の1日平均DLを比較",
    "desc": "規約に沿って書けばすぐ動く、歴史の長いPHPのフルスタックフレームワーク。",
    "fw": null
   },
   {
    "name": "Slim",
    "lang": "php",
    "value": 2.51,
    "label": "1年で2.51倍",
    "note": "Packagistの11月の1日平均DLを比較",
    "desc": "ルーティングとミドルウェアだけの、PHPのマイクロフレームワーク。",
    "fw": "slim"
   }
  ],
  "go": [
   {
    "name": "Gin",
    "lang": "go",
    "value": 89737,
    "label": "★ 89,737",
    "note": "github.com/gin-gonic/gin",
    "desc": "Goで最も使われているWebフレームワーク。速くてミドルウェアが揃っている。",
    "fw": "gin"
   },
   {
    "name": "Fiber",
    "lang": "go",
    "value": 41095,
    "label": "★ 41,095",
    "note": "github.com/gofiber/fiber",
    "desc": "Expressにそっくりな書き方のGoフレームワーク。fasthttpの上で動き非常に速い。",
    "fw": "fiber"
   },
   {
    "name": "go-zero",
    "lang": "go",
    "value": 33478,
    "label": "★ 33,478",
    "note": "github.com/zeromicro/go-zero",
    "desc": "マイクロサービス向けのGoフレームワーク。設計ファイルからコードを自動生成できる。",
    "fw": null
   },
   {
    "name": "Echo",
    "lang": "go",
    "value": 32925,
    "label": "★ 32,925",
    "note": "github.com/labstack/echo",
    "desc": "Ginと並ぶGoの定番。エラーを返すだけの素直な設計で読みやすい。",
    "fw": "echo"
   },
   {
    "name": "Beego",
    "lang": "go",
    "value": 32482,
    "label": "★ 32,482",
    "note": "github.com/beego/beego",
    "desc": "ORMや管理機能まで含む、Goでは珍しい全部入りフレームワーク。",
    "fw": null
   }
  ],
  "rs": [
   {
    "name": "Axum",
    "lang": "rs",
    "value": 28271,
    "label": "★ 28,271",
    "note": "github.com/tokio-rs/axum",
    "desc": "Tokioチームが作るRustのWebフレームワーク。現在のRust製APIの第一候補。",
    "fw": "axum"
   },
   {
    "name": "Rocket",
    "lang": "rs",
    "value": 25848,
    "label": "★ 25,848",
    "note": "github.com/rwf2/Rocket",
    "desc": "マクロで短く書けるRustのWebフレームワーク。読みやすさを重視している。",
    "fw": "rocket"
   },
   {
    "name": "Actix Web",
    "lang": "rs",
    "value": 25040,
    "label": "★ 25,040",
    "note": "github.com/actix/actix-web",
    "desc": "ベンチマーク上位の常連として知られる、Rustの老舗高速フレームワーク。",
    "fw": "actix"
   },
   {
    "name": "hyper",
    "lang": "rs",
    "value": 16563,
    "label": "★ 16,563",
    "note": "github.com/hyperium/hyper",
    "desc": "Rustの低レベルなHTTPライブラリ。AxumやwarpなどがこれをHTTP処理の土台にしている。",
    "fw": null
   },
   {
    "name": "warp",
    "lang": "rs",
    "value": 10400,
    "label": "★ 10,400",
    "note": "github.com/seanmonstar/warp",
    "desc": "「フィルター」を組み合わせてルートを作る、Rustの軽量フレームワーク。",
    "fw": null
   }
  ],
  "java": [
   {
    "name": "Spring Boot",
    "lang": "java",
    "value": 81998,
    "label": "★ 81,998",
    "note": "github.com/spring-projects/spring-boot",
    "desc": "企業システムのJava製APIの事実上の標準。設定を減らしてSpringをすぐ使えるようにしたもの。",
    "fw": "spring"
   },
   {
    "name": "JHipster",
    "lang": "java",
    "value": 22472,
    "label": "★ 22,472",
    "note": "github.com/jhipster/generator-jhipster",
    "desc": "Spring BootとReact/Angular/Vueのアプリ一式を、質問に答えるだけで生成するツール。",
    "fw": null
   },
   {
    "name": "Quarkus",
    "lang": "java",
    "value": 16040,
    "label": "★ 16,040",
    "note": "github.com/quarkusio/quarkus",
    "desc": "コンテナやサーバーレスで速く起動するよう作られたJavaフレームワーク。",
    "fw": "quarkus"
   },
   {
    "name": "Vert.x",
    "lang": "java",
    "value": 14690,
    "label": "★ 14,690",
    "note": "github.com/eclipse-vertx/vert.x",
    "desc": "少ないスレッドで大量の接続を捌く、イベント駆動のJavaツールキット。",
    "fw": null
   },
   {
    "name": "Play Framework",
    "lang": "java",
    "value": 12628,
    "label": "★ 12,628",
    "note": "github.com/playframework/playframework",
    "desc": "JavaとScalaで使える、Railsの影響を受けたフルスタックフレームワーク。",
    "fw": null
   }
  ],
  "kt": [
   {
    "name": "Ktor",
    "lang": "kt",
    "value": 14601,
    "label": "★ 14,601",
    "note": "github.com/ktorio/ktor",
    "desc": "JetBrains製のKotlin用フレームワーク。コルーチンで非同期処理を素直に書ける。",
    "fw": "ktor"
   },
   {
    "name": "http4k",
    "lang": "kt",
    "value": 2798,
    "label": "★ 2,798",
    "note": "github.com/http4k/http4k",
    "desc": "「関数としてのサーバー」という考え方で作られた、Kotlinの小さなツールキット。テストしやすい。",
    "fw": null
   },
   {
    "name": "Hexagon",
    "lang": "kt",
    "value": 614,
    "label": "★ 614",
    "note": "github.com/hexagontk/hexagon（アーカイブ済み）",
    "desc": "Kotlin製の軽量マイクロサービス向けツールキット。リポジトリはアーカイブ済み。",
    "fw": null
   },
   {
    "name": "Vert.x for Kotlin",
    "lang": "kt",
    "value": 303,
    "label": "★ 303",
    "note": "github.com/vert-x3/vertx-lang-kotlin",
    "desc": "Vert.xをKotlinのコルーチンで書けるようにする公式の拡張。",
    "fw": null
   }
  ],
  "cs": [
   {
    "name": "ASP.NET Core",
    "lang": "cs",
    "value": 38582,
    "label": "★ 38,582",
    "note": "github.com/dotnet/aspnetcore",
    "desc": "Microsoftの.NET製Webフレームワーク。速く、Minimal APIなら数行から書ける。",
    "fw": "aspnet"
   },
   {
    "name": "ABP",
    "lang": "cs",
    "value": 14480,
    "label": "★ 14,480",
    "note": "github.com/abpframework/abp",
    "desc": "ASP.NET Coreの上で、マルチテナントや権限管理まで揃えた業務アプリ向けの全部入り基盤。",
    "fw": null
   },
   {
    "name": "Ocelot",
    "lang": "cs",
    "value": 8725,
    "label": "★ 8,725",
    "note": "github.com/ThreeMammals/Ocelot",
    "desc": ".NET製のAPIゲートウェイ。複数のAPIを一つの入口にまとめ、認証や流量制限をかける。",
    "fw": null
   },
   {
    "name": "Nancy",
    "lang": "cs",
    "value": 7078,
    "label": "★ 7,078",
    "note": "github.com/NancyFx/Nancy（アーカイブ済み）",
    "desc": "C#の軽量フレームワーク。リポジトリはアーカイブ済みで、新規には勧めにくい。",
    "fw": null
   },
   {
    "name": "FastEndpoints",
    "lang": "cs",
    "value": 6031,
    "label": "★ 6,031",
    "note": "github.com/FastEndpoints/FastEndpoints",
    "desc": "ASP.NET Coreの上で、1つのエンドポイントを1つのクラスとして書く仕組み。MVCより速い。",
    "fw": null
   }
  ],
  "ex": [
   {
    "name": "Phoenix",
    "lang": "ex",
    "value": 23239,
    "label": "★ 23,239",
    "note": "github.com/phoenixframework/phoenix",
    "desc": "大量の同時接続に強いElixirのフルスタックフレームワーク。",
    "fw": "phoenix"
   },
   {
    "name": "Cowboy",
    "lang": "ex",
    "value": 7526,
    "label": "★ 7,526",
    "note": "github.com/ninenines/cowboy",
    "desc": "Erlang製の小さく速いHTTPサーバー。Phoenixの土台として長く使われてきた。",
    "fw": null
   },
   {
    "name": "Phoenix LiveView",
    "lang": "ex",
    "value": 6842,
    "label": "★ 6,842",
    "note": "github.com/phoenixframework/phoenix_live_view",
    "desc": "サーバー側の処理だけで、画面がリアルタイムに変わるUIを作れるPhoenixの機能。",
    "fw": null
   },
   {
    "name": "Absinthe",
    "lang": "ex",
    "value": 4403,
    "label": "★ 4,403",
    "note": "github.com/absinthe-graphql/absinthe",
    "desc": "ElixirでGraphQLのAPIを作るための定番ライブラリ。",
    "fw": null
   },
   {
    "name": "Plug",
    "lang": "ex",
    "value": 3019,
    "label": "★ 3,019",
    "note": "github.com/elixir-plug/plug",
    "desc": "ElixirのWebアプリの共通部品をつなぐ仕様とライブラリ。PhoenixもPlugでできている。",
    "fw": null
   }
  ],
  "sw": [
   {
    "name": "Vapor",
    "lang": "sw",
    "value": 26230,
    "label": "★ 26,230",
    "note": "github.com/vapor/vapor",
    "desc": "Swiftで書くサーバーフレームワークの最有力。iOSアプリと型を共有できる。",
    "fw": "vapor"
   },
   {
    "name": "Perfect",
    "lang": "sw",
    "value": 13718,
    "label": "★ 13,718",
    "note": "github.com/PerfectlySoft/Perfect",
    "desc": "初期のSwiftサーバーフレームワーク。近年は更新がほとんどない。",
    "fw": null
   },
   {
    "name": "SwiftNIO",
    "lang": "sw",
    "value": 8572,
    "label": "★ 8,572",
    "note": "github.com/apple/swift-nio",
    "desc": "Apple製の低レベルなネットワークライブラリ。VaporやHummingbirdの土台。",
    "fw": null
   },
   {
    "name": "Kitura",
    "lang": "sw",
    "value": 7575,
    "label": "★ 7,575",
    "note": "github.com/Kitura/Kitura",
    "desc": "IBMが始めたSwiftサーバーフレームワーク。現在は更新がほとんどない。",
    "fw": null
   },
   {
    "name": "Swifter",
    "lang": "sw",
    "value": 4017,
    "label": "★ 4,017",
    "note": "github.com/httpswift/swifter",
    "desc": "アプリに組み込める、Swift製の小さなHTTPサーバー。",
    "fw": null
   }
  ],
  "dt": [
   {
    "name": "Serverpod",
    "lang": "dt",
    "value": 3335,
    "label": "★ 3,335",
    "note": "github.com/serverpod/serverpod",
    "desc": "Flutterアプリのバックエンドを Dart で作る全部入り基盤。クライアントコードも自動生成。",
    "fw": "serverpod"
   },
   {
    "name": "Aqueduct",
    "lang": "dt",
    "value": 2378,
    "label": "★ 2,378",
    "note": "github.com/stablekernel/aqueduct（アーカイブ済み）",
    "desc": "かつてのDartの代表的なサーバーフレームワーク。リポジトリはアーカイブ済み。",
    "fw": null
   },
   {
    "name": "Dart Frog",
    "lang": "dt",
    "value": 2273,
    "label": "★ 2,273",
    "note": "github.com/dart-frog-dev/dart_frog",
    "desc": "ファイルを置くとエンドポイントになる、Dartの軽量フレームワーク。",
    "fw": "dartfrog"
   },
   {
    "name": "shelf",
    "lang": "dt",
    "value": 1015,
    "label": "★ 1,015",
    "note": "github.com/dart-lang/shelf",
    "desc": "Dart公式のWebサーバー用ミドルウェアの仕組み。多くのDartサーバーの土台。",
    "fw": null
   },
   {
    "name": "Alfred",
    "lang": "dt",
    "value": 532,
    "label": "★ 532",
    "note": "github.com/rknell/alfred",
    "desc": "Expressに似た書き方のDart製の小さなサーバーフレームワーク。",
    "fw": null
   }
  ]
 },
 "all": [
  {
   "name": "FastAPI",
   "lang": "py",
   "value": 105529,
   "label": "★ 105,529",
   "note": "github.com/fastapi/fastapi",
   "desc": "型ヒントを書くだけで入力チェックとAPIドキュメントが付く、PythonのAPI定番。",
   "fw": "fastapi"
  },
  {
   "name": "Django",
   "lang": "py",
   "value": 90219,
   "label": "★ 90,219",
   "note": "github.com/django/django",
   "desc": "ORM・認証・管理画面まで揃う、Pythonの老舗フルスタックフレームワーク。",
   "fw": "django"
  },
  {
   "name": "Gin",
   "lang": "go",
   "value": 89737,
   "label": "★ 89,737",
   "note": "github.com/gin-gonic/gin",
   "desc": "Goで最も使われているWebフレームワーク。速くてミドルウェアが揃っている。",
   "fw": "gin"
  },
  {
   "name": "Spring Boot",
   "lang": "java",
   "value": 81998,
   "label": "★ 81,998",
   "note": "github.com/spring-projects/spring-boot",
   "desc": "企業システムのJava製APIの事実上の標準。設定を減らしてSpringをすぐ使えるようにしたもの。",
   "fw": "spring"
  },
  {
   "name": "NestJS",
   "lang": "ts",
   "value": 77281,
   "label": "★ 77,281",
   "note": "github.com/nestjs/nest",
   "desc": "Angular風の構成で大人数開発に向いた、TypeScriptの全部入りフレームワーク。",
   "fw": "nest"
  },
  {
   "name": "Flask",
   "lang": "py",
   "value": 73647,
   "label": "★ 73,647",
   "note": "github.com/pallets/flask",
   "desc": "必要なものだけ足していく、Pythonの小さなフレームワーク。",
   "fw": "flask"
  },
  {
   "name": "Express",
   "lang": "ts",
   "value": 69777,
   "label": "★ 69,777",
   "note": "github.com/expressjs/express",
   "desc": "Node.jsで最も歴史のある定番フレームワーク。情報量が非常に多い。",
   "fw": "express"
  },
  {
   "name": "Ruby on Rails",
   "lang": "rb",
   "value": 59134,
   "label": "★ 59,134",
   "note": "github.com/rails/rails",
   "desc": "DB設計・認証・メール・ジョブまで決まった書き方で一気に作れる全部入りフレームワーク。",
   "fw": "rails"
  },
  {
   "name": "Fiber",
   "lang": "go",
   "value": 41095,
   "label": "★ 41,095",
   "note": "github.com/gofiber/fiber",
   "desc": "Expressにそっくりな書き方のGoフレームワーク。fasthttpの上で動き非常に速い。",
   "fw": "fiber"
  },
  {
   "name": "tRPC",
   "lang": "ts",
   "value": 40982,
   "label": "★ 40,982",
   "note": "github.com/trpc/trpc",
   "desc": "URLを設計せずに、サーバーの関数をフロントから型付きで呼べる仕組み。",
   "fw": "trpc"
  },
  {
   "name": "ASP.NET Core",
   "lang": "cs",
   "value": 38582,
   "label": "★ 38,582",
   "note": "github.com/dotnet/aspnetcore",
   "desc": "Microsoftの.NET製Webフレームワーク。速く、Minimal APIなら数行から書ける。",
   "fw": "aspnet"
  },
  {
   "name": "Fastify",
   "lang": "ts",
   "value": 37525,
   "label": "★ 37,525",
   "note": "github.com/fastify/fastify",
   "desc": "Expressに近い書き方で速く、スキーマで入力チェックとAPI仕様書を自動化できる。",
   "fw": "fastify"
  },
  {
   "name": "Koa",
   "lang": "ts",
   "value": 35670,
   "label": "★ 35,670",
   "note": "github.com/koajs/koa",
   "desc": "Expressの作者たちが作った、より小さく作り直した後継フレームワーク。",
   "fw": null
  },
  {
   "name": "Laravel",
   "lang": "php",
   "value": 35427,
   "label": "★ 35,427",
   "note": "github.com/laravel/framework",
   "desc": "認証・キュー・メール・決済まで公式で揃う、PHPの王道フルスタックフレームワーク。",
   "fw": "laravel"
  },
  {
   "name": "go-zero",
   "lang": "go",
   "value": 33478,
   "label": "★ 33,478",
   "note": "github.com/zeromicro/go-zero",
   "desc": "マイクロサービス向けのGoフレームワーク。設計ファイルからコードを自動生成できる。",
   "fw": null
  },
  {
   "name": "Hono",
   "lang": "ts",
   "value": 33450,
   "label": "★ 33,450",
   "note": "github.com/honojs/hono",
   "desc": "Web標準APIだけで書く小さく速いフレームワーク。Cloudflare Workers・Bun・Deno・Nodeのどこでも動く。",
   "fw": "hono"
  },
  {
   "name": "Echo",
   "lang": "go",
   "value": 32925,
   "label": "★ 32,925",
   "note": "github.com/labstack/echo",
   "desc": "Ginと並ぶGoの定番。エラーを返すだけの素直な設計で読みやすい。",
   "fw": "echo"
  },
  {
   "name": "Beego",
   "lang": "go",
   "value": 32482,
   "label": "★ 32,482",
   "note": "github.com/beego/beego",
   "desc": "ORMや管理機能まで含む、Goでは珍しい全部入りフレームワーク。",
   "fw": null
  },
  {
   "name": "Symfony",
   "lang": "php",
   "value": 31473,
   "label": "★ 31,473",
   "note": "github.com/symfony/symfony",
   "desc": "部品の品質が高い堅牢なPHPフレームワーク。Laravelも内部で部品を使っている。",
   "fw": "symfony"
  },
  {
   "name": "Django REST framework",
   "lang": "py",
   "value": 30270,
   "label": "★ 30,270",
   "note": "github.com/encode/django-rest-framework",
   "desc": "DjangoでREST APIを作るための定番拡張。権限や一覧のページ分けまで揃う。",
   "fw": "django"
  }
 ]
}
