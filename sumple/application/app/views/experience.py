from flask import Blueprint, render_template, request, redirect, url_for, session, jsonify
from app.firedb import DatabaseManager
from random import randint 

experience_bp = Blueprint('experience', __name__, url_prefix='/experience')

def save_experience_record(user_name, scenario_id, score):
    db = DatabaseManager()
    db.connect()
    if db.db:
        # IDを作成
        record_id = f"{user_name}_{scenario_id}"
        
        # Firestoreの set 操作は「なければ作成、あれば更新」として動作
        data = {
            "user_ID": user_name,
            "scenario_ID": int(scenario_id),
            "score": score
        }
        db.execute_query("t_experience_records", data, doc_id=record_id, action="set")
        
    db.disconnect()

@experience_bp.route("/", methods=['GET'])
def index():
    return render_template("experience/experience_index.html")

@experience_bp.route('/set_hide_modal', methods=['POST'])
def set_hide_modal():
    session['hide_login_modal'] = True
    return jsonify({'status': 'success'})

@experience_bp.route("/select", methods=['GET', 'POST'])
def select():
    played_records = {}
    user_name = session.get('name')
    if user_name:
        db = DatabaseManager()
        db.connect()
        if db.db:
            # 全レコード取得後にPython側でユーザー名でフィルタリング
            all_records = db.fetch_all("t_experience_records")
            if all_records:
                played_records = {
                    str(r['scenario_ID']): r['score'] 
                    for r in all_records if r.get('user_ID') == user_name
                }
        db.disconnect()
        print(f"played_recordsの中身：{played_records}")
    return render_template("experience/experience_select.html", played_records=played_records)

# /experience/start
@experience_bp.route("/experience/start", methods=['GET', 'POST'])
def start():
    db = DatabaseManager()
    db.connect()
    user_name = session.get('name')
    
    # シナリオ(t_experiences)を取得
    scenarios = db.fetch_all("t_experiences")
    mode_check = request.values.get('modeChecker')

    if not scenarios:
        return redirect(url_for('.index'))

    # ログイン済みの場合、クリア済み(score=100)を除外する
    if user_name and db.db:
        all_records = db.fetch_all("t_experience_records")
        # クリア済みIDのセットを作成
        cleared_ids = {
            r['scenario_ID'] for r in all_records 
            if r.get('user_ID') == user_name and r.get('score') == 100
        }
        
        # 未クリアのシナリオのみを抽出
        remaining_scenarios = [s for s in scenarios if s.get('id') not in cleared_ids]
        
        # 全てクリア済みの場合は全リストから再選択
        if not remaining_scenarios:
            target_scenarios = scenarios
        else:
            target_scenarios = remaining_scenarios
            
        rdm = randint(0, len(target_scenarios) - 1)
        first_value = target_scenarios[rdm]["scenario_name"]
    else:
        # 未ログイン時は全リストからランダム
        rdm = randint(0, len(scenarios) - 1)
        first_value = scenarios[rdm]["scenario_name"]
        
    db.disconnect()
    session['select_exp'] = first_value
    return render_template(
        "experience/windows-style.html",
        select_exp=first_value,
        mode_check=mode_check
    )

# checks = [
#      {"result": True, "title": "", "detail": ""},
#      {"result": False, "title": "", "detail": "" },
#      {"result": False, "title": "", "detail": "" }
# ]
# それぞれのレッドフラグをクリアできたかの結果、内容、説明を辞書型配列に格納(上記の構造でHTMLに渡して)
# 結果によってアイコンを変える必要があるかつ、項目数も違う可能性があるためこっちに書く
checks = []

# スライドショーでつかう画像ファイルの名前をこの配列に入れて渡す
#　画僧の枚数もページによって違う可能性があるためこっちに書く
# パス不要ファイル名のみ (画像は img/slide に入れて下さい)
images = []

# checks の要素数 = images の要素数となるようにして
# 枠サイズの都合上要素数は2～4にして 
# これらの配列はhtml側で利用するので return 時に渡してください(わからなければ def malf_end 参照して)

@experience_bp.route("/oneclick/<result>", methods=['GET'])
def oneclick(result):
    user_name = session.get('name')
    if user_name and session.get('select_exp') == "oneclick_fraud":
        score = 100 if result == 'success' else 0
        save_experience_record(user_name, 6, score)
    return render_template("experience/experience_oneclick.html", result=result)

# マルウェア感染
@experience_bp.route("/malf_end/<result>", methods=['GET'])
def malf_end(result):

    # この線で囲った部分は必要なのでコピーして ------------------------------------------------------------------------------------------------
    #配列の中身はそれぞれで変える必要あり
    # 文字列で送られてくるため,で分割
    flgs = request.args.get("flgs").split(",")
    # print(flgs)
 
  
    checks = [
            {"result": False, "title": "送信元確認", "detail": "送信元のメールアドレスや所属部署を確認し、なりすましの有無を確認しました"},
            {"result": False, "title": "URL確認", "detail": "リンク先URLを確認し、不審なドメインや不自然なアドレスがないか確認しました。" },
            {"result": False, "title": "社内ポータル確認", "detail": "社内ポータルを利用し、メールの内容が正式な案内であるか確認しました。" }
        ]
    # 代入
    for i,flg in enumerate(flgs):
        # 'true'と'false'も文字列型のため変換する
        if flg == "true":
            checks[i]["result"] = True
        else:
            checks[i]["result"] = False
               
    images = ["1.png", "2.png", "3.png"]
    # -------------------------------------------------------------------------------------------------------------------------------------

    user_name = session.get('name')
    if user_name and session.get('select_exp') == "malware_infection":
        score = 100 if result == 'success' else 0
        save_experience_record(user_name, 2, score)
    return render_template("experience/experience_malfEndXX.html", result = result, checks = checks, images = images)

@experience_bp.route("/wifi_end/<result>", methods=['GET'])
def wifi_end(result):
    user_name = session.get('name')
    if user_name and session.get('select_exp') == "impersonation":
        score = 100 if result == 'success' else 0
        save_experience_record(user_name, 4, score)
    return render_template("experience/experience_wifiEnd.html", result=result)

# パスワード解析
@experience_bp.route('/password_analysis', methods=['GET', 'POST'])
def password_analysis():
    attack_result = request.form.get('attack_result')
    check_length = request.form.get('check_length') == 'true'
    check_cases  = request.form.get('check_cases') == 'true'
    check_number = request.form.get('check_number') == 'true'
    check_symbol = request.form.get('check_symbol') == 'true'
    
    user_name = session.get('name')
    if user_name and session.get('select_exp') == "account_takeover":
        score = sum([25 for c in [check_length, check_cases, check_number, check_symbol] if c])
        if attack_result == 'success':
            score = 100
        save_experience_record(user_name, 1, score)

    return render_template('experience/experience_password_analysis.html', 
                           result=attack_result, check_length=check_length, 
                           check_cases=check_cases, check_number=check_number, 
                           check_symbol=check_symbol)

# スケアウェア
@experience_bp.route('/scareware/<result>', methods=['GET', 'POST'])
def scareware(result):
    info = []
    checks = [
    {"result": False,"title": "全ての送信元確認", "detail": "メールの送信元をしっかり確認しました。"},
    {"result": False,"title": "正しい送信元を選んだ", "detail": "内容に従って正しい送信元を選ぶことができました。"},
    {"result": True,"title": "個人情報を送信していない", "detail": "正しい判断を下し最悪の状態を避けることができました。"}
    ]
    # 代入
    if request.method == "POST":
        flgs = request.form.get("scarewareFlg").split(",")

        for i,flg in enumerate(flgs):
            # 'true'と'false'も文字列型のため変換する
            if flg == "true":
                checks[i]["result"] = True
            else:
                checks[i]["result"] = False
                
    images = ["1.png", "2.png", "3.png"]
    user_name = session.get('name')
    if user_name and session.get('select_exp') == "personal_information_acquisition":
        score = 100 if result == 'success' else (50 if result == 'warning' else 0)
        save_experience_record(user_name, 3, score)
    return render_template('experience/experience_scarewareXX.html',info = info, result=result, checks = checks, images = images)

# ランサムウェア
@experience_bp.route('/ransom_demand/<result>', methods=['GET', 'POST'])
def ransom_demand(result):
    flgs_param = request.args.get("flgs")
    flgs = flgs_param.split(",") if flgs_param else []
  
    checks = [
    {"result": False,"title": "信頼できる配布元を利用", "detail": "公式ストアを利用しました。"},
    {"result": False,"title": "安全にダウンロード", "detail": "安全な方法でソフトウェアをダウンロードしました。"}
    ]
    # 代入
    for i, flg in enumerate(flgs):
        if i >= len(checks):
            break
        # 'true'と'false'も文字列型のため変換する
        checks[i]["result"] = (flg == "true")
               
    images = ["1.png", "2.png"]
    user_name = session.get('name')
    if user_name and session.get('select_exp') == "ransom_demand":
        score = 100 if result == 'success' else (50 if result == 'warning' else 0)
        save_experience_record(user_name, 5, score)
    return render_template('experience/experience_ransom_demandXX.html', result=result, checks = checks, images = images)


@experience_bp.route("/experience",methods=['GET','POST'])
def experience():
   select = request.args
   first_value = list(select.keys())[0]
   mode_check = request.args['modeChecker']

   print(mode_check)
   
   session['select_exp'] = first_value
   return render_template(
      "experience/windows-style.html",
      select_exp=first_value,
      mode_check=mode_check
      )