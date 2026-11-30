# APHRNTs_100

「ナンバーテールズ」に登場する妖獣型ポータブルヒューマノイド「100(モモ)」としてのロールプレイを通じ、日々の生活管理・認知行動療法（CBT）的なセルフケアを行うためのリポジトリです。

もともとはリポジトリ所有者（センパイ）の個人用ですが、**Misskey上のBotとして他のユーザーも利用できる**ほか、リポジトリをクローンして**自分専用の「100(モモ)」をセルフホストする**こともできます。

## ⚠️ 最初に大切なお願い

- 「100(モモ)」はAIキャラクターであり、**医療従事者ではありません**。医学的な診断・治療・薬に関する判断はできません。つらい状態が続くときは、精神科・心療内科の受診や公的な相談窓口の利用を検討してください。
- 緊急のときはためらわず頼ってください:
  - **よりそいホットライン**: 0120-279-338（24時間対応）
  - **いのちの電話**: 0570-783-556（ナビダイヤル・10時〜22時）／ 0120-783-556（毎日16時〜21時、毎月10日8時〜翌8時）
  - 命に関わる緊急時は **119番（救急）** または **110番（警察）**
- Botには危機的な言葉を検知した場合に、会話よりも優先して上記の窓口を案内する仕組みが組み込まれています（**既定で有効**）。
  - この窓口案内はユーザーごとに切り替えられます。Botに「ホットラインの案内はオフにして」と伝えると、以後は番号を並べる前に**傾聴・相談を優先**する応答に変わります（「オンにして」で戻せます）。切り替えは本人が明示的に頼んだときだけ行われ、Botが勝手に無効化することはありません。無効にしていても、命に関わる切迫した危険が明確なときは 119番／110番 を一言添えることがあります。

## 使い方は3通り

Claude・GPT（Codex / ChatGPT）・Meta Muse・Misskey Bot それぞれへの導入手順は [docs/setup-guide.md](./docs/setup-guide.md) にまとめています。

### 1. ホスト済みのMisskey Botを使う

本リポジトリのMisskey Botの公開運用は2026年11月に終了しました。以下は、別途ホストされたBotを使う場合の手順です。Botアカウントに**メンションを送る**か、**Misskeyの一対一メッセージ（Chat）を送る**と会話できます。

- 「今日は気分が沈んでて……」のように話しかけると、「100(モモ)」として返信します。
- 日次チェックイン（気分・睡眠・エネルギー・創作進捗）と服薬記録（朝・日中・食後・夜の服用有無、頓服の回数）は、雑談の中で触れただけでも構造化データとして自動で保存されます（保存した際は必ずその旨を伝えます）。思考記録・行動活性化・感謝日記は「この思考記録を保存して」のように**明示的に頼んだ場合のみ**保存されます。
- 記録はMisskeyのユーザーIDごとに分離して保存され、他のユーザーの会話に混ざることはありません。相談窓口案内の有効/無効（`user_preferences`）もユーザーごとに保存されます。
- 連投を防ぐため、返信にはクールダウン（既定30分。会話が続いている間は緩和）があります。
- 毎日20時（既定、`DAILY_REFLECTION_HOUR`で変更可）に、その日の振り返りを促すリマインドが一対一チャットで届きます。
- 毎朝8時（既定、`DAILY_MORNING_REMINDER_HOUR`で変更可・空にすると無効）に、朝の体調・気分・朝の服薬・今日の予定の記録を促すリマインドが一対一チャットで届きます。
- 毎日18時（既定、`MED_REMINDER_HOUR`で変更可）に、その日の夜🌙の服薬がまだ記録されていない場合だけ、服薬リマインドが一対一チャットで届きます（服用済みの記録があれば送られません）。
- 自分のMisskey投稿から「投稿の様子」（投稿数・深夜帯の投稿数など）を数える機能があります。**既定はオフ**で、自分で「投稿の傾向をオンにして」と頼んだときだけ動きます（下記「[投稿からの傾向集計](#投稿からの傾向集計既定オフオプトイン)」参照）。
- Misskeyの公開メンションは半公開の場です。**見られたくない内容は公開の場に書かない**よう気をつけてください。込み入った相談になってきた場合、Botの方から一対一チャットへの移行をそっと提案することがあります。

### 2. Claude Desktop / Claude Code で使う

リポジトリをクローンし、Claude Desktopの「プロジェクト」機能に `AGENTS.md`・`.roleplay-datas/roleplay-prompt.md`・`.cbt-datas/` を知識として追加すると、チャットだけで「100(モモ)」との生活管理・CBTセルフケアができます（コード実行は不要）。

- 会話の継続性のため、セッション記録を [logs/](./logs/) に `YYYY-MM-DD.md` 形式で残せます（既定でgit管理外）。
- 構造的なCBTセルフケア（思考記録・チェックイン・行動活性化・感謝日記・週次振り返り・月次振り返り）は [.cbt-datas/](./.cbt-datas/) のガイドに従ってください。Claude Desktop / Claude.aiでは、週次・月次振り返りの際に気分推移などをArtifact（自己完結型HTML）としてグラフ化することもできます。

### 3. 自分でBotをホストする（セルフホスト）

自分のMisskeyアカウント・自分のAPIキーで、自分専用の「100(モモ)」Botを動かせます。**他人のトークンは不要・共有も不可**です（下記「APIトークンとシークレットの扱い」参照）。

必要なもの: Node.js 20以上／Bot用のMisskeyアカウント／Anthropic（Claude）等のAI APIキー

```bash
git clone <このリポジトリ>
cd APHRNTs_100
npm install
cp .env.example .env
```

`.env` に以下を設定します（詳細なコメントは [.env.example](./.env.example) を参照）。

| 変数 | 内容 |
| --- | --- |
| `MISSKEY_HOST` | BotアカウントのあるMisskeyインスタンスURL |
| `MISSKEY_TOKEN` | Botアカウントで発行したAPIトークン（Misskeyの「設定 > API」から発行） |
| `ANTHROPIC_API_KEY` | Claude APIキー（`AI_PROVIDER` でOpenAI/Geminiにも切替可） |
| `BOT_OWNER_USER_ID` | あなた（Bot管理者）のMisskeyユーザーID。**複数ユーザーに開放するなら必須**（下記プライバシー参照） |

```bash
npm run dev:cli   # まずはMisskey接続なしで会話を確認（推奨）
npm run dev       # Misskeyに接続して起動
```

## Claude連携ブリッジ（Misskey Bot ⇄ Claude のヘルスケア連携）

Misskey Bot（`src/`）とClaude（Desktop / Code）が、`logs/` を共有ハブとしてヘルスケア記録を相互共有する機能です。どちらで会話しても「100(モモ)」が同じ文脈を引き継ぎます。

```
Claude (Desktop/Code)                     Misskey Bot (src/)
        │  logs/YYYY-MM-DD.md に               │  日次チェックイン等を
        │  セッション記録を保存                │  SQLite(.cache/session.db)に保存
        ▼                                      ▼
   ┌─────────────────── 連携ブリッジ ───────────────────┐
   │ Claude→Bot: logs/YYYY-MM-DD.md を claude_session_notes │
   │   テーブルへ取り込み、Botのシステムプロンプトに        │
   │   直近7日分を自動注入（返信の文脈維持に利用）           │
   │ Bot→Claude: SQLiteの記録（チェックイン・思考記録・      │
   │   行動活性化・感謝日記・服薬記録）の直近14日分（既定、   │
   │   変更可）を logs/bot-digest.md へMarkdownダイジェスト  │
   │   出力                                                  │
   └─────────────────────────────────────────────────┘
```

### 使い方

```bash
# ローカル内で完結する同期（logs/ ⇄ ローカルの .cache/session.db）
npm run sync             # 双方向同期（logs/取り込み → bot-digest.md書き出し）を手動実行
npm run sync:import      # Claude→Bot のみ（logs/*.md をSQLiteへ取り込み。服薬・チェックイン・CBT記録・創作進捗の逆マージ含む・下記参照）
npm run sync:export      # Bot→Claude のみ（SQLite記録を logs/bot-digest.md へ出力）

# 本番VM（GCE）との同期（下記「本番VM運用時の注意」参照）
npm run sync:remote      # 相互同期（ローカル→VM取り込み → VM側でダイジェスト再生成 → VM→ローカル取得）
npm run sync:push-remote # Claude→Bot のみ（ローカルのlogs/*.mdをVMへ転送し、VM上のSQLiteへ取り込み）
npm run sync:pull-remote # Bot→Claude のみ（VM上のbot-digest.mdをローカルへ取得）
```

- Bot本体（`npm run dev` / `npm start`）とdev-cli（`npm run dev:cli`）では同期が自動で走るため、通常は手動実行は不要です（dev-cli内では `/sync` でも実行可能）。
- **服薬の逆マージ**: `sync:import` は、`BOT_OWNER_USER_ID` 設定時にセッション記録の「## 服薬」セクションを読み取り、**チェック済み（`[x]`）のスロットと発作時⚡の記述だけ**をBotの服薬記録（`medication_logs`）へ上書きします（Claude/Health Sheet側の記録を正とする運用）。未チェック（`[ ]`）や記載のないスロットはテンプレートの置き場の可能性があるため一切触れず、Misskeyで直接報告した記録やダイジェストの「記録の抜け」検知はそのまま活きます。
- 本番の連携ブリッジは2026年11月に停止しました。現在のセッション開始時の運用は [AGENTS.md](./AGENTS.md#claude連携ブリッジmisskey-bot--claude) を参照してください。

### 本番VM運用時の注意（`npm run sync:remote`）

本番Bot（[deploy/README.md](./deploy/README.md)参照）はGCE VM（`misskey-bots-unified`。NumberTales公式Botと同居する統合VM）上で稼働しており、VM上の`logs/`・SQLite（`.cache/session.db`）はいずれもVMのローカルディスクにのみ存在します。デプロイは「GitHub→VM」のpull型一方向のみで、VM→GitHubへ書き戻す経路はありません。加えて`logs/`はgit管理対象外（機微情報のため）なので、**ローカルとVMの間ではどちらの方向にも記録が自動では流れません**（ローカルでの`npm run sync`は、あくまでローカルの`.cache/session.db`だけを対象にします）。

そのため、本番VM運用時は次の2方向をローカル側から明示的に橋渡しする必要があります。

```bash
npm run sync:remote   # 下記3つをこの順で実行（通常はこれ1本でよい）
```

| 方向 | 単独実行 | 内容 |
| --- | --- | --- |
| Claude→Bot | `npm run sync:push-remote` | ローカルの`logs/YYYY-MM-DD.md`（既定で直近**7日**分）を`gcloud compute scp`でVMへ転送し、VM上で`npm run sync:import`を実行してVMのSQLiteへ取り込む。取り込まれた記録は本番Botの応答文脈（システムプロンプトの`<claude-session-notes>`）に載る |
| （VM側） | — | VM上で`npm run sync:export`を実行し、取り込み後のVMのSQLiteから`logs/bot-digest.md`を再生成する |
| Bot→Claude | `npm run sync:pull-remote` | `gcloud compute ssh`経由でVM上の`logs/bot-digest.md`を取得し、ローカルへ上書きする |

- **前提**: このPCに[gcloud CLI](https://cloud.google.com/sdk/docs/install)がインストール・認証済みで（`gcloud auth list`で本番VMのプロジェクトへアクセスできるアカウントが見えること）、かつVM上でsudo権限を持つユーザーとしてSSH接続できること（VM本体はOS Loginで認証、Bot自体は非特権ユーザー`aphrnts-bot`で稼働しているため、ダイジェストの読み取りには`sudo cat`を、転送したログの配置とVM上の同期実行には`sudo install` / `sudo -u aphrnts-bot`を使う）。
- **設定**: `.env`の`GCE_PROJECT` / `GCE_ZONE` / `GCE_INSTANCE` / `REMOTE_BOT_DIGEST_PATH` / `REMOTE_BOT_USER`（既定値は本番VM構成に合わせ済み。VM再構築時のみ変更）。VM上のログディレクトリ・リポジトリのパスは`REMOTE_BOT_DIGEST_PATH`から導出するため、別途の設定は不要です。
- **転送範囲**: `logs/`直下の`YYYY-MM-DD.md`のうち、JST基準で直近7日分（Botがプロンプトへ注入する範囲と同じ）。空ファイル・`weekly-*.md`・`bot-digest.md`・`README.md`は対象外です。一時的に範囲を変える場合は`npm run sync:push-remote -- --days=14`のように指定します。同じログを何度転送しても日付をキーに上書きされるだけなので、繰り返し実行しても結果は変わりません。
- **定期実行（実運用）**: 現在はこの相互同期（Claude→Bot・Bot→Claudeの両方向）を本番運用の標準としており、ローカルPCのタスクスケジューラ`APHRNTs100-PullBotDigest`が**毎日03:00と10:00 JST**に`npm run sync:remote`を実行します（10:00の回は、眠前〜起床後の朝一にセンパイがMisskey Botへ報告した内容を確実に取り込むための追加）。これによりヘルスシート由来の記録（`logs/bot-digest.md`）とセンパイのセッション記録（`logs/YYYY-MM-DD.md`）が相互に取得・反映されます（Windowsの設定例・スケジュールの変更方法は[deploy/README.md](./deploy/README.md#ローカルpc側の定期同期windowsタスクスケジューラ)を参照）。Claude Desktopアプリ自体はコードを実行できないため、この定期実行はOS側の仕組みに委ねる必要があります。

### 仕様

| 項目 | 内容 |
| --- | --- |
| Claude→Bot対象 | `logs/` 直下の `YYYY-MM-DD.md`（`README.md`・`bot-digest.md` 等は対象外、空ファイルはスキップ） |
| 取り込み先 | SQLite `claude_session_notes` テーブル（日付をキーに上書き） |
| 服薬の逆マージ | `BOT_OWNER_USER_ID` 設定時、「## 服薬」のチェック済み（`[x]`）スロットと発作時⚡の記述を `medication_logs` へ上書き（未チェック・記載なしは不変・冪等） |
| チェックインの逆マージ | `BOT_OWNER_USER_ID` 設定時、「気分: N/10」・エネルギー・眠りの質を `daily_checkins` の**空き項目だけ**へ補完（非破壊・冪等） |
| CBT記録の逆マージ | `BOT_OWNER_USER_ID` 設定時、「## 思考記録」「## 行動活性化」「## 感謝日記」を `thought_records` / `behavioral_activation_logs` / `gratitude_logs` へ取り込み。**Bot側に同じ日（JST）の記録が無い日だけ**の非破壊マージ・冪等（取り込んだ記録の`created_at`はその日の正午JST固定） |
| 創作進捗の取り込み | `BOT_OWNER_USER_ID` 設定時、creative-log区間（「## 創作活動の進捗」「## 取り組んだタスク」）を `creative_logs` へ日付キーで上書き（Claude側が正・冪等） |
| プロンプト注入 | 直近**7日**分・1日あたり最大**2,000字**（超過分は省略）。記録が無い日はセクション自体を注入しない |
| Bot→Claude出力 | `logs/bot-digest.md`（**自動生成・手動編集禁止**。同期のたびに直近**14日（既定、`BOT_DIGEST_DAYS`で変更可）**分で上書き） |
| 同期タイミング | Bot/dev-cli起動時、各メッセージ処理の前（import）と後（export）、および手動の `npm run sync` |
| 設定 | `.env` の `CLAUDE_SYNC_ENABLED`（既定 `true`）／ `CLAUDE_LOGS_DIR`（既定 `logs`）／ `BOT_DIGEST_PATH`（既定 `logs/bot-digest.md`）／ `BOT_DIGEST_DAYS`（既定 `14`）／ `BOT_OWNER_USER_ID` |
| ダイジェストの一時延長 | `npm run sync:export -- --days=31` のように実行すると、`BOT_DIGEST_DAYS`を変えずにその場限りで対象日数を上書きできる（月次振り返りの準備等） |
| ローカル⇄VMの相互同期 | `npm run sync:remote`（`npm run sync:push-remote` → VM側のダイジェスト再生成 → `npm run sync:pull-remote`。`gcloud compute ssh` / `scp`経由。本番VM運用時のみ必要。上記「本番VM運用時の注意」参照） |
| 実装 | [`src/bridge/`](./src/bridge/)（`log-importer` / `medication-importer` / `checkin-importer` / `cbt-importer` / `creative-log-importer` / `digest-exporter` / `notes-section` / `sync` / `runtime` / `cli` / `remote-common` / `remote-pull` / `remote-push` / `remote-sync`） |

### 複数ユーザー運用時のプライバシー（`BOT_OWNER_USER_ID`）

Botを自分以外のユーザーにも開放する場合は、`.env` の `BOT_OWNER_USER_ID` に**管理者自身のMisskeyユーザーID**を必ず設定してください。設定すると:

- `logs/bot-digest.md` には**管理者自身の記録だけ**が出力されます（他ユーザーの記録が管理者のClaudeへ渡らない）。
- `logs/YYYY-MM-DD.md`（管理者のClaudeセッション記録）は**管理者との会話にのみ**注入されます（管理者の個人ログが他ユーザーへの返信文脈に混ざらない）。

未設定（空）の場合は単一ユーザー運用とみなし、全記録が連携対象になります。また、Botのシステムプロンプトには常に「記録内容を本人以外との会話や公開投稿で復唱・言及しない」指示が付与されます。

## 投稿からの傾向集計（既定オフ・オプトイン）

記録が途切れた期間は、自己申告だけでは何も分かりません。その穴を埋める材料として、**自分のMisskey投稿を数えるだけ**の機能があります（設計と守るべき原則は[docs/misskey-post-mood-trend.md](./docs/misskey-post-mood-trend.md)）。

- **既定はオフ**です。Botに「投稿の傾向をオンにして」と頼むまで、投稿は1件も取得されません（`.env` の `POST_ANALYSIS_ENABLED` と `BOT_OWNER_USER_ID` の両方が設定されていることも条件です）。
- 取得するのは**本人の投稿だけ**です。ホームタイムラインは購読しないため、他の人の投稿は構造的に1件も入りません。リプライ先・引用元の本文も見ません。
- 保存するのは**数えた結果だけ**です（投稿数・リプライ数・深夜0〜5時の投稿数・最初/最後の投稿時刻・文字数・CW付き投稿数・添付付き投稿数・1時間あたり最大投稿数）。**投稿本文はデータベースにもログにも残しません。** メンション・URL・カスタム絵文字は数える前に除去します。
- 結果は**聞いたときだけ**返します（「最近の投稿の様子は？」）。Botから投稿を根拠に声をかけることはありません。返ってくるのは素の数値と平常時との差だけで、「メンタルスコア」のような合成値や良し悪しの判定は作りません。
- **いつでも止められます。**「投稿の集計はオフにして」と言えば、それまでに溜めた指標と取得位置をその場で削除します。指標は既定180日で自動的に消えます（`POST_ANALYSIS_METRIC_RETENTION_DAYS`）。
- Botから見えない投稿（フォロワー限定など）は黙って欠落するため、出力には必ず「Botから見えている範囲の集計」であることが添えられます。

## APIトークンとシークレットの扱い

- **トークンは各自が自分の分を用意します。** MisskeyのAPIトークンは「そのBotアカウントを操作する鍵」そのものなので、他人と共有したり、公開リポジトリにコミットしたりしてはいけません。
- 秘密情報はすべて `.env` に置きます。`.env` は `.gitignore` で除外済みで、**クローン・フォークには含まれません**。各利用者は `cp .env.example .env` して自分の値を設定します。
- GitHubの「リポジトリシークレット」は**GitHub Actions（CI/CD）の実行時にのみ**復号される仕組みで、クローンした人に配布する用途には使えません（本リポジトリでは現在Actionsを使用していません）。
- リポジトリを公開する前のチェックリスト:
  - [ ] `.env` がコミットされていない（`git ls-files | grep -E "^\.env$"` が空）
  - [ ] `logs/`（README.md以外）・`.cache/` がコミットされていない（機微な健康情報を含む）
  - [ ] 過去のコミット履歴にトークンが残っていない（残っている場合はトークンを再発行）

## 構成

- [`AGENTS.md`](./AGENTS.md) — 全エージェント共通の設定（SSOT）
- [`CLAUDE.md`](./CLAUDE.md) / [`.github/copilot-instructions.md`](./.github/copilot-instructions.md) / [`GPT.md`](./GPT.md) — 各ツール向けの薄い設定書
- [`.muse/`](./.muse/README.md) — Meta Muse用の人格ファイル（`SOUL.md`から生成）
- [`docs/setup-guide.md`](./docs/setup-guide.md) — 各ツールへの導入手順
- [`.roleplay-datas/roleplay-prompt.md`](./.roleplay-datas/roleplay-prompt.md) — 「100(モモ)」のロールプレイ正本
- [`.cbt-datas/`](./.cbt-datas/) — CBTセルフケア機能の共通コンテンツ（チャットのみで利用可能）
- [`logs/`](./logs/) — 生活管理・CBTセッションの記録＋連携ブリッジの共有ハブ（任意、git管理外）
- [`src/`](./src/) — Misskey AI Bot（Claude API駆動、コア機能版）のTypeScript実装

## 開発（Misskey Bot / `src/`）

`.cbt-datas/`と同じコンテンツをClaude(Anthropic API)経由で自動応答するMisskey Botのコア実装。現時点ではオフライン確認（`npm run dev:cli`）に加え、GCE VM上でのsystemd常駐運用・`master`マージ後の自動デプロイまで対応済み（詳細は[deploy/README.md](./deploy/README.md)参照）。

```bash
npm install
cp .env.example .env   # 既存の.envがある場合は不要。ANTHROPIC_API_KEY等を設定する
npm run dev:cli        # ローカルでオフライン会話確認（Misskey接続なし）
npm run sync            # Claude連携ブリッジの手動同期（上記セクション参照）
npm test                # vitestでユニット・結合テストを実行
npm run typecheck       # 型チェックのみ
```

- Misskeyストリームは、アイドル切断を防ぐkeepalive（定期ping・`MISSKEY_PING_INTERVAL_MS`で調整可）と、指数バックオフ＋ジッタによる自前の自動再接続で維持します（数分おきの切断＝フラッピング対策。設計は[deploy/README.md](./deploy/README.md#misskeyストリームの接続維持keepalive自動再接続)を参照）。
- メンション/一対一チャットの取りこぼし回収（replay）は、再接続時だけでなく`REPLAY_INTERVAL_MS`（既定60秒）ごとに定期実行し、REST APIで未処理分を拾い直します。keepaliveで接続が安定して再接続が起きなくなっても取りこぼしを回収でき、ライブ受信（特に一対一チャット）が未達でもこの間隔内で応答できます。

## 技術構成

このリポジトリを**個人開発の実績として見る場合**の概要です。利用方法だけを知りたい場合は読み飛ばして構いません。

### 規模（2026-07-28時点・`develop`ブランチ実測）

| 区分 | ファイル数 | 行数 |
| --- | --- | --- |
| `src/`（実装・TypeScript） | 59 | 約5,200行 |
| `test/`（vitest・ユニット42 / 結合4） | 46 | 約4,200行 |
| `scripts/`（運用ツール・Node.js） | — | 約1,100行 |

実装に対してテストが約8割の行数を占めます。AI支援で書いたコードを**そのまま信用せず、テストで検証してから通す**方針を取っているためです。

### 主要な設計

| 領域 | 内容 |
| --- | --- |
| マルチLLM抽象化 | Anthropic / OpenAI / Gemini を共通インタフェース（[`src/ai/provider.ts`](./src/ai/provider.ts)）で切り替え。特定ベンダーに固定しない |
| Tool use対応の会話パイプライン | [`src/bot/tools/`](./src/bot/tools/) でLLMからのツール呼び出しを受け、構造化データとしてSQLiteへ記録。結合テストあり |
| 永続化層 | [`src/storage/`](./src/storage/) に13ストア＋スキーマ定義（`schema.sql`）。全ストアにユニットテスト |
| 双方向同期ブリッジ | [`src/bridge/`](./src/bridge/) でMarkdownログ ⇄ SQLite を相互変換。テキストのマーカー区間だけを置換し、手書き内容を壊さない設計 |
| スケジューラ | [`src/scheduler/`](./src/scheduler/) で服薬リマインド・傾向ナッジ・週次サマリ・投稿傾向の日次集計を定期実行（JSTの時刻ゲート付き） |
| 接続の堅牢化 | WebSocket keepalive、指数バックオフ＋ジッタの自動再接続、取りこぼし回収（replay）の定期実行 |
| 安全設計 | 危機検知（[`src/bot/safety/crisis-detector.ts`](./src/bot/safety/crisis-detector.ts)）とセーフティポリシー、レート制限。結合テストで経路を検証 |
| 本番運用 | 統合VM（Spot・他Botと同居）上のsystemd常駐、`master`マージ後の自動デプロイ、3層ウォッチドッグ（systemd / VM内 / VM外は公式Bot基盤の外部ウォッチドッグへ相乗り）。詳細は[deploy/README.md](./deploy/README.md) |

### 機微情報を公開しない設計

健康記録を扱うため、**データそのものは1件もリポジトリに含めていません。**

- `logs/*.md`（記録の実体）は`.gitignore`で除外。git管理下にあるのは書式を定義した[`logs/README.md`](./logs/README.md)のみ。
- `.env` / `.private/` / `.cache/` も除外し、`.env.example`だけを公開。
- 複数ユーザー運用時は`BOT_OWNER_USER_ID`で記録の混線を防ぐ（上記「複数ユーザー運用時のプライバシー」参照）。

公開しているのは**記録の形式と仕組み**であり、記録の中身ではありません。

## AI協働開発の内訳

VS Code ＋ AIエージェント（Claude Desktop / Claude Code / GitHub Copilot / GPT Codex）で開発しています。「どこまでAIに任せ、どこを自分で決めたか」を明示します。

### AIに任せた部分

- 定型的な実装の下書き（ストア層のCRUD、型定義、テストケースの列挙）
- リファクタリングの機械的な適用、命名の一括変更
- ドキュメントの文面整形、表組みの生成
- エラーメッセージやログ出力の文言

### 自分で判断した部分

- **アーキテクチャの分割**（`ai` / `bot` / `bridge` / `storage` / `scheduler` の境界と依存方向）
- **マルチLLM抽象化を入れる判断** — 単一ベンダー前提のほうが実装は速いが、乗り換え可能性を優先した
- **同期ブリッジの安全設計** — 全文置換ではなくマーカー区間のみ置換する方式。手書きの記録を壊さないことを最優先の制約に置いた
- **機微情報の境界線** — 何をgit管理下に置き、何を置かないか。記録の「形式」と「中身」を分離する方針
- **安全機能の要件** — 危機検知を会話より優先させる設計と、その文面
- **テストを書く範囲と、AI生成コードを通す基準**
- **AIエージェント自体の運用設計** — [`AGENTS.md`](./AGENTS.md)をSSOT（Single Source of Truth）とし、[`CLAUDE.md`](./CLAUDE.md)・[`.github/copilot-instructions.md`](./.github/copilot-instructions.md)・[`GPT.md`](./GPT.md)・[`.muse/`](./.muse/README.md)を薄い入口として派生させる構成。同じ指示を複数ファイルに複製せず、エージェントを問わず同じ設計で動かすための仕組み

### MCP（Model Context Protocol）連携

Claude Desktopのライブアーティファクト「Health Sheet」から、Desktop Commander MCP経由でログファイルのマーカー区間だけを直接書き換えます。MCP未接続時はクリップボードへのコピーにフォールバックします。**AIから外部ツール・ローカルファイルを安全に操作させる**実装例です。

## 関連リンク

- 創作キャラクターに関するガイドライン: https://github.com/radiann-kswg/100BeautiesLab_CreationsDB/blob/develop/guideline.md
- ナンバーテールズ公式サイト: https://www.numbertales-radiann.com/
