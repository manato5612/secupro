const eaves_symbol = document.getElementById("eaves_symbol")

$(document).ready(function() {

    const type = $(this).data("type");

    function saveExplanationRecord() {
        const currentExplanationId = 4; 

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
                // 成功時の通知
                console.log('実績保存:', data.message);
            } else if (data.error) {
                console.error('サーバーエラー:', data.error);
            }
        })
        .catch(error => {
            console.error('通信エラーまたは予期せぬエラー:', error);
        });
    }

    $(document).on("click", ".choice-btn", function() {
            const type = $(this).data("type");

            if (type === "hagaki") {
                starthagakiAnimation();
            } else {
                starthuutouAnimation()
            }
    });

    $(document).on("click", ".next-hagaki-scene-btn", function() {
        goTohagakiScene();
    });
    $(document).on("click", ".next-huutou-scene-btn", function() {
        goTohuutouScene();
    });
    $(document).on("click", ".last-scene-btn", function() {
        lastScene();
    });

    // 解説ボタンのクリック時
    $(document).on("click", "#box-label", function() {
        lastScene();
    });

    //はがきをポストに投函
    function starthagakiAnimation() {
        // 最初の画面をフェードアウト
        $("#game-screen").fadeOut(400, function() {
            // アニメーション画面を表示
            $("#animation-screen").fadeIn(400, function() {
                // はがきをポストへ移動させる
                $("#moving-postcard").animate({
                    left: "60%", 
                    opacity: 0
                }, 1500, function() {
                    // 移動完了後、少し待って配達員がはがきを見ている画面へ
                    setTimeout(goToDelivery_hagaki_Scene, 500);
                });
            });
        });
    }

    //封筒をポストに投函
    function starthuutouAnimation() {
        // 選択画面をフェードアウト
        $("#game-screen").fadeOut(400, function() {
            
            // アニメーション画面に「開いた封筒」をセットして表示
            $("#moving-postcard").attr("src", imagePaths.open_huutou).css({
                "left": "10%",
                "opacity": "1"
            });
            
            $("#animation-screen").fadeIn(400, function() {
                // 0.8秒待ってから「閉じている封筒」に差し替え
                setTimeout(function() {
                    $("#moving-postcard").fadeOut(200, function() {
                        $(this).attr("src", imagePaths.close_huutou).fadeIn(200, function() {
                            
                            // 差し替え完了後、ポストへ移動
                            $(this).delay(300).animate({
                                left: "60%",
                                opacity: 0
                            }, 1500, function() {
                                // 移動完了後に配達シーンへ（共通）
                                setTimeout(goToDelivery_huutou_Scene, 500);
                            });
                        });
                    });
                }, 800);
            });
        });
    }

    //配達員がはがきを盗み見る
    function goToDelivery_hagaki_Scene() {
        $("#animation-screen").fadeOut(400, function() {
            const html = `
                <div class="visual-area">
                    <div class="image-container"><img src="${imagePaths.hagaki_see}" alt="配達員が盗み見ている様子"></div>
                    <button class="next-hagaki-scene-btn" id="to-final-btn">その後</button>
                </div>
                <div class="text-box">
                    <a href="#" id="box-label">解説を読む</a>
                    <div id="scenario-text">
                        <p>Aさんは「はがき」をそのままポストに投函しました。
                        「はがき」はいくつかの郵便局を通って運ばれていきます。
                        その途中、配達員がこっそりと「はがき」の中身を盗み見ていました。
                        配達員は「はがき」を盗むことも破ることもせず、中身を読んだだけで、何事もなかったように配達しました。</p>
                    </div>
                </div>`;
            
            $("#delivery-screen").html(html).fadeIn(500);
        });
    }

    //配達員が封筒を見る
    function goToDelivery_huutou_Scene() {
        $("#animation-screen").fadeOut(400, function() {
            const html = `
                <div class="visual-area">
                    <div class="image-container"><img src="${imagePaths.huutou_see}" alt="配達員が盗み見ている様子"></div>
                    <button class="next-huutou-scene-btn" id="to-final-btn">その後</button>
                </div>
                <div class="text-box">
                    <a href="#" id="box-label">解説を読む</a>
                    <div id="scenario-text">
                        <p>Aさんは「はがき」を封筒に封入してポストに投函しました。
                        「はがき」はいくつもの郵便局を通って運ばれていきます。
                        その途中、配達員がこっそりと「はがき」の中身を盗み見ようとしました。
                        しかし、「はがき」は封筒に封入されていたため、中身を見られることはありませんでした。</p>
                    </div>
                </div>`;
            
            $("#delivery-screen").html(html).fadeIn(500);
        });
    }

    //Bさんの元へはがきが届く
    function goTohagakiScene() {
        $("#delivery-screen").fadeOut(400, function() {
            const html = `
                <div class="visual-area">
                    <div class="image-container"><img src="${imagePaths.hagaki_have}" alt="はがきを持つB"></div>
                    <button class="last-scene-btn" id="to-final-btn">解説へ</button>
                </div>
                <div class="text-box">
                    <a href="#" id="box-label">解説を読む</a>
                    <div id="scenario-text">
                        <p>その後、「はがき」はBさんの元へ届きました。
                        しかし、AさんとBさんは配達員に「はがき」の内容を読まれていることには気づきませんでした。</p>
                    </div>
                </div>`;
            
            $("#B-screen").html(html).fadeIn(500);
        });
    }


    //Bさんの元へ封筒が届く
    function goTohuutouScene() {
        $("#delivery-screen").fadeOut(400, function() {
            const html = `
                <div class="visual-area">
                    <div class="image-container"><img src="${imagePaths.huutou_have}" alt="はがきを持つB"></div>
                    <button class="last-scene-btn" id="to-final-btn">解説へ</button>
                </div>
                <div class="text-box">
                    <a href="#" id="box-label">解説を読む</a>
                    <div id="scenario-text">
                        <p>その後、「はがき」は無事にBさんの元へ届きました。
                        封筒に封入していたため中身を見られることはありませんでした。</p>
                    </div>
                </div>`;
            
            $("#B-screen").html(html).fadeIn(500);
        });
    }

    //解説画面lastScene
    function lastScene() {
        $(".main-content:visible").fadeOut(400, function() {
            // 画面全体を最終解説レイアウトに差し替え
            eaves_symbol.textContent="arrow_forward_ios";
            
            const html = `
                <div class="final-text-container">
                    <p>はがきで送ると、第三者に内容を読まれてしまう可能性があります。<br>
                    インターネットの通信も同じで、暗号化されていない通信は、はがきのように中身が見える状態でネット上を流れています。<br>
                    そのため、ログインIDやパスワード、個人情報、メッセージ内容などが<br>通信の途中で第三者に盗み見られてしまう危険性があります。<br>
                    これが、通信を暗号化しないことの危険性です！！！</p>

                    <p style="margin-top:40px;">はがきの中身を見られないために封筒に封入する必要があります。<br>
                    ネットではこの封筒に封入することが<strong>暗号化</strong>にあたります。</p>

                    <div id="measure">
                        <h3><span class="material-symbols-outlined">shield</span> 対策として</h3>
                        <ol>
                            <li><span class="material-symbols-outlined">check_circle</span> HTTPS（鍵マーク）のあるサイトを使う</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 公共Wi-Fi接続時は重要な操作をしない</li>
                            <li><span class="material-symbols-outlined">check_circle</span> 暗号化されていないサイトでIDやパスワードを入力しない</li>   
                        </ol>
                    </div>

                    <div class="explanation_box">
                        <a href="${Detail_Url}" class="detail_explanation">用語解説</a>
                        <a href="${Back_Url}" class="select_explanation">選択画面へ</a>
                    </div>
                </div>`;

            // last-screenに流し込んで表示
            $("#last-screen").html(html).fadeIn(600, function(){
                saveExplanationRecord();
            });
        });
    };
});