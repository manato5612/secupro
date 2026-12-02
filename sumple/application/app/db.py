import mysql.connector
from flask import current_app


class DatabaseManager:
  def __init__(self):
    self.host = current_app.config.get('DB_HOST')
    self.user = current_app.config.get('DB_USER')
    self.passwd = current_app.config.get('DB_PASSWORD')
    self.db = current_app.config.get('DB_DATABASE')
    self.unix = current_app.config.get('UNIX_SOCKET')
    
    self.connection = None
    self.cursor = None

  def connect(self):
    try:
      config = {
        'user': self.user,
        'password': self.passwd,
        'database': self.db,
      }

      # Mac (UNIX Socket) か Windows (Host) かで切り替え
      if self.unix:
        config['unix_socket'] = self.unix
      else:
        config['host'] = self.host

      self.connection = mysql.connector.connect(**config)
      self.cursor = self.connection.cursor(dictionary=True)
      print("データベースに接続しました。")

    except mysql.connector.Error as err:
      print(f"接続エラー: {err}")
      # エラー内容を呼び出し元でも把握できるようにする
      raise  



  def disconnect(self):
    if self.cursor:
      self.cursor.close()
    if self.connection and self.connection.is_connected():
      self.connection.close()

  # データ取得メソッド（fetch_all）
  def fetch_all(self, sql, params=None):
    if self.cursor is None:
      return None
    try:
      self.cursor.execute(sql, params)
      return self.cursor.fetchall()
    except mysql.connector.Error as err:
      print(f"クエリエラー:{err}")
      return None
    
  # データ取得メソッド（fetch_one)
  def fetch_one(self, sql, params=None):
    if self.cursor is None:
      return None
    try:
      self.cursor.execute(sql, params)
      return self.cursor.fetchone()
    except mysql.connector.Error as err:
      print(f"クエリエラー:{err}")
      return None
    
  # データ操作メソッド（INSERT, UPDATE, DELETE用）
  def execute_query(self, sql, params=None):
    if self.cursor is None:
      return False
    try:
      #プレースホルダーに対応
      self.cursor.execute(sql, params)
      self.connection.commit()
      print("クエリを実行し、コミットしました。")
      return True
    except mysql.connector.Error as err:
      print(f"クエリエラー:{err}")
      self.connection.rollback()
      return False