const misconduct_symbol = document.getElementById("misconduct-symbol")
$(document).ready(function() {
    function saveExplanationRecord() {
        const currentExplanationId = 5; 

        fetch('/explanation/make_record', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ explanation_id: currentExplanationId })
        })
        .then(response => {
            // HTTPステータスが200番台以外の場合はエラー
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.status === 'guest') {
                // 未ログイン時
                console.log('お知らせ:', data.message);
            } else if (data.status === 'saved') {
                // 成功時
                console.log('実績保存:', data.message);
            } else if (data.error) {
                console.error('サーバーエラー:', data.error);
            }
        })
        .catch(error => {
            console.error('通信エラーまたは予期せぬエラー:', error);
        });
    }

    const storyData = [
        {
            imgKey: "Nosmile",
            text: "<p>ある日突然インターホンが鳴りました。<br>インターホンを見てみると業者のような人がいました。</p>",
            btnText: "インターホン越しに応答"
        },
        {
            imgKey: "Smile",
            text: "<p>応答すると<br>「水道メーターの検針・点検に来ました」<br>と言ってきました。</p>",
            btnText: "外に出て応答"
        },
        {
            imgKey: "Key_please",
            text: "<p>外に出てみると<br>「点検のため、家の中を確認する必要があります。作業中に出入りするので、家の鍵を預けていただきますか？」<br>と言ってきました</p>",
            btnText: "家の鍵を預ける"
        },
        {
            imgKey: "Chest",
            text: "<p>鍵を預けました。<br>業者は家の中を自由に出入りできるようになり<br>郵便物や書類、金庫、貴重品の場所など<br>あなたの家の情報が知られてしまいました。</p>",
            btnText: "解説へ"
        }
    ];

    let currentStep = 0;

    function updateUI() {
        if (currentStep < storyData.length) {
            const data = storyData[currentStep];
            const nextImgSrc = imagePaths[data.imgKey];

            // 画面全体をフェードアウト
            $("#game-screen").animate({ opacity: 0 }, 300, function() {
                
                // 新しい画像をプリロード（事前読み込み）する
                const tempImg = new Image();
                tempImg.src = nextImgSrc;

                // 画像の読み込みが完了してから中身を差し替える
                tempImg.onload = function() {
                    $("#main-image").attr("src", nextImgSrc);
                    $("#scenario-text").html(data.text);
                    $("#next-btn").text(data.btnText);

                    // すべての準備ができたらフェードイン
                    $("#game-screen").animate({ opacity: 1 }, 300);
                };
            });
        } else {
            showFinal();
        }
    }

    //解説画面lastScene
    function showFinal() {
        misconduct_symbol.textContent="arrow_forward_ios"
        $("#game-screen").fadeOut(400, function() {
            // 画面全体を最終解説レイアウトに差し替え
            const html = `
                <div class="final-text-container">
                    <p>水道業者に家の鍵を預けるのはおかしいと思いましたよね。<br>
                    しかし、スマホやパソコン、タブレットではアプリやソフトが必要のない権限を求めてくることがあります。</p>

                    <p style="margin-top:40px;">例えば：写真・ファイルへのアクセス、連絡先の取得、位置情報の取得、マイク・カメラの使用</p>

                    <p style="margin-top:80px;">・カレンダーアプリに位置情報が必要なのか<br>
                    ・メモ帳アプリに連絡先は必要なのか</p>

                    <div id="measure">
                        <h3><span class="material-symbols-outlined">shield</span> 対策として</h3>
                        <ol>
                            <li><span class="material-symbols-outlined">check_circle</span> 本当に必要な権限か考える</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 不要な権限は許可しない</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 提供元が信頼できるのか確認する</li>
                        </ol>
                    </div>

                    <div class="explanation_box">
                        <a href="${Detail_Url}" class="detail_explanation">用語解説</a>
                        <a href="${Back_Url}" class="select_explanation">選択画面へ</a>
                    </div>
                </div>`;

            // 既存のコンテナに流し込んで表示
            $("#game-screen").html(html).fadeIn(600, function(){
                saveExplanationRecord();
            });
        });
    }

    // 次へボタンのクリック時
    $(document).on("click", "#next-btn", function() {
        currentStep++;
        updateUI();
    });

    // 解説ボタンのクリック時
    $(document).on("click", "#box-label", function() {
        currentStep++;
        showFinal();
    });

    // リスタートボタンのクリック
    // $(document).on("click", "#restart-btn", function() {
    //     window.location.href = Back_Url;
    // });
});