# SECU PRO（SECUPRO）

**「難しい用語ゼロで、ネットの危険をリアルに体験・学習できる」** セキュリティ体験学習 Web アプリケーションです。

インターネット上の脅威を「家の防犯」など身近な例えで学ぶ **解説パート** と、ブラウザ上で模擬デスクトップや詐欺画面を操作しながら罠を見抜く **体験パート** の 2 部構成になっています。

---

## 主な機能

### 1. 解説パート（`/explanation`）
- 難解な IT 用語を使わず、パスワードを「家の鍵」、通信を「手紙」などに例えてイラストやインタラクティブな動きとともに解説します。
- **収録テーマ例**:
  - パスワード解析（鍵開け）
  - 盗聴（`eavesdropping`）
  - 不正アプリ（`misconduct_app`）
  - スケアウェア（`scareware` / `scareware_salesman`）
  - ワンクリック詐欺（`one_click`）
  - ドライブバイダウンロード（`drivebydownload`）
  - 踏み台攻撃（`springboard`）
  - フィッシング詐欺（`phishing`）
- 対策一覧・詳細ページ（`/explanation/detail` など）や、ログインユーザーの既読記録機能を備えています。

### 2. 体験パート（`/experience`）
- ブラウザ上に Windows 風の模擬デスクトップ画面やメール・警告ポップアップを再現し、安全に「騙される体験」ができます。
- ランダム出題（ログイン時は未クリアのシナリオを優先）またはシナリオ選択でプレイし、結果画面で「どこに気をつけるべきだったか（レッドフラグ）」を振り返れます。
- **収録シナリオ（全 6 種）**:
  1. パスワード解析・アカウント乗っ取り（`account_takeover`）
  2. マルウェア感染（`malware_infection`）
  3. 個人情報取得・スケアウェア（`personal_information_acquisition`）
  4. なりすまし・危険な Wi-Fi（`impersonation`）
  5. ランサムウェア・身代金要求（`ransom_demand`）
  6. ワンクリック詐欺（`oneclick_fraud`）

### 3. アカウント・進捗保存機能（`/login`, `/user/register`, `/logout`）
- ゲストのままでも体験・学習が可能です。
- アカウントを作成してログインすると、解説の閲覧履歴や体験シナリオのスコア・クリア状況が保存されます。

---

## 技術スタック

- **バックエンド**: Python 3.12 / Flask 3.1.2
- **データベース**: Firebase Cloud Firestore（`firebase-admin`）
- **フロントエンド**: HTML / CSS / JavaScript（Jinja2, jQuery 3.7.0）

---

## ディレクトリ構成

```text
secupro/
├── README.md
├── requirements.txt
├── pyproject toml
├── secupro_db_ver1.sql
└── sumple/
    └── application/
        ├── run.py                  # アプリケーション起動ファイル
        ├── config.py               # Flask / セッション設定
        └── app/
            ├── __init__.py         # Application Factory・Blueprint 登録
            ├── firedb.py           # Cloud Firestore 接続・データ操作
            ├── views/
            │   ├── auth.py         # 認証（ログイン・新規登録・ログアウト）
            │   ├── explanation.py  # 解説パートのルーティング
            │   └── experience.py   # 体験パートのルーティング・スコア保存
            ├── templates/          # Jinja2 HTML テンプレート
            └── static/             # CSS / JS / 画像ファイル
```

---

## 環境構築・起動手順

---

## 前提条件

- **Python**: `3.12.2` 以上（推奨: `3.12.12`）
- **パッケージ管理**: Anaconda（`conda`）または Python 標準の `venv`
- **Firebase**: Firestore を利用するため、Firebase Admin SDK の秘密鍵（JSONファイル）が必要
- **Git**: リポジトリのクローン用

---

## 1. リポジトリの取得

```bash
git clone <リポジトリURL>
cd secupro
```

---

## 2. Python 仮想環境の作成と有効化

**Anaconda を使う場合**、または **Python 標準の `venv` を使う場合**のいずれかで環境を作成してください。

### 方法 A: Anaconda（conda）を使う場合

```bash
# 仮想環境の作成
conda create -n secu-pro-env python=3.12.12 -y

# 仮想環境の有効化
conda activate secu-pro-env
```

### 方法 B: Python 標準の `venv` を使う場合

```powershell
# Windows (PowerShell)
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate
```

> **補足（VS Code / Antigravity で環境を切り替える場合）**
> 1. `Ctrl + Shift + P` でコマンドパレットを開く
> 2. `Python: Select Interpreter` を実行
> 3. 作成した環境（`secu-pro-env` や `.venv`）を選択する

---

## 3. 依存パッケージのインストール

仮想環境を有効化した状態で、リポジトリのルートディレクトリ（`secupro/`）にて以下を実行します。

```bash
# requirements.txt から依存パッケージをインストール
pip install -r requirements.txt

# Firebase / .env 読み込み用パッケージ（requirements.txt に未記載のため追加インストール）
pip install firebase-admin python-dotenv
```

> **注意**: リポジトリ内の `pyproject toml` はファイル名にスペースが含まれているため、`pip install -e .` ではなく上記の `pip install -r requirements.txt` を使用してください。
> また、Windows 環境で `mysqlclient` のビルドに失敗する場合は、必要に応じて Visual C++ Build Tools を導入するか、不要な場合は該当パッケージを除いてインストールしてください。

---

## 4. 設定ファイル（`.env`）と Firebase 秘密鍵の準備

本サービスではデータベース（Firestore）への接続に Firebase Admin SDK を使用しています（[firedb.py](sumple/application/app/firedb.py)）。

1. Firebase コンソールからサービスアカウントの秘密鍵（JSON ファイル）を取得し、任意の場所（例: プロジェクトルート `secupro/` や `sumple/application/`）に配置します。
2. プロジェクトルート（`secupro/`）または `sumple/application/` に `.env` ファイルを作成し、`FIREBASE_KEY_PATH` を記述します。

### `.env` の記述例

`sumple/application/` ディレクトリから `python run.py` を実行する場合、**`FIREBASE_KEY_PATH` は実行時のカレントディレクトリ（`sumple/application/`）からの相対パス、または絶対パス**として解決されます。

- **秘密鍵をプロジェクトルート（`secupro/`）に置いた場合**:
  ```env
  FIREBASE_KEY_PATH=../../your-firebase-adminsdk-key.json
  ```
- **秘密鍵を `sumple/application/` に置いた場合**:
  ```env
  FIREBASE_KEY_PATH=your-firebase-adminsdk-key.json
  ```
- **絶対パスで指定する場合（環境依存を避けたい場合など）**:
  ```env
  FIREBASE_KEY_PATH=C:/path/to/your-firebase-adminsdk-key.json
  ```

> **セキュリティ上の注意**: `.env` および秘密鍵の JSON ファイルは機密情報のため、公開リポジトリにコミット・プッシュしないよう注意してください。

---

## 5. アプリケーションの起動

仮想環境が有効になっていることを確認し、`sumple/application` ディレクトリに移動して `run.py` を実行します。

```bash
cd sumple/application
python run.py
```

起動後、ブラウザで以下の URL にアクセスします。

- URL: http://localhost:5001

---

## 6. よくあるトラブルと対処法

- **`ModuleNotFoundError: No module named 'firebase_admin'` / `'dotenv'`**
  - 仮想環境が有効化されているか確認し、`pip install firebase-admin python-dotenv` を実行してください。
- **Firebase の接続エラー（`FileNotFoundError` など）**
  - 起動時のコンソールに表示される `DEBUG: 現在探しているパスは ... です` を確認し、`.env` の `FIREBASE_KEY_PATH` が実際の JSON ファイルの場所と一致しているか見直してください。
- **IDE で別の Python 環境が選ばれてしまう**
  - `.vscode/settings.json` の設定が古い環境を指している場合があります。`Ctrl + Shift + P` → `Python: Select Interpreter` から正しい環境を選び直すか、`.vscode/settings.json` をリセットしてください。
