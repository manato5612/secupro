# ==========================================================
# Filename      : config.py
# Descriptions  : 設定ファイル
# ==========================================================
import os
import platform
import secrets



#     #DB接続情報

class Config:
    os_name = platform.system()
    SECRET_KEY = os.environ.get('SECRET_KEY') or secrets.token_hex(32)
    DB_DATABASE = "secupro_db"

    if os_name == 'Windows':
        print("Windows用の設定を読み込みます")
        DB_HOST = "localhost"
        DB_USER = "root"
        DB_PASSWORD = ""
        UNIX_SOCKET = None  # Windowsでは使用しないのでNone
    elif os_name == 'Darwin':
        print("macOS用の設定を読み込みます")
        DB_HOST = None      # Socket接続の場合はホスト不要
        DB_USER = "root"
        DB_PASSWORD = "root"
        UNIX_SOCKET = "/Applications/MAMP/tmp/mysql/mysql.sock"
