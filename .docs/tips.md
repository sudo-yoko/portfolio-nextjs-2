# Tips

### Prettier

- コード整形すると、読み込まれた .prettierrc.cjs の内容が、コンソールの「出力」タブに出力される。.prettierrc.cjs を修正したのに反映されなていない時は、codespaceをいったん切断し、再接続する。

- VSCode の設定

```js
// settings.json
"editor.detectIndentation": false,
"editor.tabSize": 4
```

エディターで、スペース 4 つごとに縦線が入るようになる。.prettierrc.cjs の tabWidth も 4 にするとインデントと縦線が一致して見やすくなる。

- 特定ディレクトリ配下をすべて整形

```bash
npx prettier --write src/app/api/users
npx prettier --write "src/app/(system)"
```

### Dependabot alerts をエクスポートする

Dependabot alerts: Read 権限付きの Fine-grained PAT を発行する。

1. GitHub 右上のプロフィールアイコンから Settings を開く。

2. 左メニュー下部の Developer settings → Personal access tokens → Fine-grained tokens を開く。

3. Generate new token をクリックする。

4. 基本項目を設定する。
   - Token name: 用途がわかる名前（例: codespaces-dependabot-read）
   - Expiration: 短い期限（練習用なら 1 日など）
   - Resource owner: 自分の個人アカウント
   - Repository access で Only select repositories を選び、対象の練習リポジトリだけを1つ指定する。
   - Repository permissions を開き、Dependabot alerts を Read-only（Read）にする。
   - Generate token を押し、表示されたトークンを控える（再表示できないためその場でコピー）。

疎通確認

```bash
export GH_TOKEN="<発行したPAT>"
gh api -i "repos/<owner>/<repo>/dependabot/alerts?state=open&per_page=1" | head -n 5
```

ステータス200が返れば認証成功。

Dependabot alerts をエクスポートする

```bash
export GH_TOKEN="<dependabot-alerts-read-付きPAT>"
gh api --paginate "repos/<owner>/<repo>/dependabot/alerts?state=open&per_page=100" dependabot-open-raw.json
```
