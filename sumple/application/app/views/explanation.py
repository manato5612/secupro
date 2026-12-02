# from flask import Blueprint ,render_template,request,make_response,redirect, url_for, session, jsonify
# from app.db import DatabaseManager

# explanation_bp = Blueprint('explanation',__name__,url_prefix='/explanation')

# @explanation_bp.route("/",methods=['GET'])
# def explanation():
#    read_ids = []
#    user_name = session.get('name')
   
#    if user_name:
#       db = DatabaseManager()
#       db.connect()
      
#       if db.connection:      
#          record_sql = "SELECT category_ID FROM t_explanation_records WHERE user_ID = %s;"
#          records = db.fetch_all(record_sql, (user_name,))
#          if records:
#             read_ids = [record['category_ID'] for record in records]
            
#       db.disconnect()

#    return render_template("explanation/explanation_select.html", read_ids=read_ids)

# @explanation_bp.route("/explanation_detail/<target_id>",methods=['GET'])
# def explanation_detail(target_id):
#     # explanation_detail.html のページへ、#target_id を付けてリダイレクト
#     return redirect(url_for('.detail', _anchor=target_id))

# @explanation_bp.route("/detail",methods=['GET'])
# def detail():
#    return render_template("explanation/explanation_detail.html")







# @explanation_bp.route("/malware_result/<data>")
# def malware_result(data):
#    print(data)
#    return redirect('/')






# @explanation_bp.route('/scareware_measure')
# def scareware_measure():
#    user_name = session.get('name')
#    if user_name:
#       db = DatabaseManager()
#       db.connect()
      
#       if db.connection:      
#          record_sql = "SELECT category_ID FROM t_explanation_records WHERE user_ID = %s AND category_ID = 6;"
#          record = db.fetch_one(record_sql, (user_name,))
#          if not record:
#             insert_sql = "INSERT INTO t_explanation_records (user_ID, category_ID) VALUES (%s, %s);"
#             db.execute_query(insert_sql, (user_name, 6,))
#    return render_template('explanation/explanation_scareware_measure.html')

# @explanation_bp.route('/scareware_detail')
# def scareware_detail():
#     return render_template('explanation/explanation_detail.html')

# @explanation_bp.route("/make_record", methods=["POST"])
# def make_record():
#    user_name = session.get('name')
   
#    # 未ログイン時はエラーにせず、そのまま「スキップ」として返す
#    if not user_name:
#       return jsonify({'status': 'guest', 'message': '未ログインのため実績保存をスキップしました'}), 200

#    data = request.json
#    explanation_id = data.get('explanation_id')

#    if not explanation_id:
#       return jsonify({'error': 'No ID provided'}), 400
   
#    db = DatabaseManager()
#    db.connect()
   
#    if db.connection:
#       record_sql = "SELECT user_ID, category_ID FROM t_explanation_records WHERE user_ID = %s AND category_ID = %s ;"
#       record_ret = db.fetch_one(record_sql, (user_name, explanation_id, ))

#       if not record_ret:
#          insert_sql = "INSERT INTO t_explanation_records (user_ID, category_ID) VALUES (%s, %s);"
#          db.execute_query(insert_sql, (user_name, explanation_id, ))

#       db.disconnect()
#       return jsonify({'status': 'saved', 'message': '既読にしました'}), 200

#    return jsonify({'error': 'Failed to save record'}), 500 # DB接続失敗時などは500エラー


# =====================上記のコメントはfirebase適用前=========================


from flask import Blueprint, render_template, request, redirect, url_for, session, jsonify
from app.firedb import DatabaseManager

explanation_bp = Blueprint('explanation', __name__, url_prefix='/explanation')

@explanation_bp.route("/", methods=['GET'])
def explanation():
    read_ids = []
    user_name = session.get('name')
    
    if user_name:
        db = DatabaseManager()
        db.connect()
        
        if db.db:      
            # コレクション全体のデータを取得
            records = db.fetch_all("t_explanation_records")
            if records:
                # Python側でユーザー名が一致するデータのみ抽出し、category_ID のリストを作成
                read_ids = [r['category_ID'] for r in records if r.get('user_ID') == user_name]
                
        db.disconnect()

    return render_template("explanation/explanation_select.html", read_ids=read_ids)



@explanation_bp.route("/explanation_detail/<target_id>", methods=['GET'])
def explanation_detail(target_id):
    return redirect(url_for('.detail', _anchor=target_id))

@explanation_bp.route("/detail", methods=['GET'])
def detail():
    return render_template("explanation/explanation_detail.html")


@explanation_bp.route('/scareware_measure')
def scareware_measure():
    user_name = session.get('name')
    if user_name:
        db = DatabaseManager()
        db.connect()
        
        if db.db:
            # 検索用のIDを "ユーザー名_カテゴリーID" で作成
            record_id = f"{user_name}_6"
            # 特定のドキュメントが存在するか確認
            record = db.fetch_one("t_explanation_records", record_id)
            
            if not record:
                # 存在しない場合のみ登録
                data = {
                    "user_ID": user_name,
                    "category_ID": 6
                }
                # IDを指定して保存
                db.execute_query("t_explanation_records", data, doc_id=record_id, action="set")
        
        db.disconnect()
    return render_template('explanation/explanation_scareware_measure.html')

@explanation_bp.route("/make_record", methods=["POST"])
def make_record():
    user_name = session.get('name')
    
    if not user_name:
        return jsonify({'status': 'guest', 'message': '未ログインのため実績保存をスキップしました'}), 200

    data = request.json
    explanation_id = data.get('explanation_id')

    if not explanation_id:
        return jsonify({'error': 'No ID provided'}), 400
    
    db = DatabaseManager()
    db.connect()
    
    if db.db:
        # IDを組み合わせてキーを作成
        record_id = f"{user_name}_{explanation_id}"
        record_ret = db.fetch_one("t_explanation_records", record_id)

        if not record_ret:
            insert_data = {
                "user_ID": user_name,
                "category_ID": explanation_id
            }
            db.execute_query("t_explanation_records", insert_data, doc_id=record_id, action="set")

        db.disconnect()
        return jsonify({'status': 'saved', 'message': '既読にしました'}), 200

    return jsonify({'error': 'Failed to save record'}), 500


@explanation_bp.route("/password_analysis")
def password_analysis():
    return render_template('explanation/password_analysis.html')


@explanation_bp.route("/eavesdropping",methods=['GET'])
def eavesdropping():
   return render_template("explanation/eavesdropping.html")

@explanation_bp.route("/misconduct_app",methods=['GET'])
def misconduct_app():
   return render_template("explanation/misconduct_app.html")

@explanation_bp.route('/scareware')
def scareware():
   return render_template('explanation/explanation_scareware.html')

@explanation_bp.route("/one_click",methods=['GET'])
def one_click():
   return render_template("explanation/explanation_one-click.html")


@explanation_bp.route("/drivebydownload",methods=['GET'])
def drivebydownload():
   return render_template("explanation/drivebydownload.html")

@explanation_bp.route("/springboard",methods=['GET'])
def springboard():
   return render_template("explanation/springboard.html")


@explanation_bp.route("/phishing",methods=['GET'])
def phishing():
   return render_template("explanation/phishing.html")


@explanation_bp.route('/scareware_salesman')
def scareware_salesman():
   return render_template('explanation/explanation_scareware_salesman.html')