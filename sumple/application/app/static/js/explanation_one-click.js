const oneclick_symbol=document.getElementById("oneclick-symbol")

$(document).ready(function() {

    function saveExplanationRecord() {
        const currentExplanationId = 7; 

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
            imgKey: "step1",
            text: "<p>ある日突然インターホンが鳴りました。<br>インターホンを見てみるといかにもセールスマンの見た目をした人がいました。</p>",
            btnText: "インターホン越しに応答"
        },
        {
            imgKey: "step2",
            text: "<p>応答すると「今、アンケートにご記入いただくとお礼としてswitch2をプレゼントさせていただきます」と言ってきました。</p>",
            btnText: "外に出て応答"
        },
        {
            imgKey: "step3",
            text: "<p>外に出てみると突然<br>「契約書」を見せてきて「契約が完了したのでお金を支払ってください」<br>と金銭を要求してきました</p>",
            btnText: "契約書を確認する"
        },
        {
            imgKey: "step4",
            text: "<p>外に出てみると突然<br>「契約書」を見せてきて「契約が完了したのでお金を支払ってください」<br>と金銭を要求してきました</p>",
            btnText: "払わないと拒否する"
        },
        {
            imgKey: "step5",
            text: "<p>拒否すると<br>「住所と名前は特定した。払わなければ法的措置を取るぞ！！！」と脅してきました。</p>",
            btnText: "怖いので支払う"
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

    function showFinal() {
        oneclick_symbol.textContent="arrow_forward_ios"
        // 最終画像の読み込み
        const finalImg = new Image();
        finalImg.src = imagePaths.bill1;
        
        $("#game-screen").fadeOut(300, function() {
            // レイアウトをblockに変更
            $(this).css({
                "display": "block",
                "opacity": "1"
            });
            
            const html = `
                <div class="final-text-container">
                    <p>このようにワンクリック詐欺では何もしていなくても「契約した」「未払い」と高額な金額を請求して来たり、個人情報を求めてきます。実際に下記の画像のようなものがあります。</p>
                    
                    <div class="final-images">
                        <img src="${imagePaths.bill1}" alt="請求画面例">
                    </div>

                    <div id="measure">
                        <h3><span class="material-symbols-outlined">shield</span> 対策として</h3>
                        <ol>
                            <li><span class="material-symbols-outlined">check_circle</span> 表示が出ても何もしない</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 個人情報は絶対に入力しない</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 電話、メール等で連絡しない</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 「未払い」「法的措置」は全部ウソ</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 変な画面はすぐに閉じる</li>
                            <li id="important">ワンクリック詐欺は「無視した人」には何もできません</li>
                        </ol>
                    </div>
                    
                    <div class="explanation_box">
                        <a href="${Detail_Url}" class="detail_explanation">用語解説</a>
                        <a href="${Back_Url}" class="select_explanation">選択画面へ</a>
                    </div>
                </div>`;
                
            $(this).html(html).hide().fadeIn(400, function(){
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