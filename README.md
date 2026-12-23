# API、何で作る？

**サイトを見る：** https://sigu-f7a231.github.io/api-stack-guide/

APIを作るときの言語とライブラリを比べるサイトです。12の言語と38のライブラリを、学びやすさ・速さ・情報量で並べています。トレンド（ダウンロード数の伸び、またはGitHubスター数）とTechEmpowerベンチマークのランキングも見られます。

TypeScript + Vite + Tailwind CSS v4 で作っています。

## 手元で動かす

```bash
npm install
npm run dev
```

## 中身

- `src/data.ts` 言語・ライブラリ・目的別のおすすめ・サイト別の早見表
- `src/rankdata.ts` トレンドとベンチマークのランキング（2026年12月19日に集計）
- `src/main.ts` 画面の描画と切り替え

`main` ブランチにpushすると、GitHub Actionsでビルドして GitHub Pages に公開されます。
