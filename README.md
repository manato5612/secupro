
1.環境構築手順
環境構築はanacondaを使用

 Anaconda Prompt（またはターミナル）を開く
プロジェクトのルートディレクトリ（U22_TEAM04）に移動します。

# 仮想環境の作成
conda create -n secu-pro-env python=3.12.12 -y

# 仮想環境のアクティベート
conda activate secu-pro-env

プロジェクトのルートディレクトリ（pyproject.toml がある場所）で以下のコマンドを実行し、必要なライブラリをまとめてインストールします。
# 編集・インストールモードでパッケージを反映
pip install -e .

2.設定ファイルの準備 (.env)
本サービスではデータベースおよび認証に Firebase を使用しています。
application フォルダと同じ階層（プロジェクトのルートディレクトリ：U22_TEAM04/）に .env という名前のファイルを作成し、Firebaseの秘密鍵（JSONファイル）のパスを記述してください。

.env ファイルの記述例
FIREBASE_KEY_PATH=secuprodb-firebase-adminsdk-xxxxxx.json

3. 実行手順

# application フォルダへ移動
cd application

# サーバー起動
python run.py

