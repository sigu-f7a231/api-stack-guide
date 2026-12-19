import './style.css'
import { langs, frameworks, needs, sites, type Framework, type RankEntry } from './data'
import { bench, trend, candidates } from './rankdata'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const langOf = (id: string) => langs.find((l) => l.id === id)!
const fwOf = (id: string) => frameworks.find((f) => f.id === id)!

const state = { view: 'all', rlang: 'all', need: needs[0].id, lang: 'all', sort: 'eco' as 'eco' | 'learn' | 'perf', cat: 'すべて' }

const dot = (color: string) =>
  `<span class="inline-block h-2.5 w-2.5 shrink-0 rounded-full" style="background:${color}"></span>`

const bars = (f: Framework) =>
  ([['学びやすさ', f.learn], ['速さ', f.perf], ['情報量', f.eco]] as const)
    .map(
      ([label, v]) => `
      <div class="grid grid-cols-[5.5em_minmax(0,1fr)_1.2em] items-center gap-2 text-[13px] text-mute">
        <span>${label}</span><div class="bar"><i style="width:${v * 20}%"></i></div><span class="text-right tabular-nums">${v}</span>
      </div>`,
    )
    .join('')

// 目的から選ぶ
function renderNeeds() {
  $('needs').innerHTML = needs
    .map((n) => `<button class="chip" role="tab" data-need="${n.id}" aria-selected="${n.id === state.need}">${n.label}</button>`)
    .join('')
  const n = needs.find((x) => x.id === state.need)!
  const [first, ...rest] = n.picks
  const f = fwOf(first[0])
  const l = langOf(f.lang)
  $('answer').innerHTML = `
    <p class="text-[14px] text-mute">${n.label}なら</p>
    <div class="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <h2 class="text-[clamp(28px,4vw,40px)] font-bold leading-[1.1]">${f.name}</h2>
      <span class="flex items-center gap-1.5 text-mute">${dot(l.dot)}${l.name}</span>
    </div>
    <p class="mt-3 text-[17px] leading-relaxed">${first[1]}。</p>
    <div class="mt-4 grid max-w-[420px] gap-1.5">${bars(f)}</div>
    <div class="mt-6 border-t border-line pt-4">
      <p class="text-[14px] text-mute">ほかの候補</p>
      <ul class="mt-2 grid gap-3">
        ${rest
          .map(([id, why]) => {
            const g = fwOf(id)
            const gl = langOf(g.lang)
            return `<li class="grid gap-0.5 sm:grid-cols-[12em_minmax(0,1fr)] sm:gap-4">
              <span class="flex items-center gap-1.5 font-bold">${dot(gl.dot)}${g.name}</span>
              <span class="text-mute">${why}</span></li>`
          })
          .join('')}
      </ul>
    </div>
    <p class="mt-5 rounded-lg bg-bg px-4 py-3 text-[15px] text-mute">${n.note}</p>`
}

// 言語とライブラリ
function renderLibs() {
  const counts = (id: string) => frameworks.filter((f) => f.lang === id).length
  $('langs').innerHTML = [
    `<button class="chip" role="tab" data-lang="all" aria-selected="${state.lang === 'all'}">すべて<span class="n">${frameworks.length}</span></button>`,
    ...langs.map(
      (l) => `<button class="chip inline-flex items-center gap-2" role="tab" data-lang="${l.id}" aria-selected="${state.lang === l.id}">${dot(l.dot)}${l.name}<span class="n">${counts(l.id)}</span></button>`,
    ),
  ].join('')

  if (state.lang === 'all') {
    $('langInfo').innerHTML = `<div class="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">${langs
      .map(
        (l) => `<button data-lang="${l.id}" class="group flex gap-3 rounded-lg p-2 text-left hover:bg-paper">
          <span class="mt-2">${dot(l.dot)}</span>
          <span><span class="font-bold group-hover:text-acc">${l.name}</span><span class="block text-[15px] leading-snug text-mute">${l.summary}</span></span>
        </button>`,
      )
      .join('')}</div>`
  } else {
    const l = langOf(state.lang)
    const list = (title: string, items: string[]) =>
      `<div><p class="text-[14px] text-mute">${title}</p><ul class="mt-1 grid gap-0.5">${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`
    $('langInfo').innerHTML = `
      <div class="grid gap-6 rounded-2xl border border-line bg-paper p-5 sm:p-7 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_minmax(0,2fr)]">
        <div><h3 class="flex items-center gap-2 text-[24px] font-bold">${dot(l.dot)}${l.name}</h3><p class="mt-2 leading-relaxed">${l.summary}</p></div>
        ${list('いいところ', l.pros)}
        ${list('気をつけたいところ', l.cons)}
      </div>`
  }

  const shown = frameworks
    .filter((f) => state.lang === 'all' || f.lang === state.lang)
    .sort((a, b) => b[state.sort] - a[state.sort] || b.eco - a.eco)

  $('cards').innerHTML = shown
    .map((f) => {
      const l = langOf(f.lang)
      return `<article class="flex flex-col rounded-2xl border border-line bg-paper p-5">
        <div class="flex items-start justify-between gap-3">
          <h3 class="text-[19px] font-bold leading-snug"><a class="hover:text-acc" href="${f.url}" target="_blank" rel="noopener">${f.name}</a></h3>
          <span class="mt-1 flex shrink-0 items-center gap-1.5 text-[13px] text-mute">${dot(l.dot)}${l.name}</span>
        </div>
        <p class="mt-1 text-[13px] text-acc">${f.kind}</p>
        <p class="mt-3 text-[15px] leading-relaxed">${f.summary}</p>
        <div class="mt-4 grid gap-1.5">${bars(f)}</div>
        <div class="mt-4 grid gap-3 border-t border-line pt-3 text-[14px] leading-snug">
          <ul class="grid gap-1">${f.good.map((g) => `<li class="flex gap-2"><span class="text-acc">＋</span>${g}</li>`).join('')}</ul>
          <ul class="grid gap-1 text-mute">${f.care.map((c) => `<li class="flex gap-2"><span>－</span>${c}</li>`).join('')}</ul>
        </div>
      </article>`
    })
    .join('')
}


// トレンド／ベンチマーク（全言語20件・言語ごと5件）
const growthLangs: Record<string, string> = { ts: 'npm', py: 'PyPI', rb: 'RubyGems', php: 'Packagist' }

function rankMeta(view: string, lang: string, n: number) {
  if (view === 'bench') {
    return {
      title: lang === 'all' ? '全言語のベンチマーク上位20' : `${langOf(lang).name}のベンチマーク上位5`,
      lead: 'TechEmpower Round 23（2025年2月24日）のFortunesテストで、1秒あたりに返せた件数。DBから読んでHTMLを組み立てて返す、実務に近い試験です。同じライブラリは一番速い構成だけを数えています。',
      short: n < 5 && lang !== 'all' ? `この言語でRound 23に参加しているのは${n}件だけです。` : '',
      src: [['TechEmpower Framework Benchmarks Round 23', 'https://www.techempower.com/benchmarks/#section=data-r23&test=fortune']],
    }
  }
  const reg = growthLangs[lang]
  if (reg) {
    return {
      title: `${langOf(lang).name}のトレンド上位5`,
      lead: `${reg}のダウンロード数が、1年でどれだけ伸びたか（2025年11月と2026年11月の比較）。伸び率の順で、利用者の多さの順ではありません。小さすぎて数字がぶれやすいもの（11月の月間DLが10万未満。Packagistは1日平均1,000未満）は除いています。`,
      short: '',
      src: [
        ['npm', 'https://api.npmjs.org/downloads/'], ['PyPI（ClickHouseの公開データ）', 'https://clickpy.clickhouse.com/'],
        ['RubyGems（BestGems）', 'https://bestgems.org/'], ['Packagist', 'https://packagist.org/'],
      ].filter(([n]) => n.startsWith(reg)),
    }
  }
  return {
    title: lang === 'all' ? '全言語のトレンド上位20' : `${langOf(lang).name}のトレンド上位5`,
    lead: lang === 'all'
      ? `全言語を同じ物差しで比べられる公開データはGitHubのスター数だけなので、${candidates.stars}件の候補をスター数（2026年12月19日時点）で並べています。伸びではなく人気の大きさです。スターは、GitHubで「気に入った・後で見たい」と思った人が付ける印です。`
      : 'この言語は1年前と比べられるダウンロード数の公開データがないため、GitHubのスター数（2026年12月19日時点）で並べています。伸びではなく人気の大きさです。スターは、GitHubで「気に入った・後で見たい」と思った人が付ける印です。',
    short: n < 5 ? `比べられる主なライブラリが${n}件しかありません。` : '',
    src: [['GitHub', 'https://github.com/']],
  }
}

function renderRank() {
  const all = state.view === 'all'
  $('allView').hidden = !all
  $('rankView').hidden = all
  for (const b of document.querySelectorAll<HTMLElement>('#views [data-view]')) b.setAttribute('aria-selected', String(b.dataset.view === state.view))
  if (all) return
  const set = state.view === 'bench' ? bench : trend
  const list: RankEntry[] = state.rlang === 'all' ? set.all : set.byLang[state.rlang] ?? []
  const m = rankMeta(state.view, state.rlang, list.length)
  const max = Math.max(...list.map((e) => e.value), 1)
  const btns = [
    `<button class="chip" role="tab" data-rlang="all" aria-selected="${state.rlang === 'all'}">全言語<span class="n">20件</span></button>`,
    ...langs.map((l) => `<button class="chip" role="tab" data-rlang="${l.id}" aria-selected="${state.rlang === l.id}">${dot(l.dot)}${l.name}<span class="n">${(set.byLang[l.id] ?? []).length}件</span></button>`),
  ].join('')
  $('rankView').innerHTML = `
    <div id="rlangs" class="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7" role="tablist" aria-label="ランキングの言語">${btns}</div>
    <div class="mt-7 max-w-[52em]">
      <h3 class="text-[22px] font-bold leading-snug">${m.title}</h3>
      <p class="mt-2 text-mute">${m.lead}</p>
      ${m.short ? `<p class="mt-1 text-[15px]">${m.short}</p>` : ''}
    </div>
    <ol class="mt-5 divide-y divide-line border-y border-line">
      ${list
        .map((e, i) => {
          const l = langOf(e.lang)
          const f = e.fw ? fwOf(e.fw) : null
          const name = f ? `<a class="hover:text-acc" href="${f.url}" target="_blank" rel="noopener">${e.name}</a>` : e.name
          return `<li class="grid grid-cols-[2.6em_minmax(0,1fr)] gap-x-3 gap-y-1 py-3 md:grid-cols-[2.6em_minmax(0,22em)_minmax(0,1fr)_minmax(0,15em)] md:items-center md:gap-x-6">
            <span class="row-span-2 text-[22px] font-bold leading-tight md:row-span-1 ${i < 3 ? 'text-acc' : 'text-mute'}">${i + 1}</span>
            <div><span class="text-[17px] font-bold">${name}</span>
              <span class="ml-2 inline-flex items-center gap-1.5 text-[13px] text-mute">${dot(l.dot)}${l.name}</span>
              ${e.desc ? `<p class="mt-1 text-[14px] leading-snug">${e.desc}</p>` : ''}</div>
            <div class="col-start-2 md:col-start-auto">
              <div class="text-[15px] font-bold tabular-nums">${e.label}</div>
              <div class="rbar mt-1"><i style="width:${Math.max(2, (e.value / max) * 100)}%"></i></div>
            </div>
            <p class="col-start-2 text-[14px] leading-snug text-mute md:col-start-auto">${e.note}</p>
          </li>`
        })
        .join('')}
    </ol>
    <p class="mt-4 text-[14px] text-mute">出典：${m.src.map(([n, u]) => `<a class="underline decoration-line underline-offset-4 hover:text-acc" href="${u}" target="_blank" rel="noopener">${n}</a>`).join('、')}（2026年12月19日に集計）</p>`
}

// サイト別の早見表
function renderSites() {
  const cats = ['すべて', ...new Set(sites.map((s) => s.cat))]
  $('cats').innerHTML = cats
    .map((c) => `<button class="chip" role="tab" data-cat="${c}" aria-selected="${c === state.cat}">${c}</button>`)
    .join('')
  $('siteList').innerHTML = sites
    .filter((s) => state.cat === 'すべて' || s.cat === state.cat)
    .map(
      (s) => `<li class="grid gap-1 py-3 md:grid-cols-[minmax(0,15em)_minmax(0,22em)_minmax(0,1fr)] md:items-baseline md:gap-6">
        <span class="font-bold">${s.name}</span>
        <span class="flex flex-wrap gap-x-3 gap-y-1">${s.fw
          .map((id, i) => {
            const f = fwOf(id)
            return `<span class="flex items-center gap-1.5 ${i === 0 ? 'font-bold text-acc' : 'text-[15px]'}">${dot(langOf(f.lang).dot)}${f.name.replace(/（.*）/, '')}</span>`
          })
          .join('')}</span>
        <span class="text-[15px] text-mute">${s.memo}</span>
      </li>`,
    )
    .join('')
}

{
  renderNeeds()
  renderLibs()
  renderSites()
  renderRank()

  $('views').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-view]')
    if (!b) return
    state.view = b.dataset.view!
    renderRank()
  })
  $('rankView').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-rlang]')
    if (!b) return
    state.rlang = b.dataset.rlang!
    renderRank()
  })

  $('needs').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-need]')
    if (!b) return
    state.need = b.dataset.need!
    renderNeeds()
  })
  document.getElementById('libs')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-lang]')
    if (!b) return
    state.lang = b.dataset.lang!
    renderLibs()
    if (b.closest('#langInfo')) $('langs').scrollIntoView({ block: 'start' })
  })
  $<HTMLSelectElement>('sort').addEventListener('change', (e) => {
    state.sort = (e.target as HTMLSelectElement).value as typeof state.sort
    renderLibs()
  })
  $('cats').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-cat]')
    if (!b) return
    state.cat = b.dataset.cat!
    renderSites()
  })

  // Markdown書き出し時は絞り込み前の全件を渡す
  addEventListener('claude:export', (e: Event) => {
    const d = (e as CustomEvent).detail
    d?.setRows?.('#cards', frameworks.map((f) => ({
      ライブラリ: f.name, 言語: langOf(f.lang).name, 種類: f.kind, 学びやすさ: f.learn, 速さ: f.perf, 情報量: f.eco, 概要: f.summary, URL: f.url,
    })))
    d?.setRows?.('#siteList', sites.map((s) => ({
      分類: s.cat, サイト: s.name, おすすめ: s.fw.map((id) => fwOf(id).name).join(' / '), メモ: s.memo,
    })))
  })
}
