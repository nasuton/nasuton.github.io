/**
 * 画面表示テキストの多言語辞書。
 * Welcome.astro ではビルド時に日本語(ja)で描画し、
 * クライアント側で data-i18n 属性を持つ要素のテキストを差し替える。
 */
export type Lang = 'ja' | 'en';

export const DEFAULT_LANG: Lang = 'ja';
export const LANG_STORAGE_KEY = 'aboutme-lang';

export const translations = {
	ja: {
		'meta.title': 'ナストン | About Me',

		// ヘッダー
		'header.name': 'ナストン',
		'header.tagline': '熱しやすく冷めやすいプログラマー',
		'header.profileAlt': 'ナストンのプロフィール画像',
		'header.langSwitch': '言語切り替え',
		'backToTop.label': 'ページの先頭に戻る',

		// タブ
		'tab.ariaLabel': '表示内容の切り替え',
		'tab.general': '一般',
		'tab.tech': '技術',

		// 目次
		'toc.title': '目次',
		'toc.generalAria': '一般タブの目次',
		'toc.techAria': '技術タブの目次',

		// セクション見出し
		'section.profile': 'プロフィール',
		'section.hobby': '趣味',
		'section.books': '私の読んだ本まとめ',
		'section.camera': '撮影機材',
		'section.works': '作品紹介',
		'section.links': '各リンク',
		'section.skills': '触ったことのあるもの',
		'section.portfolio': 'ポートフォリオ / 作品',
		'section.articles': '記事をさがす',

		// プロフィール
		'profile.line1': '気になったものはとりあえず触ってみる。現役プログラマー',
		'profile.line2': '最近は、フィルムカメラにお熱',

		// ポートフォリオ
		'portfolio.link': 'リンク',
		'portfolio.techs': '使用技術',
		'portfolio.latestPosts': '最新記事',
		'portfolio.showMore': '続きを見る（残り {count} 件）',
		'portfolio.showLess': '閉じる',
		'portfolio.blog.title': '技術ブログ(ナストンのまとめ)',
		'portfolio.blog.description': '気になった技術や日々の学びをまとめています',
		'portfolio.blog.openAria': '技術ブログ(ナストンのまとめ) を新しいタブで開く',
		'portfolio.password.title': 'パスワード生成ツール',
		'portfolio.password.description':
			'安全なパスワードを生成するためのシンプルなツール。フロントエンドをReact、バックエンドをGo言語ginフレームワークで構築しています',
		'portfolio.password.openAria': 'パスワード生成ツール を新しいタブで開く',
		'portfolio.lottery.title': '宝くじ予想',
		'portfolio.lottery.description':
			'各宝くじに対して、様々な予測パターンを用いて、次回数字を予測します。※本ページで公開している予想情報は、当せんを保証するものではありません',
		'portfolio.lottery.openAria': '宝くじ予想 を新しいタブで開く',
		'portfolio.tools.title': 'Go × WebAssembly Tools',
		'portfolio.tools.description':
			'Go で書いたロジックをブラウザ上で直接実行しています。入力内容がサーバーに送信されることはありません',
		'portfolio.tools.openAria': 'Go × WebAssembly Tools を新しいタブで開く',
		'portfolio.analytics.title': 'ナストンのまとめ アナリティクス',
		'portfolio.analytics.description':
			'GA4で取得したアナリティクス情報をグラフとして表示したサイトとなります',
		'portfolio.analytics.openAria': 'ナストンのまとめ アナリティクス を新しいタブで開く',
		'portfolio.algorithm.title': 'アルゴリズム可視化ツール',
		'portfolio.algorithm.description':
			'8種類のソートを、同じ入力・同じ画面で1ステップずつ観察するWindows向けデスクトップアプリです。 比較・交換・書き戻しの途中経過を棒グラフで表示し、日本語でアルゴリズムの仕組みと処理状況を説明します',
		'portfolio.algorithm.openAria': 'アルゴリズム可視化ツール を新しいタブで開く',
		'portfolio.fileSearch.title': 'ファイル検索ツール',
		'portfolio.fileSearch.description':
			'Rust / eguiで作った日本語GUIツールです。フォルダ内のファイル検索から、サイズ集計、同名ファイルの抽出、SHA-256比較までをまとめています。並列処理とシングルスレッド処理を切り替え、同じ条件で結果と所要時間を確認できます',
		'portfolio.fileSearch.openAria': 'ファイル検索ツール を新しいタブで開く',
		'portfolio.solitaire.title': 'クロンダイク・ソリティア',
		'portfolio.solitaire.description':
			'Go + Ebitengine 製のクロンダイク・ソリティア（山札 1 枚めくり）。WebAssembly でブラウザ上で動作します',
		'portfolio.solitaire.openAria': 'クロンダイク・ソリティア を新しいタブで開く',

		// 記事エクスプローラ（{count} は件数に置換される）
		'articles.description':
			'ブログ全{count}記事を TF-IDF + コサイン類似度で解析し、内容の近い記事を結び付けています。インデックスは GitHub Actions のビルド時に毎回再構築されます。',
		'articles.searchLabel': '記事タイトルで絞り込む',
		'articles.searchPlaceholder': 'キーワードで絞り込む（例: Python）',
		'articles.categoryLabel': 'カテゴリで絞り込む',
		'articles.allCategories': 'すべてのカテゴリ',
		'articles.count': '{count} 件を表示中',
		'articles.read': 'この記事を読む →',
		'articles.related': '内容の近い記事',
		'articles.similarity': '類似度',
		'articles.noRelated': '内容の近い記事は見つかりませんでした。',
		'articles.noResults': '該当する記事がありませんでした。',

		// 趣味
		'hobby.reading': '読書',
		'hobby.aquarium': '水族館巡り',
		'hobby.game': 'ゲーム',
		'hobby.shrine': '社寺巡り',
		'hobby.filmCamera': 'フィルムカメラ',

		// 読んだ本まとめ
		'books.title': 'しおり（読書記録）',
		'books.description': 'これまでに読んだ本の感想や記録をまとめているサイトです',
		'books.note': '※過去に読んだ本も記載しているため、読了日が重複している場合があります',
		'books.openAria': 'しおり（読書記録） を新しいタブで開く',

		// 撮影機材
		'camera.smartphone': 'スマホ',
		'camera.digital': 'デジカメ',
		'camera.film': 'フィルムカメラ',

		// リンク
		'links.photoGallery': 'ナストンの記録',
		'works.openAria': 'ナストンの記録 を新しいタブで開く',
		'works.empty': '最新記事はブログでご覧いただけます。',
	},
	en: {
		'meta.title': 'Nasuton | About Me',

		// ヘッダー
		'header.name': 'Nasuton',
		'header.tagline': 'A programmer who gets hooked quickly and bored just as fast',
		'header.profileAlt': "Nasuton's profile picture",
		'header.langSwitch': 'Switch language',
		'backToTop.label': 'Back to top',

		// タブ
		'tab.ariaLabel': 'Switch content',
		'tab.general': 'General',
		'tab.tech': 'Tech',

		// 目次
		'toc.title': 'Contents',
		'toc.generalAria': 'Table of contents (General tab)',
		'toc.techAria': 'Table of contents (Tech tab)',

		// セクション見出し
		'section.profile': 'Profile',
		'section.hobby': 'Hobbies',
		'section.books': 'Books I Have Read',
		'section.camera': 'Camera Gear',
		'section.works': 'Featured Work',
		'section.links': 'Links',
		'section.skills': 'Technologies I Have Used',
		'section.portfolio': 'Portfolio / Works',
		'section.articles': 'Explore Blog Posts',

		// プロフィール
		'profile.line1': 'I try out anything that catches my interest. Working programmer.',
		'profile.line2': 'Currently into film cameras.',

		// ポートフォリオ
		'portfolio.link': 'Open',
		'portfolio.techs': 'Technologies',
		'portfolio.latestPosts': 'Latest Posts',
		'portfolio.showMore': 'Show more ({count} more)',
		'portfolio.showLess': 'Show less',
		'portfolio.blog.title': 'Tech Blog (Nasuton no Matome)',
		'portfolio.blog.description': 'Notes on technologies that caught my interest and what I learn day to day',
		'portfolio.blog.openAria': 'Open Tech Blog (Nasuton no Matome) in a new tab',
		'portfolio.password.title': 'Password Generator',
		'portfolio.password.description':
			'A simple tool for generating secure passwords. The frontend is built with React and the backend with Go (Gin framework).',
		'portfolio.password.openAria': 'Open Password Generator in a new tab',
		'portfolio.lottery.title': 'Lottery Predictions',
		'portfolio.lottery.description':
			'Predicts the numbers for the next draw of each lottery using various prediction patterns. Predictions published on this page do not guarantee a win.',
		'portfolio.lottery.openAria': 'Open Lottery Predictions in a new tab',
		'portfolio.tools.title': 'Go × WebAssembly Tools',
		'portfolio.tools.description':
			'Runs logic written in Go directly in your browser. Your input is never sent to a server.',
		'portfolio.tools.openAria': 'Open Go × WebAssembly Tools in a new tab',
		'portfolio.analytics.title': 'Nasuton no Matome Analytics',
		'portfolio.analytics.description':
			'A website that displays analytics data collected with GA4 as charts.',
		'portfolio.analytics.openAria': 'Open Nasuton no Matome Analytics in a new tab',
		'portfolio.algorithm.title': 'Algorithm Visualizer',
		'portfolio.algorithm.description':
			'A Windows desktop app for observing eight sorting algorithms step by step with the same input on the same screen. Bar charts visualize comparisons, swaps, and writes, with Japanese explanations of how each algorithm works and its current progress.',
		'portfolio.algorithm.openAria': 'Open Algorithm Visualizer in a new tab',
		'portfolio.fileSearch.title': 'File Search Tool',
		'portfolio.fileSearch.description':
			'A Japanese-language GUI tool built with Rust and egui. It combines file searches within folders, size summaries, identification of files with the same name, and SHA-256 comparisons. Switch between parallel and single-threaded processing to compare results and elapsed time under the same conditions.',
		'portfolio.fileSearch.openAria': 'Open File Search Tool in a new tab',
		'portfolio.solitaire.title': 'Klondike Solitaire',
		'portfolio.solitaire.description':
			'Klondike Solitaire (draw one) built with Go and Ebitengine. Runs in the browser via WebAssembly.',
		'portfolio.solitaire.openAria': 'Open Klondike Solitaire in a new tab',

		// 記事エクスプローラ（{count} は件数に置換される）
		'articles.description':
			'All {count} blog posts are analysed with TF-IDF + cosine similarity to link posts with similar content. The index is rebuilt by GitHub Actions on every build.',
		'articles.searchLabel': 'Filter by post title',
		'articles.searchPlaceholder': 'Filter by keyword (e.g. Python)',
		'articles.categoryLabel': 'Filter by category',
		'articles.allCategories': 'All categories',
		'articles.count': 'Showing {count} posts',
		'articles.read': 'Read this post →',
		'articles.related': 'Similar posts',
		'articles.similarity': 'Similarity',
		'articles.noRelated': 'No similar posts were found.',
		'articles.noResults': 'No posts matched your filters.',

		// 趣味
		'hobby.reading': 'Reading',
		'hobby.aquarium': 'Visiting aquariums',
		'hobby.game': 'Video games',
		'hobby.shrine': 'Visiting shrines and temples',
		'hobby.filmCamera': 'Film photography',

		// 読んだ本まとめ
		'books.title': 'Shiori (Reading Log)',
		'books.description': 'A site where I keep notes and thoughts on the books I have read',
		'books.note': '* Books read in the past are also listed, so some finish dates may overlap.',
		'books.openAria': 'Open Shiori (Reading Log) in a new tab',

		// 撮影機材
		'camera.smartphone': 'Smartphones',
		'camera.digital': 'Digital Cameras',
		'camera.film': 'Film Cameras',

		// リンク
		'links.photoGallery': "Nasuton's Photo Log",
		'works.openAria': "Open Nasuton's Photo Log in a new tab",
		'works.empty': 'Visit the blog to see the latest posts.',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type TranslationKey = keyof (typeof translations)['ja'];

/** 日付表示に使うロケール */
export const dateLocales: Record<Lang, string> = {
	ja: 'ja-JP',
	en: 'en-US',
};

export const isLang = (value: unknown): value is Lang => value === 'ja' || value === 'en';
