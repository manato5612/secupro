# ==========================================================
# Filename      : app/__init__.py
# Descriptions  : Application Factory
# ==========================================================
from flask import Flask, render_template,request

def create_app():
    # Flaskアプリケーションのインスタンスを作成
    # __name__をappパッケージのパスに設定
    app = Flask(__name__)
    # socketio.init_app(app)
    # config.pyから設定を読み込む
    app.config.from_object('config.Config')

    # --- Blueprintの登録 ---


    from .views import auth,experience,explanation

    app.register_blueprint(experience.experience_bp)
    app.register_blueprint(explanation.explanation_bp)
    app.register_blueprint(auth.auth_bp)

    # --- トップページのルートをここで定義 ---
    @app.route('/')
    def index():
        # name = request.cookies.get('name')

        return render_template('index.html')

    @app.route('/landing')
    def landing():
        return render_template('landing.html')
    
    return app