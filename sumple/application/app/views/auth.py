from flask import Blueprint, render_template, request, redirect, session
from werkzeug.security import generate_password_hash, check_password_hash
from urllib.parse import urlparse, urljoin
from app.firedb import DatabaseManager

# Blueprintオブジェクトを作成
auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

def is_safe_url(target):
    ref_url = urlparse(request.host_url)
    test_url = urlparse(urljoin(request.host_url, target))
    return test_url.scheme in ('http', 'https') and ref_url.netloc == test_url.netloc

# /auth/login
@auth_bp.route("/login", methods=["GET", "POST"])
def login_form():
    next_url = request.args.get("next") if request.method == 'GET' else request.form.get("next")
    
    if request.method == "POST":
        errors = {}
        name = request.form["name"]
        password = request.form["password"]

        db = DatabaseManager()
        db.connect()

        # Firestoreからユーザー情報を取得
        # コレクション名を "t_users"、ドキュメントIDを "name" (ユーザー名) と仮定
        row = db.fetch_one("t_users", name)
        db.disconnect()

        if not row:
            errors["ret"] = "アカウント名が登録されていません。"
            return render_template('auth/login.html', errors=errors, next_url=next_url)

        # パスワード検証 (Firestoreから取得した辞書の "password" キーを比較)
        if not check_password_hash(row["password"], password):
            errors["ret"] = "アカウント名またはパスワードが一致しません。"
            return render_template('auth/login.html', errors=errors, next_url=next_url)

        # sessionにアカウント名を保存
        session["name"] = row["id"] 

        if next_url and is_safe_url(next_url):
            return redirect(next_url)
        else:
            return redirect("/")
            
    return render_template('auth/login.html', next_url=next_url)

@auth_bp.route("/logout")
def logout():
    session.clear()
    return redirect("/")


# /auth/user/register
@auth_bp.route("/user/register", methods=["GET", "POST"])
def user_register():
    if request.method == "POST":
        errors = {}
        name = request.form["name"]
        password = request.form["password"]

        db = DatabaseManager()
        db.connect()

        # 重複チェック: ID(ユーザー名)で直接取得を試みる
        existing_user = db.fetch_one("t_users", name)
        
        if existing_user:
            db.disconnect()
            errors["name_ret"] = "※既に登録されているアカウント名です。"
            return render_template('auth/user_register.html', errors=errors)
        
        # データベース登録
        hashed_password = generate_password_hash(password)
        user_data = {
            "password": hashed_password
        }
        
        # doc_idを指定して保存するため action="set" を使用
        success = db.execute_query("t_users", user_data, doc_id=name, action="set")
        db.disconnect()

        if not success:
            errors["name_ret"] = "※登録に失敗しました。"
            return render_template('auth/user_register.html', errors=errors)

        session["name"] = name
        next_url = request.form.get("next")
        if next_url and is_safe_url(next_url):
            return redirect(next_url)
        else:
            return redirect("/")
        
    return render_template('auth/user_register.html')