// 入力フォームの要素を取得
const form = document.getElementById("register_form");
const nameInput = document.getElementById("register_name");
const passwordInput = document.getElementById("register_pw");
const confirmInput = document.getElementById("register_pw_confirm");
//　エラーメッセージ用のpタグを取得
const nameErrorEl = document.getElementById('name-client-error');
const passwordErrorEl = document.getElementById('pw-client-error');
const confirmErrorEl = document.getElementById('confirm-client-error');

// フォームの送信イベントを監視
form.addEventListener('submit', (event) => {

    // バリデーションの正規表現 
    // アカウント名用
    const name_invalidChars = /[^a-z0-9]/u;
    // パスワード用
    const hasUppercase = /[A-Z]/; // 大文字が1文字以上あるか
    const hasNumber = /[0-9]/;    // 数字が1文字以上あるか

    let hasError = false;

    // --- アカウント名チェック実行 ---
    const name = nameInput.value;
    let nameerrorMessage = '';
    if (name && name_invalidChars.test(name)) {
        nameerrorMessage = '※使用できない文字が含まれています。';
    }

    if (nameerrorMessage) {
        hasError = true; // エラーフラグ
        nameErrorEl.textContent = nameerrorMessage; 
        nameErrorEl.style.display = 'block';
    } else {
        nameErrorEl.style.display = 'none';
    }

    // パスワードチェック実行
    const password = passwordInput.value;
    let passwordErrorMessage = '';

    if (password && !hasUppercase.test(password)) {
        // パスワードが入力されていて、大文字が含まれていない場合
        passwordErrorMessage = '※大文字を少なくとも1文字使用してください。';
    } else if (password && !hasNumber.test(password)) {
        // パスワードが入力されていて、数字が含まれていない場合
        passwordErrorMessage = '※数字を少なくとも1文字使用してください。';
    }

    if (passwordErrorMessage) {
        hasError = true; // エラーフラグ
        passwordErrorEl.textContent = passwordErrorMessage; 
        passwordErrorEl.style.display = 'block';
    } else {
        passwordErrorEl.style.display = 'none';
    }

    // パスワード一致チェック実行 
    const confirmPassword = confirmInput.value;
    let confirmErrorMessage = '';

    // パスワードと確認用パスワードが異なればエラー
    if (password !== confirmPassword) {
        confirmErrorMessage = '※パスワードが一致しません。';
    }

    if (confirmErrorMessage) {
        hasError = true; // エラーフラグ
        confirmErrorEl.textContent = confirmErrorMessage;
        confirmErrorEl.style.display = 'block';
    } else {
        confirmErrorEl.style.display = 'none';
    }

    // エラーが1つでもあれば送信を中止
    if (hasError) {
        event.preventDefault(); 
    }
});