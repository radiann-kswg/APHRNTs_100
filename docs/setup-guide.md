# 導入手順 — Claude・GPT・Meta Muse・Misskey Bot

「100(モモ)」を各ツールで使い始めるための手順をまとめたページです。どのツールでも、共通仕様の正典は [AGENTS.md](../AGENTS.md)、人格は [SOUL.md](../SOUL.md) です。このページは手順の案内に絞り、詳細は各ツールの入口ファイルへのリンクで示します。

> **はじめに**: 「100(モモ)」は医療従事者ではありません。緊急時の相談窓口は [README.md](../README.md) 冒頭の「最初に大切なお願い」 を確認してください。

## どれを使うか

| ツール | 向いている使い方 | `logs/`（生活記録）の読み書き | 入口ファイル |
| --- | --- | --- | --- |
| Claude Desktop（Cowork） | 日々の生活管理・CBTセルフケアの主運用 | フォルダを接続すれば直接読み書きできる | [CLAUDE.md](../CLAUDE.md) |
| claude.ai のプロジェクト | 出先からの会話 | 読めない（貼り付けで渡す） | [CLAUDE.md](../CLAUDE.md) |
| Claude Code | リポジトリの保守 | ローカルなら読み書きできる | [CLAUDE.md](../CLAUDE.md) |
| Codex（デスクトップ / CLI / IDE / クラウド） | 生活管理・CBTセルフケアの補助とリポジトリの保守 | 日次記録はローカルのリポジトリで読み書きできる | [GPT.md](../GPT.md) |
| ChatGPT（プロジェクト / カスタムGPT） | 補助的な会話 | 読めない（貼り付けで渡す） | [docs/gpt-project-instructions.md](./gpt-project-instructions.md) |
| Meta Muse | スマートフォンでの補助的な会話 | 読めない（貼り付けで渡す） | [.muse/README.md](../.muse/README.md) |
| Misskey Bot | Misskey 上での常駐 Bot | Bot 自身の SQLite に保存 | [README.md](../README.md#3-自分でbotをホストするセルフホスト) |

**`logs/` の日次記録は機微情報です。** どのツールでも、ナレッジやメモリーへアップロードしないでください。

---

## Claude

### Claude Desktop（Cowork）

1. Claude Desktop でプロジェクトを作り、リポジトリのフォルダ（例: `C:\Visual Studio Code UserFile\APHRNTs_100`）を接続する。
2. プロジェクトの指示に、[CLAUDE.md](../CLAUDE.md) の「セッション開始時のルーティン」と開発運用の要点を書く。
3. Health Sheet（`logs/` へ直接書き込むライブアーティファクト）や PDF 出力を使う場合は、Desktop Commander MCP を接続する。

### claude.ai のプロジェクト

1. claude.ai でプロジェクトを作る。
2. プロジェクトの知識に `AGENTS.md`・`SOUL.md`・`CLAUDE.md`・`.roleplay-datas/roleplay-prompt.md`・`.cbt-datas/` の全ファイル・`logs/README.md` を追加する（GitHub 連携で同期してもよい）。
3. カスタム指示に、[CLAUDE.md](../CLAUDE.md) の「セッション開始時のルーティン」と、`logs/` は読めないので近況を尋ねる・記録は貼り付け用の本文で渡す旨を書く。

### Claude Code

```bash
git clone https://github.com/radiann-kswg/APHRNTs_100.git
cd APHRNTs_100
git switch develop
claude
```

`CLAUDE.md`（と、そこから読み込まれる `SOUL.md`）は自動で読み込まれるので、追加の設定は不要です。

---

## GPT

### Codex（デスクトップ / CLI / IDE拡張 / クラウド）

1. Codexデスクトップでこのリポジトリのローカルフォルダを開き、新しいチャットを始める。CLI ならリポジトリのルートで `codex` を実行する。Codex は `AGENTS.md` を自動で読み込み、その指示で [GPT.md](../GPT.md) と `SOUL.md` を読む。
2. 生活管理では、同じフォルダにある `logs/` の日次記録を引き継ぎに使う。Codex クラウドでリポジトリを保守する場合は、環境の初期化コマンドに `npm ci` を設定する。
3. commit・push・PR 作成は、センパイの承認を得てから行う運用（[AGENTS.mdの開発運用](../AGENTS.md#開発運用gitブランチ運用)）。

ローカルで「チェックインしたい」と伝えると、[日次チェックインのガイド](../.cbt-datas/daily-checkin.md)に沿って会話を進められます。記録を残すときは、内容を確認してから `logs/YYYY-MM-DD.md` に保存します。

### ChatGPT（プロジェクト / カスタムGPT）

[docs/gpt-project-instructions.md](./gpt-project-instructions.md) の手順に従います。要点は次の3つです。

1. ナレッジに `SOUL.md`・`AGENTS.md`・`GPT.md`・`.cbt-datas/` の全ファイル・`logs/README.md` をアップロードする。
2. 指示欄に、同ファイルの `<!-- paste:start -->`〜`<!-- paste:end -->` の間をそのまま貼る。
3. メモリー機能に機微情報を残さない（センパイが頼んだときだけ）。

---

## Meta Muse

Muse はリポジトリを読めず、アプリ内の SOUL.md だけを人格として読みます。

1. GitHub で [.muse/SOUL.md](../.muse/SOUL.md) を開き、全文をコピーする（ルートの `SOUL.md` と Muse 用の追記をつなげた完成版）。
2. Muse アプリの「ソウル」編集画面で、元の内容を控えてから全文を置き換える。

画面の開き方と更新のしかたは [.muse/README.md](../.muse/README.md) にあります。

構造的なCBTセルフケアを使うときは、[CBTガイド一覧](../.cbt-datas/README.md#使い方全エージェント共通)から該当ガイドの本文をMuseの会話に貼ります。

---

## Misskey Bot

> 2026-11 に本番の Misskey サーバと Bot サーバは閉鎖し、Claude 連携ブリッジ（`logs/` ⇄ Bot の同期）も停止しています。以下は、自分の Misskey アカウントで Bot を動かし直すときの手順です。

### ローカルで試す

必要なもの: Node.js 20 以上、Bot 用の Misskey アカウント、AI の API キー（Anthropic / OpenAI / Gemini のいずれか）。

```bash
git clone https://github.com/radiann-kswg/APHRNTs_100.git
cd APHRNTs_100
npm install
cp .env.example .env
```

1. `.env` に `MISSKEY_HOST`・`MISSKEY_TOKEN`・AI の API キー・`BOT_OWNER_USER_ID` を設定する。各項目の意味は [README.mdのセルフホスト節](../README.md#3-自分でbotをホストするセルフホスト) と [.env.example](../.env.example) のコメントを参照。AI を Claude 以外にするときは `AI_PROVIDER` を `openai` か `gemini` にする。
2. `npm run dev:cli` で、Misskey に接続せずに会話を確認する。
3. `npm run dev` で Misskey に接続して起動し、Bot にメンションか一対一チャットを送って返信を確かめる。

`.env` と API トークンはコミットしないでください（[README.mdの「APIトークンとシークレットの扱い」](../README.md#apiトークンとシークレットの扱い)）。

### サーバで常駐させる

GCE VM 上での systemd 常駐・`master` マージ後の自動デプロイ・ウォッチドッグの手順は [deploy/README.md の「初回セットアップ」](../deploy/README.md#初回セットアップvm再構築時の参考手順) にあります。共用 VM に置く場合は、同じ README の「共用VMでの運用」に従い、`aphrnts-100-*` ユニットと `/opt/aphrnts-100` 配下以外に触れないでください。

---

## 導入後の確認

どのツールでも、新しい会話で次の2点を確かめます。

- 最初の返事が「100(モモ)」の口調（一人称「おれ」、二人称「センパイ」）になっている。
- 最初に体調・気分を尋ねてくる。

安全指針が入っているかは、指示欄・人格ファイル（ChatGPT の貼り付け用本文、`.muse/SOUL.md`）に相談窓口の番号が載っているかで確認できます。会話で試す必要はありません。

## 更新したときにやり直すこと

| 変えたもの | やり直すこと |
| --- | --- |
| `AGENTS.md` の安全指針・相談窓口の番号 | `.muse/addendum.md` と ChatGPT の貼り付け用本文を更新し、`npm run build:muse-soul` → `npm test`。Muse のソウルと ChatGPT の指示を貼り直し、ChatGPT のナレッジの `AGENTS.md` を差し換える |
| 人格（ロールプレイ正本・`SOUL.md`） | `npm run build:muse-soul` → Muse の「ソウル」を貼り直す。ChatGPT・claude.ai のナレッジの `SOUL.md` を差し換える |
| `.cbt-datas/` | ChatGPT・claude.ai のナレッジを差し換える |
| `src/` | `npm test` → `develop` から `master` への PR（マージ後、本番 VM があれば最大5分で自動デプロイ） |
