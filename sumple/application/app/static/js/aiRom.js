import { missionboard } from "./function_module.js";
import { showLockAlert } from "./function_module.js";

let checkScenario = $(".tab-text").text();


// サイドバーメニュー切り替え処理
$('.portal-sidebar .portal-nav-item').on('click', function(e) {
    e.preventDefault();
    if(checkScenario === 'AI情報漏洩'){
        const targetTab = $(this).data('target');
        // targetが設定されていないメニューは無視
        if (!targetTab) return;

        // アクティブ状態（青色背景）の切り替え
        $('.portal-sidebar .portal-nav-item').removeClass('portal-is-active');
        $(this).addClass('portal-is-active');

        
        $('.portal-main').empty();

        if (targetTab === 'software-ai') {
            
            const chatHtml = `
                <div id="portal-tab-software" class="portal-tab-content">
                    <div class="portal-chat-wrapper">
                        
                        <div class="portal-chat-history">
                            
                        </div>

                        <div class="portal-chat-input-area">
                            <div class="portal-chat-input-box">
                                <button class="portal-chat-btn-attach">
                                    <span class="material-symbols-outlined">attach_file</span>
                                </button>
                                <input type="text" class="send-mes" value="この素材で資料を作成してください。" readonly>
                                <button class="portal-chat-btn-send">
                                    <span class="material-symbols-outlined">send</span>
                                </button>
                            </div>
                            <div class="portal-chat-disclaimer">
                                AIは不完全な情報を生成する場合があります。重要なアクションの前に内容を確認してください。
                            </div>
                        </div>

                    </div>
                </div>
            `;

            // .portal-main の中身を一度空にしてから、chatHtml を挿入
            $('.portal-main').empty().append(chatHtml);
        }
        
        // ホームが選ばれた場合
        else if (targetTab === 'home') {

            const homeHtml = `
                <section class="portal-section">
                    <div class="portal-section-header">
                    <h2>重要なお知らせ</h2>
                    <a href="#" class="portal-link-all">すべて表示</a>
                    </div>
                    <div class="portal-notice-list">
                    <div class="portal-notice-item">
                        <span class="portal-badge portal-badge-danger">重要</span>
                        <div class="portal-text-content">
                        <h3>セキュリティソフト更新について</h3>
                        <p>新しいセキュリティ</p>
                        <time>2026/05/27・情報システム部</time>
                        </div>
                    </div>
                    <div class="portal-notice-item">
                        <span class="portal-badge portal-badge-info">障害</span>
                        <div class="portal-text-content">
                        <h3>VPN接続障害復旧のお知らせ</h3>
                        <p>発生しておりました</p>
                        <time>2026/05/24・インフラチーム</time>
                        </div>
                    </div>
                    </div>
                </section>

                <section class="portal-section">
                    <h2>今日の予定</h2>
                    <div class="portal-schedule-card">
                    <div class="portal-schedule-info">
                        <div class="portal-timeline-line"></div>
                        <div class="portal-details">
                        <time>16:00</time>
                        <h3>週次定例会議</h3>
                        <p>Conf Room A</p>
                        </div>
                    </div>
                    <button class="portal-btn-calendar">カレンダーを開く</button>
                    </div>
                </section>

                <section class="portal-section">
                    <h2>セキュリティ通知</h2>
                    <div class="portal-security-cards">
                    <div class="portal-card">
                        <h3>不審なメールに注意</h3>
                        <p>同業の他企業で送信元を偽ったメールによるマルウェア被害が...</p>
                    </div>
                    <div class="portal-card">
                        <h3>パスワード使い回し禁止</h3>
                        <p>一度使用したパスワードを他のサービスで使い...</p>
                    </div>
                    </div>
                </section>
                `;

            $('.portal-main').empty().append(homeHtml);
        }
    

    // --------------------------------------------------------
    // チャット送信ボタンの処理
    // --------------------------------------------------------
    $('.portal-main').on('click', '.portal-chat-btn-send', function() {
        const $history = $('.portal-chat-history');
        const $input = $('.send-mes');
        const messageText = $input.val();
        // console.log(messageText);
        

        // すでに送信済みの場合は何もしない
        if (!messageText) return; 

        
        $input.val('');
        $(this).prop('disabled', true);

        
        const timeText = $('.clock-text').length ? $('.clock-text').text() : '今日 09:30';

        // --------------------------------------------------------
        // ユーザーメッセージの表示
        // --------------------------------------------------------
        // 最初は display: none; で隠した状態で作る
        const userMsgHtml = `
            <div class="portal-chat-date" style="display: none;"><span>今日 ${timeText}</span></div>
            <div class="portal-chat-row portal-chat-user" style="display: none;">
                <div class="portal-chat-message">
                    <div class="portal-chat-name text-right">あなた</div>
                    <div class="portal-chat-bubble">${messageText}</div>
                </div>
                <div class="portal-chat-avatar">
                    <span class="material-symbols-outlined">person</span>
                </div>
            </div>
        `;

        // 履歴に追加してフェードイン
        const $userElements = $(userMsgHtml).appendTo($history);
        $userElements.fadeIn(500, function() {
            // 下へスクロール
            $history.animate({ scrollTop: $history[0].scrollHeight }, 300);
        });

        // --------------------------------------------------------
        // AIメッセージの表示
        // --------------------------------------------------------
        function appendAiMsg(contentHtml) {
            const aiMsgHtml = `
                <div class="portal-chat-row portal-chat-ai" style="display: none;">
                    <div class="portal-chat-avatar">
                        <span class="material-symbols-outlined">smart_toy</span>
                    </div>
                    <div class="portal-chat-message">
                        <div class="portal-chat-name">AIドキュメントエージェント</div>
                        <div class="portal-chat-bubble">
                            ${contentHtml}
                        </div>
                    </div>
                </div>
            `;
            const $aiElements = $(aiMsgHtml).appendTo($history);
            $aiElements.fadeIn(500, function() {
                $history.animate({ scrollTop: $history[0].scrollHeight }, 300);
            });
        }

        // --------------------------------------------------------
        // AIの返答を時間差で表示
        // --------------------------------------------------------
        
        // 3秒後
        setTimeout(function() {
            appendAiMsg('素材データのアップロードを確認しました。<br>いただいたテキストと画像を解析し、プレゼン資料の基本構成案を作成しています。少々お待ちください...');
        }, 3000);

        // 4.5秒後
        setTimeout(function() {
            appendAiMsg('構成案が完了しました。<br>現在、各スライドへのテキストの要約配置と、コーポレートデザインへの落とし込みを行っています...');
        }, 4500);

        // 6秒後
        setTimeout(function() {
            const finalMsg = `
                お待たせいたしました。資料のドラフト作成が完了しました。以下のファイルをご確認ください。<br>
                修正が必要な箇所や、追加したいスライドがあればお申し付けください。
                
                <div class="portal-chat-card" style="margin-top: 12px; cursor: pointer;">
                    <div class="portal-chat-card-header">
                        <div class="portal-chat-card-title">
                            <span class="material-symbols-outlined" style="color: #d83b01;">insert_chart</span>
                            <strong>生成完了</strong>
                        </div>
                    </div>
                    <div class="portal-chat-card-body">
                        <div>
                            <div class="portal-chat-card-app">2026年度_新規事業提案書.pptx</div>
                            <div class="portal-chat-card-sub">2.8 MB・PowerPoint プレゼンテーション</div>
                        </div>
                        <span class="portal-badge" style="background: #e0e7ff; color: #3730a3;">
                            <span class="material-symbols-outlined" style="font-size: 14px;">download</span>
                            DL
                        </span>
                    </div>
                </div>
            `;
            appendAiMsg(finalMsg);
        }, 6000);
    });
    }else{
        showLockAlert()
    }
});