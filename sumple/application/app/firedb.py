import os
import firebase_admin
from firebase_admin import credentials, firestore
from dotenv import load_dotenv

# .env ファイルを読み込む
load_dotenv()


class DatabaseManager:
    def __init__(self):
        # os.getenv で .env 内の変数名「FIREBASE_KEY_PATH」を指定して取得
        # 第二引数は、環境変数が見つからなかった時のデフォルト値
        self.cred_path = os.getenv('FIREBASE_KEY_PATH', 'default_key.json')
        print(f"DEBUG: 現在探しているパスは {os.path.abspath(self.cred_path)} です")
        self.db = None

    def connect(self):
        """Firebase SDKの初期化"""
        try:
            if not firebase_admin._apps:
                # ここで .env から取得したパスが使用される
                cred = credentials.Certificate(self.cred_path)
                firebase_admin.initialize_app(cred)
            
            self.db = firestore.client()
            print(f"Firebase接続成功: 使用キー -> {self.cred_path}")
        except Exception as err:
            print(f"接続エラー: {err}")
            raise

    def disconnect(self):
        self.db = None

    def fetch_all(self, collection_name):
        """指定したコレクションの全ドキュメントを取得"""
        if self.db is None: return None
        try:
            docs = self.db.collection(collection_name).stream()
            # MySQLの辞書形式に合わせるため、IDも含めたリストにして返す
            return [ {**doc.to_dict(), 'id': doc.id} for doc in docs ]
        except Exception as err:
            print(f"取得エラー: {err}")
            return None

    def fetch_one(self, collection_name, doc_id):
        """特定のドキュメントIDを指定して1件取得"""
        if self.db is None: return None
        try:
            doc_ref = self.db.collection(collection_name).document(doc_id)
            doc = doc_ref.get()
            if doc.exists:
                return {**doc.to_dict(), 'id': doc.id}
            return None
        except Exception as err:
            print(f"取得エラー: {err}")
            return None

    def execute_query(self, collection_name, data, doc_id=None, action="add"):
        """データの追加・更新・削除"""
        if self.db is None: return False
        try:
            col_ref = self.db.collection(collection_name)
            
            if action == "add":
                # 新規追加（ID自動生成）
                col_ref.add(data)
            elif action == "set" and doc_id:
                # IDを指定して作成または上書き
                col_ref.document(doc_id).set(data)
            elif action == "update" and doc_id:
                # 特定のフィールドのみ更新
                col_ref.document(doc_id).update(data)
            elif action == "delete" and doc_id:
                # 削除
                col_ref.document(doc_id).delete()
            
            print(f"Firestoreへの{action}処理が成功しました。")
            return True
        except Exception as err:
            print(f"操作エラー: {err}")
            return False