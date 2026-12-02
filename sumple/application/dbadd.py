import json
import os
from app.firedb import DatabaseManager

def run_import():
    db_manager = DatabaseManager()
    db_manager.connect()

    # この実行ファイルがあるフォルダのパスを取得
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    json_path = os.path.join(current_dir, 'master_data.json')
    # ----------------------------------------

    print(f"DEBUG: {json_path} を読み込みます")

    # 指定した絶対パスでファイルを開く
    if not os.path.exists(json_path):
        print(f"エラー: ファイルが見つかりません。パスを確認してください: {json_path}")
        return

    with open(json_path, 'r', encoding='utf-8') as f:
        master_data = json.load(f)

    for collection_name, records in master_data.items():
        print(f"コレクション {collection_name} にインポート中...")
        for record in records:
            doc_id = str(record['ID'])
            db_manager.execute_query(collection_name, record, doc_id=doc_id, action="set")
    
    print("すべてのインポートが完了しました。")

if __name__ == "__main__":
    run_import()