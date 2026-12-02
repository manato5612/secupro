# ==========================================================
# Filename      : run.py
# Descriptions  : アプリケーション起動ファイル
# ==========================================================
# appパッケージからcreate_app関数をインポート
from app import create_app
from flask import Flask, render_template
# from flask_socketio import SocketIO, emit



# create_app関数を呼び出してアプリケーションインスタンスを作成
app = create_app()


if __name__ == '__main__':
    # アプリケーションをデバッグモードで実行
    app.run(host='localhost', port=5001, debug=True)
