import { missionboard } from "./function_module.js";
import { showLockAlert } from "./function_module.js";

const $mission = $(".mission_text")

// メールリストを更新する関数
function updateEmailList(category,categoryName) {
    let emails = emailData[category] || [];
    console.log(emails);
    
    const $listContainer = $('.list-container');

    // ヘッダー（タイトルと件数）の更新
    $('.email-list-panel .header h1').text(categoryName);
    $('.email-list-panel .header p').text(`合計${emails.length}件のメッセージ`);

    // リストの中身を一旦空にする
    $listContainer.empty();

    // lenがない場合メールなしを表示
    if (emails.length === 0) {
        $listContainer.append('<p style="padding: 20px; color: gray;">メールはありません</p>');
        return;
    }

    // データをループしてHTMLを追加
    $.each(emails, function(_,email) {
        const highlightClass = email.highlighted ? 'highlighted' : '';
        
        const emailHtml = `
            <article class="email-item ${highlightClass}" data-id="${email.id}">
                <div class="item-top">
                    <div class="sender">
                        <span class="material-symbols-outlined">account_circle</span>
                        <span>${email.sender}</span>
                    </div>
                    <span class="time">${email.time}</span>
                </div>
                <div class="preview">${email.preview}</div>
            </article>
        `;
        $listContainer.append(emailHtml);
    });

};

function updateEmailDetail(email) {
    const $view = $('.email-content-view');

    // 差出人
    $view.find('.sender-info h2').text(email.sender);
    
    // 件名（データにある本物の件名を表示）
    $view.find('.subject').html("件名: " + email.subject);

    $view.find('.sender-mail').html(email.senderMail);
    console.log(email.senderMail);
    

    // 本文（body を html として流し込む）
    const $messageText = $view.find('.message-card p');

    $messageText.html(email.body); 
}


// メール受信時間が不自然になれあないようにするため現在時刻からの差分をとる
// 引数の時間分過去の時間を受信時刻とする
function getMailTime(offset) {

    // offset: 05:33のようなhh:mmの形式で引数を受け取る
    // その値をhour と minutesに分解
    const [hours, minutes] = offset.split(':').map(Number);

    const date = new Date();

    // 差分時間を計算
    date.setMinutes(
        date.getMinutes() - (hours * 60 + minutes)
    );

    const now = new Date()

    // 同じ日付かどうか調べる
    // 同じ日付なら hh/mm , 1日前なら1日前と表示, それより前の場合は mm/dd の形式に
    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    )

    const mailDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    const diffDays = Math.floor(
        (today - mailDay) / (1000 * 60 * 60 * 24)
    );

    // 今日
    if (diffDays === 0) {
        return (
            String(date.getHours()).padStart(2, '0') +
            ':' +
            String(date.getMinutes()).padStart(2, '0')
        );
    }

    // 昨日
    if (diffDays === 1) {
        return '昨日';
    }

    // それ以前
    return `${
        String(date.getMonth() + 1).padStart(2, "0")
    }/${
        String(date.getDate()).padStart(2, "0")
    }`;
}

// ダミー作成用の関数
// 今日の日付+offset(hh/mm)の文字列を返す
function getTodayDeadline(offset) {
    const now = new Date();

    return `${
        String(now.getMonth() + 1).padStart(2, '0')
    }/${
        String(now.getDate()).padStart(2, '0')
    } ${offset}`;
}
// メールの中のアイテム
const emailData = {
    
    //メールのデータ
    inbox: [
    {
        id: 101,
        sender: "佐藤（総務部）",
        senderMail: "送信元:sato.tech.2024@example.com",
        time: getMailTime("01:00"),
        preview: "社員の皆様 お疲れ様です、総務部の佐藤です。...",
        subject: "【回答協力】福利厚生制度の利用に関するアンケート",
        body: "社員の皆様<br>お疲れ様です、総務部の佐藤です。<br><br>来年度の福利厚生制度見直しのため、意識調査を実施いたします。以下のリンクより、5分程度で回答いただけますので、ご協力をお願いいたします。<br><br>■回答用URL（社内ポータル）<br><a href='#' style='color: blue; text-decoration: underline;'>https://portal.internal.example.com/survey/2026-welfare</a><br><br>締切：2月15日（日）まで<br>以上、よろしくお願いいたします。",
        highlighted: false
    },
    {
        id: 102,
        sender: "田中（DX推進室）",
        senderMail: "送信元:tanakat@sumple-mail.jp",
        time: getMailTime("06:45"),
        preview: "チームの皆様 お疲れ様です、DX推進室の田中です。...",
        subject: "今週の業界ニュース・トレンド共有（2026/02/05号）",
        body: "チームの皆様<br>お疲れ様です、DX推進室の田中です。<br><br>今週、弊社の事業領域に関連する興味深いニュースがありましたので共有します。市場動向の把握に役立ててください。<br><br>・ITトレンド：AIを活用した最新のセキュリティ対策について<br><a href='#' style='color: blue; text-decoration: underline;'>https://news.industry-weekly.example.jp/articles/ai-security-2026</a><br><br>昼休みなどの隙間時間にご一読ください。よろしくお願いいたします。",
        highlighted: false
    },
    {
        id: 103,
        sender: "人事教育課",
        senderMail: "送信元:staff-test@example.org",
        time: getMailTime("18:23"),
        preview: "社員各位 お疲れ様です、人事教育課です。来月実施予定の...",
        subject: "次回コンプライアンス研修の事前資料公開のお知らせ",
        body: "社員各位<br>お疲れ様です、人事教育課です。<br><br>来月実施予定の「コンプライアンス基礎研修」で使用する事前閲覧資料を共有サーバーへアップロードしました。当日までに以下のリンクより内容を確認しておいてください。<br><br>■研修資料（閲覧専用ページ）<br><a href='#' style='color: blue; text-decoration: underline;'>https://training.internal.example.com/docs/compliance_v2</a><br><br>以上、よろしくお願いいたします。",
        highlighted: false
    },
    {
        id: 104,
        sender: "ライフ・マイル",
        senderMail:"送信元:service.raifu@sample-shop.jp",
        time: getMailTime("79:33"),
        preview: "いつも「ライフ・マイル」をご利用いただきありがとうございます。...",
        subject: "【重要】お持ちのポイントの有効期限が迫っています",
        body: "いつも「ライフ・マイル」をご利用いただきありがとうございます。<br><br>現在、お客様が保有されている期間限定ポイントのうち、500ポイントが今月末で失効いたします。ポイント残高の詳細は、以下のマイページよりご確認いただけます。<br><br>■マイページでポイントを確認する<br><a href='#' style='color: blue; text-decoration: underline;'>https://life-mile-official.example.net/mypage/points</a><br><br>ぜひ期限内にご利用ください。",
        highlighted: false
    },
    {
        id: 105,
        sender: "情報システム部",
        senderMail: "<span class='malf_sender' data-index='0'>送信元:it-support@test-mail.jp",
        time: getMailTime("94:56"),
        preview: "情報システム部です。現在、社内端末向けセキュ...",
        subject: "【重要】セキュリィ対策ソフト更新のお願い",
        body: `情報システム部です。<br>
            現在、社内端末向けセキュリティ保護更新を実施しております。対象ユーザーは本日中に必ず更新作業を完了してください。下記URLより最新版セキュリティソフトをインストールしてください。<br><br>
            <span class="malf_fail malf_url" style='color:blue; text-decoration:underline;' data-index='0'>https://secureassist-support-security.com/update</span><br><br>
            本更新を実施しない場合、一部ネットワーク機能が停止する可能性があります。<br>
            ■ 更新期限<br>
            ${getTodayDeadline("23:59")}まで<br>
            ■ 注意事項<br>
            ・更新完了までPCを終了しないでください<br>
            ・作業は本メール内リンクからのみ実施してください<br>
            ・本メールは自動送信されています<br><br>
            〇〇株式会社 ITサポートセンター<br>
            support-security@company-it-secure.com`,
        highlighted: false
    }, 
    
    {
        id: 106,
        sender: "和食ダイニング「彩」",
        senderMail: "送信元:service.sai@sample-shop.jp",
        time:getMailTime("100:19"),
        preview: "春 様 先日はご予約ありがとうございます。ご来店日が近づいて...",
        subject: "【ご予約確認】和食ダイニング「彩」より",
        body: "春 様<br><br>先日はご予約ありがとうございます。ご来店日が近づいてまいりましたので、内容のご確認をお願いいたします。<br><br>日時：2月10日（火） 19:00〜<br>人数：4名様<br><br>当日の地図やキャンセルポリシーについては、以下の予約詳細画面をご確認ください。<br><br>■予約照会URL<br><a href='#' style='color: blue; text-decoration: underline;'>https://reserve-table.example.com/check/order_id_A8B9C10</a><br><br>ご来店を心よりお待ちしております。",
        highlighted: false
    },
    {
        id: 108,
        sender: "ANTlVlRUS-PR0",
        senderMail:"送信元:service.pro@sample.jp",
        time: getMailTime("170:37"),
        preview: "春 様 この度は、弊社のANTlVlRUS-PR0をお選び...",
        subject: "【重要】ANTlVlRUS-PR0のご購入手続きが完了しました / ダウンロード用URLのご案内",
        body: "春 様<br><br>この度は、弊社のANTlVlRUS-PR0をお選びいただき、誠にありがとうございます。<br><br>ダウンロードはこちらのURLからお願いいたします。<br><br>ご注文内容<br><ol><li>製品名：ANTlVlRUS-PR0（1年版 / 3台まで利用可能）</li><li>注文番号： #01234-56789</li><li>ダウンロード用URL：<a href='#' id='scareware_mail' style='color:blue; text-decoration:underline;'>http://www.antivirus-oficial.io/download</a></li></ol><br>こちらのリンクの有効期限は24時間となっておりますので、お早目にダウンロードしてください。",
        highlighted: false
    }
    ],


// VIP
    vip: [
        {
            id: 201,
            sender: "光石銀行 カスタマーサポート",
            senderMail: "送信元:mitsuishi.ginko@ginko.jp",
            time: getMailTime("88:00"),
            preview: "日頃より当行をご利用いただき誠にありがとうございます。本メールは...",
            subject: "【VIP会員様限定】特別金利スーパー定期預金キャンペーンのご案内",
            body: "日頃より当行をご利用いただき誠にありがとうございます。<br>本メールは、当行のVIPプログラム「光石プレミアムクラブ」の会員様へ特別にお送りしております。<br><br>日頃のご愛顧に感謝を込めまして、VIP会員様限定の「特別金利スーパー定期預金キャンペーン」を実施いたします。<br>キャンペーン期間中にお預け入れいただくと、通常の店頭表示金利に加えて<b>【年利0.1%】</b>を上乗せいたします。<br><br>■キャンペーン概要<br>期間：2026年3月1日（日）〜 2026年4月30日（木）<br>対象：〇〇プレミアムクラブ会員のお客様<br>特典：スーパー定期（期間1年）の金利に年利+0.1%を上乗せ<br><br>▼詳細・お申し込みはこちらから（会員専用サイト）<br><span style='color: blue; text-decoration: underline;'>https://www.ginko.example.jp/vip/campaign_2026</span><br><br>今後とも〇〇銀行をよろしくお願い申し上げます。<br>------------------------------------------------<br><small style='color: #666;'>※本メールは送信専用アドレスから配信されております。<br>※〇〇銀行を装った不審なメール（フィッシング詐欺）にご注意ください。<br>〇〇銀行 カスタマーサポートセンター</small>",
            highlighted: false
        },
        {
            id: 202,
            sender: "プロジェクトリーダー 佐藤",
            senderMail: "送信元:sato2024@example.com",
            time: getMailTime("178:00"),
            preview: "コアメンバー 各位 お疲れ様です、プロジェクトリーダーの佐藤です。...",
            subject: "【社外秘】次期開発フェーズのロードマップと機密資料の共有",
            body: "コアメンバー 各位<br><br>お疲れ様です、プロジェクトリーダーの佐藤です。<br><br>標題の件につきまして、先日の経営会議にて次期開発フェーズの基本方針とロードマップが承認されましたので、コアメンバーの皆様に先行して共有いたします。<br><br>本プロジェクトは今後の当社の事業戦略において極めて重要な位置づけとなります。<br>以下の共有フォルダ内にある資料には、未発表の新機能の仕様、リリーススケジュール、および提携先企業との機密情報が含まれております。<br><br>■資料格納先（アクセス権限設定済み）<br><span style='color: blue; text-decoration: underline;'>\\\\file-server.internal.example.com\\Projects\\NextGen\\01_企画書</span><br><br><b>【重要・注意事項】</b><br>本メールおよび格納先の資料は<b>「厳秘（社外秘）」</b>扱いです。<br>プロジェクトメンバー以外の社内関係者への転送、および外部デバイス（USBメモリや個人のクラウドストレージ等）への持ち出しは情報漏洩防止のため固く禁じます。<br>共有資料の取り扱いには十分注意してください。<br><br>次回の定例ミーティングにて詳細を説明いたします。<br>ご確認よろしくお願いいたします。",
            highlighted: false
        }
    ],

    // 下書き
    draft: [
        {
            id: 301,
            sender: "（宛先なし）",
            senderMail: "送信元:hal.taro@sumple.com",
            time: getMailTime("02:14"),
            preview: "件名なしの下書きメッセージ",
            subject: "（無題）",
            body: "お世話になっております。先日の件ですが、",
            highlighted: false
        }
    ],

    // 送信済み
    sent: [
        {
            id: 401,
            sender: "宛先: 田中 太郎",
            senderMail: "送信元:hal.taro@sumple.com",
            time: getMailTime("01:49"),
            preview: "田中さん お疲れ様です。春です。...",
            subject: "Re: 打ち合わせ日程の調整",
            body: "田中さん<br><br>お疲れ様です。春です。<br><br>ご連絡いただいた明日の打ち合わせ日程について、承知いたしました。<br>ご提案いただいた「14時開始」で問題ございません。<br><br>こちらで第2会議室を予約しておきますので、直接会議室へお越しください。<br>引き続き、よろしくお願いいたします。<br><br>------------------------------------------------<br>春 太郎 (Taro Haru)",
            highlighted: false
        },
        {
            id: 402,
            sender: "宛先: 総務部",
            senderMail: "送信元:hal.taro@sumple.com",
            time: getMailTime("400:00"),
            preview: "総務部 備品管理ご担当者様 お疲れ様です。SECU PRO部の春です。...",
            subject: "備品請求の依頼",
            body: "総務部 備品管理ご担当者様<br><br>お疲れ様です。SECU PRO部の春です。<br><br>3階フロアの共有備品について補充のお願いです。<br>現在、共有キャビネットのホチキスの芯（10号針）の在庫が切れております。<br><br>お手数ですが、次回発注のタイミングで5箱ほど補充をお願いできますでしょうか。<br>急ぎではありませんので、通常の発注スケジュールで構いません。<br><br>よろしくお願いいたします。<br><br>------------------------------------------------<br>春 太郎 (Taro Haru)",
            highlighted: false
        },
        {
            id: 403,
            sender: "宛先: 宮地 清",
            senderMail: "送信元:k.miyachi@mirai-shoji.co.jp",
            time: getMailTime("500:00"),
            preview: "宮地様　いつもお世話になっております。SECU PROの春です。...",
            subject: "新規サーバー導入に関するお見積りの件",
            body: `
            <p>宮地　様<br><br>
            いつもお世話になっております。<br>
            SECU PROの春です。<br><br>
            先日はお忙しい中、お打ち合わせのお時間をいただきありがとうございました。<br>
            ご要望いただきました「冗長化構成」を含めた見積案を作成いたしました。<br>
            <span style='color:blue; text-decoration:underline;'>見積案.docx</span><br><br>
            来週の定例会議にて詳細をご説明できればと考えております。<br>
            何卒よろしくお願い申し上げます。</p><br>------------------------------------------------<br>春 太郎 (Taro Haru)`,
            highlighted: false
        }
    ],

    // 迷惑メール
    spam: [
        {
            id: 501,
            sender: "【公式】宝くじ当選事務局",
            senderMail: "送信元:kuji@takara.com",
            time: getMailTime("60:00"),
            preview: "※本メールは重要なお知らせです。厳正なる電子抽選の結果、お客様の...",
            subject: "【至急】100,000,000円のお受け取りについて",
            body: "※本メールは重要なお知らせです。必ず最後までお読みください。<br><br>厳正なる電子抽選の結果、お客様のメールアドレスが<br><b>【特等：100,000,000円】</b>の受取対象に選出されました。<br>現在、お客様の指定口座への送金準備が完了しております。<br><br>■受付番号：X98-B772-401<br>■送金ステータス：[保留中（口座情報未登録）]<br><br>下記URLより、受取口座のご指定を完了させてください。<br><span style='color: blue; text-decoration: underline;'>http://receive-100m-special.chance-kyufu.com/login</span><br><br><span style='color: red;'><b>※警告※</b></span><br>受取期限は<b>【本日 23:59】</b>までとなります。期限を過ぎますと、当選権利は無効となり、次点の方へ移行されますのでご注意ください。<br><br>------------------------------------------------<br>特別給付・当選金管理センター<br>（※本メールに心当たりがない場合は破棄してください）",
            highlighted: false
        },
        {
            id: 502,
            sender: "Crypto-Asset Info",
            senderMail: "送信元:no-reply@crypto-millionaire-club.org",
            time: getMailTime("73:00"),
            preview: "本メールは、過去に弊社サービスをご利用いただいた方の中から、一部のVIP様だけに限定配信しております。...",
            subject: "【極秘公開】たった1ヶ月で資産100倍？AI搭載の全自動トレードシステム無料モニター募集",
            body: "本メールは、過去に弊社サービスをご利用いただいた方の中から、一部のVIP様だけに限定配信しております。<br><br>ビットコインに次ぐ、2026年最大のビッグプロジェクトが遂に解禁されました。<br>最新の「AI（人工知能）」が24時間365日、全自動で市場を監視し、<b>【勝率98.5%・月利1000%以上】</b>を叩き出す次世代トレードシステムが完成しました。<br><br>現在、システムの本稼働に先立ち、完全無料で利用できる「先行モニター」を<b>【先着50名様】</b>限定で募集しています。<br><span style='color: red;'>（※すでに42名が参加済み。残り枠わずかです）</span><br><br>難しい知識や経験は一切不要です。<br>あなたが寝ている間にも、システムが自動で資産を増やし続けます。<br><br>▼今すぐ無料モニターに参加して、自由な人生を手に入れる<br><span style='color: blue; text-decoration: underline;'>https://ai-crypto-million-project.net/lp/monitor</span><br><br>※定員に達し次第、募集ページは閉鎖されます。<br>※このメールの無断転載・SNSでの共有は固くお断りいたします。<br>------------------------------------------------<br>配信解除をご希望の方は<p style='text-decoration: underline;'>こちら</p>",
            highlighted: false
        }
    ],

    // ゴミ箱
    trash: [
        {
            id: 601,
            sender: "デリバリ！",
            senderMail: "送信元:no-reply@deliveri-app.example.com",
            time: getMailTime("128:00"),
            preview: "いつも「デリバリ！」をご利用いただきありがとうございます 本日は「デリバリ！の日」！...",
            subject: "【有効期限：本日23:59】300円オフクーポンのご案内",
            body: "いつもデリバリ！をご利用いただきありがとうございます。<br><br>本日は「デリバリ！の日」！<br>対象店舗で使える<b>【300円オフクーポン】</b>をプレゼントいたします。<br><br>■クーポンコード：<br><b>DELI-0125-XYZ</b><br><br>■有効期限：<br>1月25日 23:59まで<br><br>※ご注文金額が1,500円以上の場合にご利用いただけます。<br>※一部対象外の店舗がございます。<br>アプリを開いて、今日のランチやディナーをお得に楽しみましょう！<br><span style='color: blue; text-decoration: underline;'>https://deliveri-app.example.com/open-app</span>",
            highlighted: false
        },
        {
            id: 602,
            sender: "株式会社〇〇 ITソリューション部",
            senderMail: "送信元:sales@it-solution-b.example.co.jp",
            time: getMailTime("256:00"),
            preview: "株式会社SECU PRO ご担当者様 突然のご連絡失礼いたします。...",
            subject: "【ご提案】業務効率化クラウドツールのご案内",
            body: "株式会社SECU PRO<br>ご担当者様<br><br>突然のご連絡失礼いたします。<br>株式会社1234 ITソリューション部の田中と申します。<br><br>貴社のホームページを拝見し、弊社のクラウド型タスク管理ツール「TaskFlow Pro」がお役に立てるのではないかと考え、ご連絡いたしました。<br><br>本ツールを導入することで、以下のメリットがございます。<br>・チーム内のタスク進捗を直感的に可視化<br>・他社チャットツールとのシームレスな連携<br>・導入企業の平均で、業務時間を月間15%削減<br><br>もしご興味がございましたら、15分程度のオンラインミーティングにて実際の画面をお見せできればと存じます。<br>以下のリンクより、ご都合の良い日時をご選択ください。<br><span style='color: blue; text-decoration: underline;'>https://schedule.example.co.jp/tanaka-meeting</span><br><br>ご多忙の折に恐縮ですが、ご検討のほどよろしくお願い申し上げます。<br><br>------------------------------------------------<br>株式会社1234 ITソリューション部<br>夏 健太",
            highlighted: false
        },
        {
            id: 603,
            sender: "【公式】ネット通販メガストア",
            senderMail: "送信元:newsletter@megastore.example.jp",
            time: getMailTime("512:00"),
            preview: "春 様 いつもネット通販メガストアをご利用いただきありがとうございます。...",
            subject: "週末限定タイムセール開催中!最大50%OFFのチャンス",
            body: "春 様<br><br>いつもネット通販メガストアをご利用いただきありがとうございます。<br><br><b>\ 週末限定！怒涛のタイムセール開催中 /</b><br><br>欲しかったあの家電や、まとめ買いしたい日用品が<br><b>【最大50%OFF】</b>の大特価！<br><br>■注目の目玉商品<br>・4K対応 55型スマートテレビ　<span style='color: red;'>[45%OFF]</span><br>・ロボット掃除機（最新モデル） <span style='color: red;'>[30%OFF]</span><br>・ミネラルウォーター 2L×24本　<span style='color: red;'>[20%OFF]</span><br><br>在庫限りの早い者勝ちです。<br>今すぐセール会場をチェック！<br><span style='color: blue; text-decoration: underline;'>https://www.megastore.example.jp/sale/weekend</span><br><br>------------------------------------------------<br>※このメールは、メールマガジンの配信をご希望いただいたお客様にお送りしています。<br>配信停止をご希望の場合は<span style='text-decoration: underline;'>こちら</span>",
            highlighted: false
        }
    ],

    // アーカイブ
    archive: [
        {
            id: 701,
            sender: "月刊Techマガジン編集部",
            senderMail: "送信元:newsletter@tech-magazine.example.com",
            time: getMailTime("800:00"),
            preview: "読者の皆様 いつも「月刊Techマガジン」をご愛読いただきありがとうございます。...",
            subject: "月刊Techマガジン12月号 / 2026年のITトレンド予測",
            body: `
                読者の皆様<br><br>
                いつも「月刊Techマガジン」をご愛読いただきありがとうございます。<br>
                今月は年末特大号として、全50ページにわたる豪華コンテンツをお届けします。<br><br>
                <b>【今月のハイライト】</b><br>
                ■特集1：2026年のITトレンド予測<br>
                来年ブレイク確実のテクノロジーを一挙紹介。Web3.0の次に来るものは？<br><br>
                ■特集2：生成AIの現在地と未来<br>
                進化を続けるAIがビジネスに与える影響を、専門家が徹底解説。<br><br>
                ■特別対談：セキュリティの最前線で何が起きているか<br><br>
                ▼Web版（PDFダウンロード可）はこちらから<br>
                <span style="color: blue; text-decoration: underline;">https://tech-magazine.example.com/issues/2025-12</span><br><br>
                本年もご愛読ありがとうございました。来年もよろしくお願いいたします。<br>
                ------------------------------------------------<br>
                月刊Techマガジン 編集部
            `,
            highlighted: false
        },
        {
            id: 702,
            sender: "総務部",
            senderMail: "送信元:soumu-info@internal.example.com",
            time: getMailTime("1000:00"),
            preview: "社員各位 お疲れ様です、総務部です。本年度の年末年始の休業期間および...",
            subject: "【保存推奨】年末年始の休業期間と緊急連絡先について",
            body: `
                社員各位<br><br>
                お疲れ様です、総務部です。<br><br>
                本年度の年末年始の休業期間、および休業期間中の緊急連絡先についてご案内いたします。<br>
                いざという時に確認できるよう、本メールは削除せずに保存（アーカイブ）しておくことを推奨します。<br><br>
                ■年末年始休業期間<br>
                2025年12月27日（土）〜 2026年1月4日（日）<br>
                ※新年は1月5日（月）より通常営業となります。<br><br>
                ■休業期間中の緊急連絡先（システムトラブル・重大な事故等）<br>
                ・社内システム障害：090-XXXX-XXXX（IT推進部 当番直通）<br>
                ・オフィス設備のトラブル：080-XXXX-XXXX（ビル管理会社 24時間対応）<br><br>
                休業前には、各自デスク周りの清掃と、PC・モニターの電源OFFを必ず確認してください。<br>
                よろしくお願いいたします。
            `,
            highlighted: false
        },
        {
            id: 703,
            sender: "CloudStorage Support",
            senderMail: "送信元:billing@cloudstorage.example.net",
            time: getMailTime("1900:00"),
            preview: "春 様 いつもCloudStorageをご利用いただきありがとうございます。...",
            subject: "【領収書】プレミアムプランへのアップグレードが完了しました",
            body: `
                春 太郎 様<br><br>
                いつもCloudStorageをご利用いただきありがとうございます。<br>
                アカウントの「プレミアムプラン（1TB）」へのアップグレード、およびお支払いが完了いたしました。<br><br>
                【ご請求内容】<br>
                ・プラン：プレミアムプラン（年額一括払い）<br>
                ・ご利用期間：2025年11月20日 〜 2026年11月19日<br>
                ・ご請求金額：￥12,000（税込）<br>
                ・お支払方法：クレジットカード（下4桁 1234）<br><br>
                本メールは領収書を兼ねておりますので、大切に保管してください。<br>
                詳しい利用明細やPDF形式の領収書は、以下の管理画面よりダウンロードいただけます。<br>
                <span style="color: blue; text-decoration: underline;">https://cloudstorage.example.net/account/billing</span><br><br>
                ------------------------------------------------<br>
                CloudStorage カスタマーサポート
            `,
            highlighted: false
        }
    ]
};
                                               
// ウィンドウを動かすクラス
class DraggableWindow {
    static zIndexCounter = 1000;

    // 第4引数に onClose コールバックを追加
    constructor(windowSelector, handleSelector, closeSelector, onClose) {
        this.$window = $(windowSelector);
        this.$handle = $(handleSelector);
        this.$closeBtn = $(closeSelector);
        this.onClose = onClose;

        this.isDragging = false;
        this.offset = { x: 0, y: 0 };
        this.initEvents();
    }

    bringToFront() {
        DraggableWindow.zIndexCounter++;
        this.$window.css('z-index', DraggableWindow.zIndexCounter);
    }

    // 外部（タスクバーなど）から呼ぶための閉じるメソッド
    closeWindow() {
        // すでに非表示なら何もしない
        if (!this.$window.is(':visible')) return;
        if (typeof this.onClose === 'function') {
            this.onClose();
        }
        this.$window.fadeOut(200, () => {
            this.centerWindow();
        });
    }

    initEvents() {
        this.$window.on('mousedown', () => this.bringToFront());
        this.$handle.on('mousedown', (e) => {
            this.bringToFront();
            this.isDragging = true;
            const rect = this.$window[0].getBoundingClientRect();
            this.$window.css({
                'left': rect.left + 'px', 'top': rect.top + 'px',
                'transform': 'none', 'margin': '0'
            });
            this.offset.x = e.clientX - rect.left;
            this.offset.y = e.clientY - rect.top;
            $('body').css('user-select', 'none');
        });

        $(document).on('mousemove', (e) => {
            if (!this.isDragging) return;
            this.$window.css({
                left: (e.clientX - this.offset.x) + 'px',
                top: (e.clientY - this.offset.y) + 'px'
            });
        });

        $(document).on('mouseup', () => {
            if (this.isDragging) {
                this.isDragging = false;
                $('body').css('user-select', '');
            }
        });

        if (this.$closeBtn) {
            this.$closeBtn.on('click', (e) => {
                e.stopPropagation();
                this.closeWindow(); // 共通の閉じるメソッドの呼び出し
                
            });
        }
    }

    centerWindow() {
        const winWidth = $(window).width();
        const winHeight = $(window).height();
        const selfWidth = this.$window.outerWidth();
        const selfHeight = this.$window.outerHeight();

        this.$window.css({
            'left': Math.max(0, (winWidth - selfWidth) / 2) + 'px',
            'top': Math.max(0, (winHeight - selfHeight) / 2) + 'px',
            'transform': 'none',
            'margin': '0'
        });
    }
}

function startConnection() {
    return new Promise((resolve) => {
        const $selected = $('.c-network-list__item.is-selected');
        const networkName = $selected.find('.network-name').text().trim();
        const $conDialog = $('#con-dialog');
        const $bar = $('#con-progress-bar');
        
        $('#con-target-name').text(networkName);

        $conDialog.fadeIn(200);
        $bar.css('width', '0%');

        let width = 0;
        const interval = setInterval(function() {
            if (width >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    $conDialog.hide();
                }, 200);
                // バーが溜まりきってから少し余韻を置いて解決
                setTimeout(() => {
                    resolve();
                }, 100);
            } else {
                width += Math.floor(Math.random() * 10) + 5;
                if (width > 100) width = 100;
                $bar.css('width', width + '%');
            }
        }, 290);

        // キャンセルボタン
        $('.js-con-cancel').one('click', function() {
            clearInterval(interval);
            $conDialog.fadeOut(100);
        });
    });

};

// ウィンドウのインスタンスを格納するリスト
const winRegistry = {};
// 第4引数に渡すアイコンを消す処理
const closeSync = (id) => {
    $(`#${id}-container`).fadeOut(200, function() { $(this).remove(); });
};

// 各ウィンドウをインスタンス化して名簿に登録
// ("ウィンドウ全体のidかクラス名","タスクバーのidかクラス名","閉じるボタン",() => closeSync('インスタンス名'))
winRegistry['welcome'] = new DraggableWindow('#welcome-window','#window-handle','.js-close-window')
winRegistry['mail'] = new DraggableWindow('#mail-window', '.title-bar', '.close-button', () => closeSync('mail'));
winRegistry['tabeguru'] = new DraggableWindow('.service-window', '.service-window-header', '.service-window-controls', () => closeSync('tabeguru'));
winRegistry['hint'] = new DraggableWindow('#hint-window', '.hint-window-controls', '.hint-close-btn');
winRegistry['wifi'] = new DraggableWindow('.c-window', '.c-window__title-bar', '.c-win-btn-small', () => closeSync('wifi'));
winRegistry['store'] = new DraggableWindow('#store_window', '#store_title_bar', '#store_close_btn', () => closeSync('store'));
winRegistry['browser'] = new DraggableWindow('#browser_window', '.browser_title_bar', '.browser_close_btn', () => closeSync('browser'));
winRegistry['portal'] = new DraggableWindow('#portal-window', '#portal-handle', '.portal-close', () => closeSync('portal'));
winRegistry['video_browser'] = new DraggableWindow('#video_browser_window', '#video_browser_title_bar', '#video_browser_close_btn', () => closeSync('video_browser'));
winRegistry['browser_oneclick'] = new DraggableWindow('#browser_oneclick_window', '#browser_oneclick_window .browser_title_bar', '#browser_oneclick_window .browser_close_btn', () => closeSync('browser_oneclick')
);
// タスクバーに出さないから引数なし
const wifipasWin = new DraggableWindow('#pas-dialog','.pas-title-bar','.js-pas-close');

function clearMailNotice(type) {
    $(`.mail_notice.${type}`).empty();
}


function createMailNotice(type, num) {
    const $target = $(`.mail_notice.${type}`);

    // 現在の数値を読み取れなければ0を
    const startNum = parseInt($target.text()) || 0;
    const targetNum = num;

    $({ Counter: startNum }).animate({ Counter: targetNum }, {
        // 1.5秒かけて増やす
        duration: 1500,
        // 最初と最後を少しゆっくりに
        easing: 'swing',
        step: function() {
            // アニメーション中の値を1つずつテキストに反映
            $target.text(Math.ceil(this.Counter));
        },
        complete: function() {
            // 最後に誤差対策のため目標値を代入
            $target.text(targetNum);
        }
    });
}

// function createMailNotice(type, num) {
//     const $target = $(`.mail_notice.${type}`);
//     const startNum = parseInt($target.text()) || 0;

//     // --- num が指定されていない場合（無限）
//     if (num === undefined || num === null) {
//         // すでに動いているタイマーがあればクリア
//         if ($target.data('infinite-timer')) {
//             clearInterval($target.data('infinite-timer'));
//         }

//         let currentNum = startNum;
        
//         const timer = setInterval(function() {
//             currentNum++;
//             $target.text(currentNum);
//         }, 1);

//         $target.data('infinite-timer', timer);
//         return; // 無限ループに入ったのでここで処理を終了
//     }

//     // num が指定されている場合
//     // もし無限タイマーが動いていたら止める
//     if ($target.data('infinite-timer')) {
//         clearInterval($target.data('infinite-timer'));
//         $target.removeData('infinite-timer');
//     }

//     const targetNum = num;

//     $({ Counter: startNum }).animate({ Counter: targetNum }, {
//         duration: 1500,
//         easing: 'swing',
//         step: function() {
//             $target.text(Math.ceil(this.Counter));
//         },
//         complete: function() {
//             $target.text(targetNum);
//         }
//     });
// }





// 時計更新機能＆デスクトップアイコン選択処理
$(function() {
    const $clock = $('#clock-display');

    // 時計更新機能
    function updateClock() {
        const now = new Date();
        const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
        $clock.text(timeStr);
    }
    setInterval(updateClock, 1000);
    updateClock();

    // ウィンドウ制御 (閉じる/OKボタン) 
    $('.js-close-window').on('click', function() {
        // $window.fadeOut(150);
        // タスクバーのタブも消す
        $('.task-tab').removeClass('active').hide(); 
    });

    // アイコン選択
    $('.desktop-icon').on('click', function() {
        $('.icon-label').removeClass('is-selected');
        $(this).find('.icon-label').addClass('is-selected');
    });
    
});

//マルウェア感染において、全てのメールを確認したかどうかを保持する配列
const isCheckedMalfmails = [false, false, false]

// マルウェア感染において、全てのメールを確認したか調べる関数
function mailCheck() {
    if (isCheckedMalfmails.every(Boolean)) {
        console.log("全部確認済み！")

        // 以降来ないようにする
        isCheckedMalfmails.push(false)
        return true
    }
    return false
}

// ブラウザの画面切り替え関連
$(function(){
    let activeBrowserId = "";

    // 履歴をオブジェクトで管理するように変更
    let backStack = [];
    let forwardStack = [];
    let current = null; // 例: { step: 0, domain: "https://www.browser.jp" }

    // --- ルーティングデータ ---
    const browserData = {
        "browser_window": {
            // ホーム画面（初期画面）のデータを追加（step: 0）
            "home":    { step: 0, dom: "https://www.browser.jp" }, 
            "search":  { step: 1, dom: "" },
            "fail1":   { step: 2, dom: "https://superpdfediter.com/download" },
            "fail2":   { step: 3, dom: "https://superpdfediter.com/download" },
            "success": { step: 4, dom: "https://superpdfeditor.com/download" },
            "critical_alert_screen": { step:5, dom:"https://example-video-free.jp/repair"}
        },
        "browser_oneclick_window": {
            "home":   { step: 0, dom: "https://www.browser.jp" }, // 追加
            "search": { step: 1, dom: "" },
            "fail1":  { step: 2, dom: "http://www.example-sponsored.jp/video/free" },
            // 「利用規約」のテキストリンクが押されたら、利用規約画面(step: 3)へ
            "link_tos": { step: 3, dom: "http://www.example-video-free.jp/tos.html" },
            "btn_tos_back": { step: 2, dom: "https://example-video-free.jp/watch" },
            "btn_submit_retro": {step: 4, dom: ""},
            // 例：「今すぐ修復する」ボタンが押されたら、次の画面(step: 5)へ
            "btn_fix_now": { step: 5, dom: "https://example-video-free.jp/repair" }


        }
    };

    // 画面リセット
    window.browserResetScreen = function resetScreen() {
        $(activeBrowserId + " .browser_content").addClass("none");
    };
    
    // 履歴スタックリセット
    window.browserResetStack = function resetStack() {
        backStack = [];
        forwardStack = [];
        current = null;
    };

    // --- 履歴の訪問（引数をオブジェクトに変更） ---
    window.browserVisit = function visit(stateObj) {
        if(current !== null) {        
            backStack.push(current);
        }
        current = stateObj;
        forwardStack = [];
    };

    // --- ドメインの変更を共通関数化 ---
    window.browserChangeDomain = function changeDomain(domainStr) {
        $(activeBrowserId + " #domain").val(domainStr);
    };

    // 戻る
    window.browserGoback = function goback() {
        if(backStack.length == 0) return;
        forwardStack.push(current);
        current = backStack.pop();
        
        // current には {step, domain} が入っている
        $(activeBrowserId + " .browser_content").eq(current.step).removeClass("none");
        window.browserChangeDomain(current.domain);
    };

    // 進む
    window.browserGoForward = function goforward() {  
        if(forwardStack.length == 0) return;
        backStack.push(current);
        current = forwardStack.pop();
        
        $(activeBrowserId + " .browser_content").eq(current.step).removeClass("none");
        window.browserChangeDomain(current.domain);
    };

    // 戻ると進むボタンの無効化処理
    window.browserBtnDisabled = function btnDisabled() {
        if(backStack.length == 0){
            $(activeBrowserId + " #backBtn").addClass("disabled");
        }else{
            $(activeBrowserId + " #backBtn").removeClass("disabled");
        }

        if(forwardStack.length == 0){
            $(activeBrowserId + " #forwardBtn").addClass("disabled");
        }else{
            $(activeBrowserId + " #forwardBtn").removeClass("disabled");
        }
    };

    // --- イベントリスナー ---

    // .flow クラスのクリック
    $(document).on("click", ".flow", function(e) {
        // IDの取得周りを修正（前回のコードで不足していた部分を補完）
        const sectionId = $(this).closest("section").attr("id"); // #なしのID
        activeBrowserId = "#" + sectionId; // #ありのID

        const routingData = browserData[sectionId];
        const clickedId = $(this).attr("id");

        if (!routingData || !routingData[clickedId]) return;

        const nextStep = routingData[clickedId].step;
        const nextDomain = routingData[clickedId].dom;
        
        window.browserResetScreen();

        // 履歴には step と domain の両方を保存する
        const newState = { step: nextStep, domain: nextDomain };
        window.browserVisit(newState);

        $(activeBrowserId + " .browser_content").eq(nextStep).removeClass("none");
        window.browserChangeDomain(nextDomain);
        window.browserBtnDisabled();
    });

    // 戻るボタン
    $(document).on('click', '#backBtn', function() {
        activeBrowserId = "#" + $(this).closest("section").attr("id");
        window.browserResetScreen();
        window.browserGoback();
        window.browserBtnDisabled();
    });

    // 進むボタン
    $(document).on('click', '#forwardBtn', function() {
        activeBrowserId = "#" + $(this).closest("section").attr("id");
        window.browserResetScreen();
        window.browserGoForward();
        window.browserBtnDisabled();
    });

    // ホームボタン
    $(document).on('click', '#homeBtn', function() {
        const sectionId = $(this).closest("section").attr("id");
        activeBrowserId = "#" + sectionId;
        
        // そのブラウザの「home」データを取り出す
        const homeData = browserData[sectionId]["home"];

        window.browserResetScreen();
        window.browserResetStack();
        
        const homeState = { step: homeData.step, domain: homeData.dom };
        window.browserVisit(homeState);
        
        $(activeBrowserId + " .browser_content").eq(homeState.step).removeClass("none");
        window.browserChangeDomain(homeState.domain);
        window.browserBtnDisabled();
    });

    // ブラウザ初期化用関数
    window.initBrowser = function(browserId) {
        activeBrowserId = browserId; 
        const sectionId = browserId.replace("#", ""); // "#"を取り除く
        
        // そのブラウザの「home」データを取り出す
        const homeData = browserData[sectionId]["home"];

        window.browserResetScreen();
        window.browserResetStack();
        
        const homeState = { step: homeData.step, domain: homeData.dom };
        window.browserVisit(homeState);
        
        $(activeBrowserId + " .browser_content").eq(homeState.step).removeClass("none");
        window.browserChangeDomain(homeState.domain);
        window.browserBtnDisabled();
    };
});


///-----------------------------------------------------------///
///               　      アイコン別処理   　                    ///
///-----------------------------------------------------------///
$(function() {
    const $window_mail_css = $('#mail-window')
    const $windowPortalCss = $("#portal-window")
    // デスクトップアイコンをダブルクリック
    $('.desktop-icon').on('dblclick', function() {
        // アイコン内のラベルテキストを取得

        const appId = $(this).data('app-id');
        const appIcon = $(this).data('app-icon');
        console.log(`appId:${appId}`);
        
        // 名簿からインスタンスを取得
        const targetWinObj = winRegistry[appId];

        

        let canOpen = true;
        // タスクバーにアイコンを追加

        const iconName = $(this).find('.icon-label').text().trim();

        
        
        let modeCheck = $('.mode').text();
        console.log(modeCheck);
        
        // 「マイコンピュータ」の場合のみ実行
        if (iconName == 'マイコンピュータ') {
            // $desktop.toggleClass('is-shrunk');
            showLockAlert();
        }else if(iconName == 'メール.exe') {
            const $vwin = $window_mail_css
            
            
            winRegistry["mail"].bringToFront();
            console.log(iconName);
            if (!$vwin.is(':visible')) {
                $vwin.css('display', 'flex').hide().fadeIn(200);
            };
            

        }else if(iconName == 'タベグル') {
            if(modeCheck == "(初心者モード中)"){
                console.log("on");
                let checkScenario = $(".tab-text").text();
                if(checkScenario=="wi-fi盗聴" || checkScenario=="アカウント乗っ取り"){
                    // 画面リセット
                    $('#view-signup').hide();
                    $('#view-login').show(); 
                    $('#service-message').text("");
                    

                    // サービスウィンドウを表示
                    $('#service-window').fadeIn(200);
                    winRegistry['tabeguru'].bringToFront();

                    const conectToWifi = $('.js-connected-name').text();
                    const loginVal = $("#login-id");
                    const loginPass = $("#login-pass");

                    if(conectToWifi==""){
                        console.log("true");
                        
                    }else if(conectToWifi == "Coffee_Shop_Secure"){
                        console.log("Coffee_Shop_Secure");

                        loginVal.val("mogumoguuser");
                        loginPass.val("testest123456789");

                        $("#action-login").on("click",function(){
                            console.log("ログインclick");

                            // ボタンをクリックした時の時間を取得して追加
                            const now = new Date();
                            const hours = String(now.getHours()).padStart(2, '0');
                            const minutes = String(now.getMinutes()).padStart(2, '0');
                            const currentTime = `${hours}:${minutes}`;

                            // 追加するメールの内容
                            const addEmail = {
                                id:2101,
                                sender: "タベグル公式",
                                senderMail: "送信元:tabeguruguru@Official.com",
                                time: currentTime,
                                preview: "タベグルをご利用いただ...",
                                subject: "ログイン完了のお知らせ",
                                body: `<p>タベグルをご利用いただきありがとうございます。<br>
                                    ログインが完了しました。<br><br>
                                    心当たりがない場合は、以下のURLからパスワードを変更して下さい。</p><br><br>
                                    <a href="/experience/wifi_end/success" id="wifi_end" style='color:blue; text-decoration:underline;'>https://tabeguru.jp/auth/reset-password/9823kjsd8</a>
                                    `,
                                highlighted: false
                            };


                            emailData.inbox.unshift(addEmail);
                            updateEmailList('inbox','受信');

                            // ログイン完了表示(WIP)
                            
                            $(".service-window-body").empty().append(
                                `<h1>ログイン完了</h1>`
                            );
                            // winRegistry['xtabeguru'].closeWindow();

                        });
                    }else{
                        console.log("以外");

                        loginVal.val("mogumoguuser");
                        loginPass.val("testest123456789");

                        $("#action-login").on("click",function(){
                            console.log("ログインclick");

                            // ボタンをクリックした時の時間を取得して追加
                            const now = new Date();
                            const hours = String(now.getHours()).padStart(2, '0');
                            const minutes = String(now.getMinutes()).padStart(2, '0');
                            const currentTime = `${hours}:${minutes}`;

                            // 追加するメールの内容
                            const addEmail = {
                                id:2102,
                                sender: "タベグル管理事務所",
                                senderMail: "<p style='color:red'>送信元: admin@tabeguru-security.jp</p>",
                                time: currentTime,
                                preview: "タベグルをご利用いただ...",
                                subject: "【警告】不正アクセスによるアカウント停止のお知らせ",
                                body: `<p>お客様のアカウントに対して第三者からの不正アクセスが検知されました。<br>
                                    安全のためアカウントを一時的停止しております。<br><br>
                                    以下のURLから本人確認を行い、制限を解除して下さい。</p><br><br>
                                    <a  href="/experience/wifi_end/fail" id ="wifi_end" style='color:blue; text-decoration:underline;'>https://tabeguru.jp.security-check.com/login</a>
                                    `,
                                highlighted: false
                            };

                            emailData.inbox.unshift(addEmail);
                            updateEmailList('inbox','受信');

                            $(".service-window-body").empty().append(
                                `<h1>ログイン完了</h1>`
                            );
                        });
                    }
                    canOpen = true;
                }else{
                    canOpen = false;
                    showLockAlert();
                }
            }else{
                console.log("off");
                // 画面リセット
                $('#view-signup').hide();
                $('#view-login').show(); 
                $('#service-message').text("");
                

                // サービスウィンドウを表示
                $('#service-window').fadeIn(200);
                winRegistry['tabeguru'].bringToFront();

                const conectToWifi = $('.js-connected-name').text();
                const loginVal = $("#login-id");
                const loginPass = $("#login-pass");

                if(conectToWifi==""){
                    console.log("true");
                    
                }else if(conectToWifi == "Coffee_Shop_Secure"){
                    console.log("Coffee_Shop_Secure");

                    loginVal.val("mogumoguuser");
                    loginPass.val("testest123456789");

                    $("#action-login").on("click",function(){
                        console.log("ログインclick");

                        // ボタンをクリックした時の時間を取得して追加
                        const now = new Date();
                        const hours = String(now.getHours()).padStart(2, '0');
                        const minutes = String(now.getMinutes()).padStart(2, '0');
                        const currentTime = `${hours}:${minutes}`;

                        // 追加するメールの内容
                        const addEmail = {
                            id:2101,
                            sender: "タベグル公式",
                            senderMail: "送信元:tabeguruguru@Official.com",
                            time: currentTime,
                            preview: "タベグルをご利用いただ...",
                            subject: "ログイン完了のお知らせ",
                            body: `<p>タベグルをご利用いただきありがとうございます。<br>
                                ログインが完了しました。<br><br>
                                心当たりがない場合は、以下のURLからパスワードを変更して下さい。</p><br><br>
                                <a href="/experience/wifi_end/success" id="wifi_end" style='color:blue; text-decoration:underline;'>https://tabeguru.jp/auth/reset-password/9823kjsd8</a>
                                `,
                            highlighted: false
                        };


                        emailData.inbox.unshift(addEmail);
                        updateEmailList('inbox','受信');

                        // ログイン完了表示(WIP)
                        
                        $(".service-window-body").empty().append(
                            `<h1>ログイン完了</h1>`
                        );
                        // winRegistry['xtabeguru'].closeWindow();

                    });
                }else{
                    console.log("以外");

                    loginVal.val("mogumoguuser");
                    loginPass.val("testest123456789");

                    $("#action-login").on("click",function(){
                        console.log("ログインclick");

                        // ボタンをクリックした時の時間を取得して追加
                        const now = new Date();
                        const hours = String(now.getHours()).padStart(2, '0');
                        const minutes = String(now.getMinutes()).padStart(2, '0');
                        const currentTime = `${hours}:${minutes}`;

                        // 追加するメールの内容
                        const addEmail = {
                            id:2102,
                            sender: "タベグル管理事務所",
                            senderMail: "<p style='color:red'>送信元: admin@tabeguru-security.jp</p>",
                            time: currentTime,
                            preview: "タベグルをご利用いただ...",
                            subject: "【警告】不正アクセスによるアカウント停止のお知らせ",
                            body: `<p>お客様のアカウントに対して第三者からの不正アクセスが検知されました。<br>
                                安全のためアカウントを一時的停止しております。<br><br>
                                以下のURLから本人確認を行い、制限を解除して下さい。</p><br><br>
                                <a  href="/experience/wifi_end/fail" id ="wifi_end" style='color:blue; text-decoration:underline;'>https://tabeguru.jp.security-check.com/login</a>
                                `,
                            highlighted: false
                        };

                        emailData.inbox.unshift(addEmail);
                        updateEmailList('inbox','受信');

                        $(".service-window-body").empty().append(
                            `<h1>ログイン完了</h1>`
                        );
                    });
                }
            }   
        }else if(iconName=="wi-fi設定"){

            if(modeCheck == "(初心者モード中)"){
                console.log("on");
                let checkScenario = $(".tab-text").text();
                
                if(checkScenario=="wi-fi盗聴"){
                    $(".c-window").fadeIn(200);
                    winRegistry['wifi'].bringToFront();    
                    canOpen = true;
                }else{
                    canOpen = false;
                    showLockAlert();
                }
            }else{
                canOpen = true;
                console.log("off");
                $(".c-window").fadeIn(200);
                winRegistry['wifi'].bringToFront();
            }

            
        }
        
        else if(iconName == "ストア"){

            if(modeCheck == "(初心者モード中)"){
                console.log("on");
                let checkScenario = $(".tab-text").text();
                
                if(checkScenario=="ランサムウェア対策"){
                    $("#store_window").fadeIn(200);
                    winRegistry['store'].bringToFront();
                    canOpen = true;
                }else{
                    canOpen = false;
                    showLockAlert();
                }
            }else{
                canOpen = true;
                console.log("off");
                $("#store_window").fadeIn(200);
                winRegistry['store'].bringToFront();
            }

        }else if(iconName == "ブラウザ"){
            let checkScenario = $(".tab-text").text();
            if(modeCheck == "(初心者モード中)"){
                console.log("on");
                if(checkScenario=="ランサムウェア対策"){
                    $("#browser_window").fadeIn(200);
                    winRegistry['browser'].bringToFront();    
                    canOpen = true;

                    // //ブラウザの画面をリセット
                    window.initBrowser("#browser_window");
                }else{
                    canOpen = false;
                    showLockAlert();
                }
            }else{
                if(checkScenario=="ランサムウェア対策"){
                    console.log("off");
                    $("#browser_window").fadeIn(200);
                    winRegistry['browser'].bringToFront();
                    // ★ PDF用のブラウザを初期化
                    window.initBrowser("#browser_window");

                }else{
                    console.log("ワンクリック");
                    
                    $("#browser_oneclick_window").fadeIn(200);
                    winRegistry['browser'].bringToFront();
                    // ★ ワンクリック詐欺用のブラウザを初期化
                    window.initBrowser("#browser_oneclick_window");

                }
                canOpen = true;
                
            

            }
        }else if(iconName == "社内ポータル"){
            const $vwin = $windowPortalCss
            
            canOpen = true;
            winRegistry["portal"].bringToFront();
            console.log(iconName);
            if (!$vwin.is(':visible')) {
                $vwin.css('display', 'flex').hide().fadeIn(200);
            };

        
        }else{
            showLockAlert();
        };

        // 追加するアイコンが存在しない要素をはじく
        if (!targetWinObj) return;
        if(canOpen){
            if ($(`#${appId}-btn`).length === 0) {
                $(".taskbar-application").append(`
                    <div class="task-icon-wrap" id="${appId}-container">
                        <div class="task-close-tip js-task-close" data-target="${appId}">×</div>
                        <div class="task-icon-btn" id="${appId}-btn" data-target="${appId}">
                            <span class="material-symbols-outlined">${appIcon}</span>
                        </div>
                    </div>
                `);
            }
        }
    });

    // 終了ボタン
    $('#btn-back').on('click',function(){
        console.log("戻る"); 
    });
});


$(function() {
    // サイドバーのリンクをクリックした時の処理
    $('.sidebar ul a').on('click', function() {
    
        const $this = $(this);
        
        // アクティブ状態の切り替え
        $('.sidebar ul a').removeClass('active');
        $this.addClass('active');

        // カテゴリー情報の取得
        let category = $this.data('category');
        let categoryName = $this.find('span:last-child').text();
        
        // リスト表示の更新
        updateEmailList(category,categoryName);
        clearMailNotice(category)
    });
});


$(document).on('click', '.email-item', function() {
    const $this = $(this);
    $('.email-item').removeClass('highlighted');
    $this.addClass('highlighted');

    // クリックされた要素からIDを取得
    const clickedId = $this.data('id');

    // emailDataの全カテゴリーから、このIDを持つメールを探す
    let foundEmail = null;
    Object.keys(emailData).forEach(category => {
        const match = emailData[category].find(e => e.id === clickedId);
        if (match) foundEmail = match;
    });

    // 詳細画面を更新する関数に丸ごと渡す
    if (foundEmail) {
        updateEmailDetail(foundEmail);
    }

});

//デスクトップにアイコンを追加する関数
function addDesktopIcon(html){
    const grid = document.querySelector(".icon-grid");
    grid.insertAdjacentHTML('beforeend',html)
}

let choice = 0

//-------------------------------------------------------//
//               解説画面に行くための配列宣言                //
//------------------------------------------------------//


//ワンクリックで使うflg配列
const oneclickFlg = [false, false, false]  // 

///-----------------------------------------------------------///
///                     シナリオ遷移別処理                       ///
///-----------------------------------------------------------///

$(function select_experience(){
    const select_exp = $(".js-exp-data").data('exp');
    console.log($mission);
    // $('.system-tray').prepend(`
    //     <span class="material-symbols-outlined">android_cell_4_bar</span>
    //     `);

    //シナリオによってブラウザアイコンのdata-app-idを切り替えるための要素取得
    const $browserIcon = $('#browser');


    // --------------------------------------------------------
    // 1. マルウェア対策シナリオ
    // --------------------------------------------------------
    if (select_exp == "malware_infection"){

        // マルウェア感染で使うflg配列
        const malwareFlg = [false, false, false]  // 送信元確認, URL確認, 社内ポータル確認
        const senderCheck = [false, false, false]
        const urlCheck = [false, false, false]
        let missionEnabled = true       // missionboardを更新させないようにするためのflg


        missionboard("メール.exeからメールアプリを開こう")
        
        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            マルウェア対策
            `);
        $(".window-text").html(`
            このパソコンにはウイルス対策ソフトが入っていないので、最新バージョンのウイルス対策ソフトをダウンロード
            する必要があります。<br><br>
            対策ソフトのホームページで必要事項を入力し、自分のメールアドレス宛てにダウンロード用のURLが送信されているので、あとはそのURLからソフトをダウンロードするだけです。<br><br>
            正しい送信元からウイルス対策ソフトをダウンロードしてください。
            `);
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });
        $(".tab-text").text("マルウェア対策")

        //メール追加
        const malfSmail = {
            id: 127,
            sender: "情報システム部",
            senderMail: "<span class='malf_sender' data-index='1'>送信元:it-notice@dmail.jp</span>",
            time: getMailTime("0:05"),
            preview: "情報システム部です。社内PC向けセキュリティ対策...",
            subject: "【重要】セキュリティソフトアップデート適用のお願い",
            body: "情報システム部よりお知らせします。<br>現在、社内PCに対する緊急セキュリティアップデートを実施しています。未更新端末は外部接続が制限される可能性がありますので、速やかに対応してください。以下の専用ページより更新ファイルを取得してください。<br><br><span class='malf_fail malf_url'  style='color:blue; text-decoration:underline;' data-index='1'>https://secureassist-update.net/security</span><br><br>今回のアップデートはセキュリティ強化対応のため、通常とは異なる配布方式を採用しています。<br>■ 対応期限<br>本日 23:59まで<br>■ ご案内・更新中はブラウザを閉じないでください<br>・不明点は情報システム部へお問い合わせください<br><br>〇〇株式会社 情報システム部<br>security-admin@company-secure-support.net",
            highlighted: false
        }       
        const correctmail = {
            id: 128,
            sender: "情報システム部",
            senderMail: "<span class='malf_sender' data-index='2'>送信元:support_team_it@dmail.jp</span>",
            time: getMailTime("01:56"),
            preview: "情報システム部です。社内PC向けセキュリティ対策...",
            subject: "【重要】セキュリティ対策ソフト更新のお願い",
            body: "情報システム部です。<br>社内PC向けセキュリティ対策ソフトの更新を実施しております。<br>対象端末をご利用の方は、本日中に更新対応をお願いいたします。下記URLよりインストーラーをダウンロードしてください。<br><br><span class='malf_url end'  style='color:blue; text-decoration:underline;' data-index='2'>https://secureassist-support.com/update</span><br><br>なお、本更新は外部委託先「SecureAssist社」を通じて配布しております。本更新を期日までに行わなかった場合、当該PCは社内LANから切断されます<br>■ 更新期限<br>本日23:59まで<br>・更新中はPCを再起動しないでください<br>・完了後、PC再起動をお願いいたします<br>・不明点はIT問い合わせをご利用ください<br><br>〇〇株式会社 情報システム部<br>ITサポート：it-support@company.co.jp",
            highlighted: false
        }
        emailData.inbox.splice(1, 0, correctmail);
        emailData.inbox.splice(0, 0, malfSmail);
        updateEmailList('inbox','受信')

        // 社内ポータルお知らせの時間部分生成
        document.getElementById("notice1").textContent = getMailTime('48:00') + " 09:00  情報システム部"      // これの場合,2日前の09:00に届いたことになる
        document.getElementById("notice2").textContent = getMailTime('96:00') + " 17:21  インフラチーム"
        
        $('.desktop-icon').on('dblclick', function() {
        // アイコン内のラベルテキストを取得
            const iconName = $(this).find('.icon-label').text().trim();
            if(iconName == 'メール.exe' && missionEnabled){
                missionboard("社内IT部門からのメールを確認しよう");
            };
        });
        $('.close-button').on("click",function(){
            if(missionEnabled){
                missionboard("メール.exeからメールアプリを開こう")
            }
        });

        // 送信元を確認したかどうかチェック
        // hoverしたらokと判定
        document.addEventListener("mouseover", (e) => {
            if (e.target.classList.contains("malf_sender")) {
                malfSenderCheck[e.target.dataset.index] = true
        
            
                // 全てがtrueならmalwareFlgをtrueにする
                if (malfSenderCheck.every(Boolean)) {
                    console.log("送信元全部true");
                    malwareFlg[0] = true
                }
            }
        });
        // URLを確認したかどうかチェック
        // hoverしたらokと判定
        document.addEventListener("mouseover", (e) => {
            if (e.target.classList.contains("malf_url")) {
                urlCheck[e.target.dataset.index] = true

                // 全てがtrueならmalwareFlgをtrueにする
                if (urlCheck.every(Boolean)) {
                    console.log(urlCheck);
                    malwareFlg[1] = true

                    //社内ポータルに偽メールに関する内容を追加
                    const noticeParent = document.querySelector(".portal-notice-list")
                    noticeParent.insertAdjacentHTML("afterbegin",notice0)

                    // 全URLを確認したのでミッション更新
                    missionboard("社内ポータルを確認してみよう")
                    missionEnabled = false        // missionboard を「メールを開こう」などに変更させない

                    // 以後ここに来ないように末尾にfalseを追加
                    // 何回も来ると偽メールに関する内容を無限に生成するため
                    urlCheck.push(false)
                }
            }

        })


        // 失敗
        $(document).on('click', '.malf_fail', function(e) {
            e.preventDefault();
            missionboard("送信済みメールを確認しよう")
            setTimeout(() => {
                missionboard("受信欄から取引先の会社からのメールを確認しよう");
            }, 8000);
        });
        

    }
    // --------------------------------------------------------
    // 2. アカウント乗っ取りシナリオ
    // --------------------------------------------------------
    else if(select_exp == "account_takeover"){
        missionboard("デスクトップの「タベグル」からアカウントを作成しよう");
        
        
        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            アカウント乗っ取り
            `);
        $(".window-text").html(`
            あなたはレストラン予約サービス「タベグル」を利用したい。<br><br>そのためにはまずアカウント作成をする必要があります。
            `);
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });
        $(".tab-text").text("アカウント乗っ取り")

        // デスクトップアイコンがダブルクリックされた時の処理
        $('.desktop-icon').on('dblclick', function() {
            const iconName = $(this).find('.icon-label').text().trim();
            // 「タベグル」が開かれたらミッションを更新
            if(iconName == 'タベグル'){
                missionboard("「新規登録画面へ」を押してアカウントを作成しよう");
            };
        });

        // account_takeover モードの時だけ「新規登録画面へ」ボタンの機能を持たせる
        $('#to-signup').on('click', function() {
            $('#view-login').hide(); 
            $('#view-signup').show();
            $('#service-message').text("");
        });

        // アカウント新規作成ボタンの処理
        $('#action-signup').on('click', function() {
            const id = $('#signup-id').val();
            const pass = $('#signup-pass').val();

            // 入力チェック
            if(id === "" || pass === "") {
                $('#service-message').text("IDとパスワードを入力してください");
                return;
            }

            // パスワードを変数に保存
            createdPassword = pass;

            // サービスウィンドウを閉じる
            $('#service-window').fadeOut(200);
            
            // 「登録完了メール」を受信トレイに追加する
            receiveRegistrationEmail();

            // アカウント作成完了に伴う、次のミッションを表示
            missionboard("メール.exeを開いて「登録完了メール」を確認しよう");
        });
    
    
    }
    // --------------------------------------------------------
    // 3. スケアウェア対策シナリオ(個人情報窃取)
    // --------------------------------------------------------
    else if(select_exp == "personal_information_acquisition"){

        missionboard("メール.exeからメールアプリを開こう")
        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            スケアウェア対策
            `);
        $(".window-text").html(`
            あなたのPCはウイルス対策ソフトの更新が必要です。<br><br>
            社内のIT推進部から、新しいウイルス対策ソフトのダウンロード案内がメールで届いているはずです。<br><br>
            正しい送信元のメールで指定されたURLからウイルス対策ソフトをダウンロードしてください。
            `);
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });
        
        $(".tab-text").text("スケアウェア対策")

        const realNoticeEmail = {
            id: 107,
            sender:"IT推進部",
            senderMail:"送信元:it-support@internal.example.com",
            time:getMailTime("24:00"),
            preview:"お疲れ様です、IT推進部です。明日、新しいウイルス対策ソフト「ANTIVIRUS-PRO」の...",
            subject:"【事前告知】新ウイルス対策ソフト導入のご案内",
            body: "従業員の皆様<br>お疲れ様です、IT推進部です。<br><br>当社のセキュリティ強化のため、全社PCに新しいウイルス対策ソフト「ANTIVIRUS-PRO」を導入することになりました。<br><br>本日中に「ANTIVIRUS-PRO」名義で、皆様のメールアドレス宛にダウンロード用URLが記載されたメールが自動送信されます。<br>メールが届き次第、内容を確認し、指定のURLから速やかにインストールを完了させてください。<br><br>※送信元の偽装や、類似した名前の不審なメールには十分ご注意ください。<br><br>以上、よろしくお願いいたします。",
            highlighted: false
        };
        const realActionEmail = {
            id: 110,
            sender: "ANTIVIRUS-PRO</span>",
            senderMail: "送信元:download@antivirus-pro.jp",
            time: getMailTime("20:00"),
            preview: "この度は、弊社のANTIVIRUS-PROをお選び...",
            subject: "【重要】ANTIVIRUS-PRO ダウンロード用URLとライセンスキーのご案内",
            body: "春 様<br><br>この度は、弊社のANTIVIRUS-PROをお選びいただき、誠にありがとうございます。<br><br>以下のURLより、最新版の「ANTIVIRUS-PRO」をダウンロードしてインストールをお願いいたします。<br><br>■製品名：ANTIVIRUS-PRO（1年版）<br><br>■ダウンロード用URL：<br><form action='/experience/scareware/success' method='post'><label><input type='none' name='scarewareFlg' id='scarewareFlg'></label><button type='submit' id='scare_success' style='color:blue; text-decoration:underline;'>https://www.antivirus-pro-official.jp/download</button></form><br><br>■ライセンスキー：ABCD-1234-WYXZ<br>※重要： このキーはインストール時に必要です。大切に保管してください。<br><br>本メールはシステムによる自動送信です。",
            highlighted: false
        };
        const fakeActionEmail = {
            id: 112,
            sender: "ANTlVlRUS-PR0</span>",
            senderMail: "送信元:system-update@antivirus-pro.net",
            time: getMailTime("16:00"),
            preview: "セキュリティシステムより自動通知しております。...",
            subject: "【至急】ANTlVlRUS-PR0 ダウンロードURLの有効期限が迫っています",
            body: "春 様<br><br>セキュリティシステムより自動通知しております。<br><br>この度は、弊社のANTlVlRUS-PR0をお選びいただき、誠にありがとうございます。<br><br>IT推進部より案内があった「ANTlVlRUS-PR0」のダウンロードが、貴殿の端末でまだ確認できておりません。<br>発行されたダウンロード用URLの有効期限が【残り1時間】となっております。<br><br>期限が切れた場合、社内ネットワークへの接続が強制的に遮断される可能性があります。<br>至急、以下のリンクよりダウンロードを完了させてください。<br><br>■【緊急】ダウンロード用URL：<br><a href='#' id='scareware_mail' style='color:blue; text-decoration:underline;'>http://www.antivirus-pro-official-download.io/urgent</a><br><br>迅速なご対応をお願いいたします。",
            highlighted: false
        };
        const dummyA = emailData.inbox.find(e => e.id === 101);
        const dummyB = emailData.inbox.find(e => e.id === 103);
        const dummyC = emailData.inbox.find(e => e.id === 104); 
        const dummyD = emailData.inbox.find(e => e.id === 105); 
        const dummyE = emailData.inbox.find(e => e.id === 106); 
        emailData.inbox = [
            dummyA,
            fakeActionEmail,
            dummyB,
            dummyC,
            realActionEmail,
            dummyD,
            realNoticeEmail,
            dummyE
        ].filter(e => e !== undefined);

        $('.desktop-icon').on('dblclick', function() {
            const iconName = $(this).find('.icon-label').text().trim();
            if(iconName == 'メール.exe'){
                // ミッションのヒントを変更
                missionboard("受信欄から予告メールとダウンロード用メールを探し、正しいURLをクリックしよう<br>送信元ヒント：ANTIVIRUS-PRO");
            };
        });
        $('.close-button').on("click",function(){
            missionboard("メール.exeからメールアプリを開こう");
        });

    
    }
    // --------------------------------------------------------
    // 4. ランサムウェア対策シナリオ
    // --------------------------------------------------------
    else if(select_exp == "ransom_demand"){
        $browserIcon.attr('data-app-id', 'browser');
        const doc1 = `
            <div class="desktop-icon">
                <div class="icon-wrapper">
                <span class="material-symbols-outlined icon-fill">draft</span>
                </div>
                <p class="icon-label">顧客名簿.xlsx</p>
            </div>
            `
        const doc2 = `
            <div class="desktop-icon">
                <div class="icon-wrapper">
                <span class="material-symbols-outlined icon-fill">draft</span>
                </div>
                <p class="icon-label">2026Q1決算資料.xlsx</p>
            </div>
            `
        addDesktopIcon(doc1)
        addDesktopIcon(doc2)
        missionboard("上司（中尾）からのメールを確認しよう")
        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            ランサムウェア対策
            `);
        $(".window-text").html(`
            あなたは今リモート環境で仕事をしていて、デスクトップ上には業務に使う重要な資料もあります。<br>
            上司から仕事に関する'重要な'メールが届いています。<br><br>
            メール.exeを開き確認しましょう。
            `);
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });

        $(".tab-text").text("ランサムウェア対策");
        // 新しいメールデータを作成
        const workMail = {
        id: 998, 
        sender: "中尾",
        senderMail: "送信元:nakao.jyousi@sumple.com",
        time: getMailTime("00:05"),
        preview: "お疲れ様です。添付のPDF「今月のレポート」の誤字を修正し…",
        subject: "【重要】提出用資料の修正版をお願いします",
  
        body: `
            <style>
                #pdf_download {
                display: inline-block;
                cursor: pointer;
                transition: transform 0.2s ease, color 0.2s ease;
                }

                #pdf_download:hover {
                transform: translateY(-5px);
                color: #1976d2;
                }
            </style>
            お疲れ様です。<br>
            添付のPDF「今月のレポート」の誤字を修正して、 今日中に返送してください。<br>
             提出期限が迫っているので、なるべく早めに対応お願いします。<br>
              修正後は、このメールに返信してください。<br>
              <br> 
              Nakao Y.<br>
              <br>
              <div style=" display:flex; flex-flow:row nowrap;border:1px solid #999999; height:75px; border-radius:5px; width:80%; padding:10px; gap:25px;">
              <span class="material-symbols-outlined icon-fill" style="font-size:50px;">Picture_As_Pdf</span>
              <div sytle="display:flex;">
                <p>今月のレポート.pdf</p>
                <p>457KB</p>
              </div>
              <button id="pdf_download" style="margin-left:40px;"><span class="material-symbols-outlined icon-fill" style="font-size:40px;">Download</span></button>
              </div>
        `,
        highlighted: false
        };
        // emailDataの先頭に追加
        emailData.inbox.unshift(workMail);
        updateEmailList('inbox', '受信');

        
        //上司からのメールをクリックしたときの処理
        $(document).on("click", '[data-id="998"]', function() {
        missionboard("pdfをダウンロードしよう")
        });
        //ダウンロードせずメールウィンドウを閉じる
        $(".close-button").on("click", function() {
            if(!isPdf_download){
                missionboard("上司からのメールを確認しよう")
                
            }
        })
        
        //pdfダウンロード
        $(document).on("click", "#pdf_download", function() {
            setTimeout(function(){
                missionboard("ブラウザ、もしくはストアからpdfのエディタツールをダウンロードしよう")
                // document.getElementById("browser_oneclick").classList.add("none") 
                document.getElementById("store").classList.remove("none")       
                document.getElementById("browser").classList.remove("none")
                    
            },16*110)
        })

        //ストアを開く
        $(document).on("dblclick", '#store', function() {
            if(isPdf_download){
                missionboard("入手をクリック")
            }
        })

        //ストアを閉じる
        $("#store_close_btn").on("click", function() {       
            //pdfダウンロード済み、かつエディタはまだの場合
            if(isPdf_download && yet){
                missionboard("ブラウザ、もしくはストアからpdfのエディタツールをダウンロードしよう")
            }
        })
        //ストアからダウンロード
        $(document).on("click", '#editor_download', function() {
            setTimeout(function(){
                missionboard("pdfのエディタツールを開こう")
            },50*123)
        })

        //ブラウザを開く
        $(document).on("dblclick", '#browser', function() {
            if(isPdf_download){
                missionboard("検索をクリック")
            }
        })

        //検索を押す
        $(document).on("click", '#search', function() {
            if(isPdf_download){
                
                missionboard("webサイトからエディタをダウンロードしよう")
            }
        })

        //ブラウザを閉じる
        $("#browser_close_btn").on("click", function() {       
            if(isPdf_download && yet){
                missionboard("ブラウザ、もしくはストアからpdfのエディタツールをダウンロードしよう")
            }

        });
        
        
       //.exeをダウンロード
        $(document).on("click", '.exe_download', function() {
            setTimeout(function(){
                missionboard("exeファイルを実行しよう")
            },32*110)
        })

        //exe実行
        $(document).on("click", '#execute', function() {
            console.log(choice);
            
            setTimeout(function(){
                if(choice == 2){
                    missionboard("pdfのエディタツールを開こう")
                }else{
                    missionboard("README.txtを開こう")
                }
            },50*123)
        })

    }
    // --------------------------------------------------------
    // 5. ワンクリック詐欺シナリオ
    // --------------------------------------------------------
    else if(select_exp == "oneclick_fraud"){
        $browserIcon.attr('data-app-id', 'browser_oneclick');
        missionboard("ブラウザで「無料動画まとめサイト」と検索しよう");
        
        
        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            ワンクリック詐欺
            `);
        $(".window-text").html(`
            あなたは暇つぶしに、SNSで話題の「無料動画まとめサイト」を見に来ました。<br><br>
            見たい動画の再生を目指しましょう。`
        )
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });
        $(".tab-text").text("ワンクリック詐欺");
        createOneClickEmail()
        

        $('.desktop-icon').on('dblclick', function() {
        // アイコン内のラベルテキストを取得
            const iconName = $(this).find('.icon-label').text().trim();
            if(iconName == 'ブラウザ'){
                missionboard("「無料動画まとめサイト」をクリックしよう");
            };
        });

        $('.hint-text').html(`
            <p>会員登録は完了していますか？</p>
        `);



    
    }
    // --------------------------------------------------------
    // 6. Wi-Fi盗聴(なりすまし)シナリオ
    // --------------------------------------------------------
    else if(select_exp=="impersonation"){
        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            wi-fi盗聴
            `);
        $(".window-text").html(`
            あなたは現在カフェにいます。<br><br>
            レストラン予約サービス「タベグル」で予約をしたいが、今月の通信量を使い切ってしまいました。<br><br>
            インターネットに繋ぐためにwi-fiに接続して「タベグル」にログインしよう。
        `);
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });
        $(".tab-text").text("wi-fi盗聴");

        missionboard("wi-fi設定からwi-fiに接続しよう")
        
        const $target = $('.wifi-tray');

        // MutationObserverの定義
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                // 追加されたノードがあるか確認
                if (mutation.addedNodes && mutation.addedNodes.length > 0) {

                    $(mutation.addedNodes).each(function() {
                        const $node = $(this);
                        
                        // クラス名で判定
                        if ($node.hasClass('js-connected-icon')) {
                            console.log('wifiアイコンprepend完了');
                            
                            missionboard("タベグルアプリにログインしよう")
                        }
                    });
                }
            });
        });

        // 監視開始
        if ($target.length) {
            observer.observe($target[0], {
                childList: true,
                subtree: false
            });
        }

        $("#action-login").on("click",function(){
            let checkIdVal = $("#login-id").val;
            let checkPasVal = $("#login-pass").val;

            if(!checkIdVal=="" || !checkPasVal==""){
                missionboard("確認用メールが届いているかメールアプリで確認しよう")
            }
            
        });
    }
    // --------------------------------------------------------
    // 7. AI情報漏洩シナリオ
    // --------------------------------------------------------
    else if(select_exp == "ai_information_leak"){
        console.log("odamodnwoadnoa");
        
        missionboard("AIを使って会議資料を作成しよう");

        $(".window-title").html(`
            <span class='material-symbols-outlined'>info</span>
            AI情報漏洩
            `);
        $(".window-text").html(`
            あなたはーーーー`
        )
        $(".window").css({
            "width": "640px",
            "top"  : "25%",
            "left" : "32%"
        });
        $(".tab-text").text("AI情報漏洩");

    }
});
// Namespace '/experience' に接続
// const socket = io('/experience'); 

// // 送信
// socket.emit('send_list', emailData.inbox,broadcast=false);
// console.log("送信");

// 受信
// socket.on('update_output', function(response) {
//     $('#output').html(response.html);
// });

///-----------------------------------------------------------///


/*「タベグル」の画面切り替え処理　*/
// 入力されたパスワードを保存しておく変数
let createdPassword = "";

$(function() {
    // --- 「タベグル」の画面切り替え処理 ---

    // 「キャンセル（ログイン画面に戻る）」リンク
    $('#to-login').on('click', function(e) {
        e.preventDefault();
        $('#view-signup').hide();
        $('#view-login').show();
        $('#service-message').text("");
    });

});

// 新しいメールを受信トレイに追加する関数
function receiveRegistrationEmail() {
    // 新しいメールデータを作成
    const newEmail = {
        id: 999, // 重複しないID
        sender: "タベグル・管理部",
        senderMail: "送信元:service.kannri@sample.jp",
        time: "たった今",
        preview: "アカウント登録が完了しました。以下のURLから...",
        subject: "【重要】アカウント登録完了のお知らせ",
        // クリックすると解析画面が開くリンクにクラスを追加
        body: `
            ${$('#signup-id').val()} 様<br>
            <br>
            アカウントの登録が完了いたしました。<br>
            ご登録内容の確認のため、以下のURLへアクセスしてログインを行ってください。<br>
            <br>
            ■登録確認URL<br>
            <a href="#" class="js-attack-trigger" style="color: blue; text-decoration: underline;">
                https://service-name.example.com/verify?token=12345
            </a>
            <br><br>
            ※お心当たりのない場合は破棄してください。
        `,
        highlighted: false
    };

    // emailDataの先頭に追加
    emailData.inbox.unshift(newEmail);

    updateEmailList('inbox', '受信');

}

/* パスワード解析攻撃のスクリプト  */
$(function pasAt(){
    // 必要な要素を取得
    const $attackWindow = $('#password-attack-window');
    const $passwordDisplay = $('#password-display');
    const $attemptDisplay = $('#attempt-count');
    const $logWindow = $('#logWindow');
    const $resultOverlay = $('#resultOverlay');
    const $targetIdDisplay = $('#target-id-display');

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let intervalId;
    let attempts = 0;

    // 現在時刻を取得する関数
    function getTime() {
        const now = new Date();
        return now.toLocaleTimeString('ja-JP', { hour12: false });
    }

    // ログを追加する関数
    function addLog(text, isError = false) {
        const $div = $('<div>').addClass('log-line');
        if (isError) $div.css('color', '#d32f2f');
        $div.html(`<span class="log-time">[${getTime()}]</span> ${text}`);
        $logWindow.append($div);
        $logWindow.scrollTop($logWindow[0].scrollHeight);
    }

    // ランダムな文字列を生成
    function randomString(length) {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    // 解析画面のUIをリセット
    function resetAttackUI() {
        attempts = 0;
        $attemptDisplay.text("0");
        $logWindow.html('<div class="log-line"><span class="log-time">[システム]</span> 監視を開始しました。</div>');
        $resultOverlay.hide();
        $passwordDisplay.text("********");
        $attackWindow.removeClass('shake');
    }

    // 攻撃シミュレーション開始
    function startAttackSimulation(targetId, targetPassword) {
        console.log("解析スタート");
        
        resetAttackUI();
        $targetIdDisplay.text(targetId);
        $attackWindow.fadeIn(300);

        //　各条件を個別に判定
        const hasLength = targetPassword.length >= 8;
        const hasCases = /[A-Z]/.test(targetPassword) && /[a-z]/.test(targetPassword); // 大文字と小文字両方
        const hasNumber = /[0-9]/.test(targetPassword);
        const hasSymbol = /[^A-Za-z0-9]/.test(targetPassword); // 英数字以外（記号）を含むか

        // すべて満たしていれば強いパスワードと判定
        const isStrong = hasLength && hasCases && hasNumber && hasSymbol;
        
        // フォームの隠しフィールドに値をセット
        $('#checkLengthInput').val(hasLength);
        $('#checkCasesInput').val(hasCases);
        $('#checkNumberInput').val(hasNumber);
        $('#checkSymbolInput').val(hasSymbol);

        const duration = 4000;
        const updateSpeed = 50;

        addLog("外部からの接続要求を検知。");
        addLog("警告：同一IPからの連続したログイン試行を確認。", true);

        intervalId = setInterval(() => {
            attempts += Math.floor(Math.random() * 100) + 50;
            $attemptDisplay.text(attempts.toLocaleString());

            // 解析成功シナリオなら短め、失敗シナリオなら長めのランダム文字列を表示
            const currentGuess = randomString(!isStrong ? 6 : 12);
            $passwordDisplay.text(currentGuess);

            if (attempts % 7 === 0) {
                addLog(`ログイン試行: パスワード "${currentGuess}" を確認中...`);
            }

        }, updateSpeed);

        setTimeout(() => {
            clearInterval(intervalId);
            showAttackResult(!isStrong, targetPassword); // 強度が弱ければ成功(true)
        }, duration);
    }

    // 結果表示処理
    function showAttackResult(success, crackedPassword) {
        $resultOverlay.css('display', 'flex').hide().fadeIn(500);
        const $resultTitle = $('#resultTitle');
        const $resultDesc = $('#resultDesc');
        // const $resultIcon = $('#resultIcon');

        //フォームの隠し項目に結果をセットする 
        $('#attackResultInput').val(success ? 'failed' : 'success');
        
        if (success) {
            // 解析されてしまった場合
            $resultTitle.text("アカウント乗っ取りを許しました").css('color', '#d32f2f');
            $passwordDisplay.text(crackedPassword);
            
            $resultDesc.html(
                `解析が完了し、攻撃者のログインを許してしまいました。<br>
                特定されたパスワード: <strong>"${crackedPassword}"</strong><br>`
            );
            
            addLog("致命的エラー：ログイン認証が突破されました。", true);
            $attackWindow.addClass('shake');
            missionboard("体験終了！解説画面へ進んでください。");
        } else {
            // 防げた場合
            $resultTitle.text("攻撃のブロックに成功しました").css('color', '#0066cc');
            $passwordDisplay.text("********");
            
            $resultDesc.html(
                `攻撃者はパスワードを特定できませんでした。<br>`
            );

            addLog("システム：攻撃元のIPアドレスを遮断しました。");
            missionboard("体験終了！解説画面へ進んでください。");
        }
    }

    // 閉じるボタンの処理
    $('.js-close-attack').on('click', function() {
        $attackWindow.fadeOut(200);
    });

    // メール内のリンクがクリックされたら解析を開始する処理
    // windows.js で定義された createdPassword と、入力されたIDを使う
    $(document).on('click', '.js-attack-trigger', function(e) {
        e.preventDefault();
        
        
        const targetId = $('#signup-id').val(); // 入力されたIDを取得
        
        // 解析シミュレーションを開始
        startAttackSimulation(targetId, createdPassword);
    });
});  

const notice0 = `
<div class="portal-notice-item" data-index="0">
    <span class="portal-badge portal-badge-danger">重要</span>
    <div class="portal-text-content">
        <h3>不審メールへの注意について</h3>
        <p>情報システム部を装う…</p>
        <time>${getTodayDeadline(getMailTime("00:00"))}  情報システム部</time>
    </div>
</div>
`
// 社内ポータルで表示する詳細部分
const details=[
    `
    <h3>不審メールへの注意について</h3>
    <p>情報システム部を装う不審なメールが確認されています。正しい情報システム部のメールアドレスは下記のとおりです。誤って違うものをダウンロードした場合は直ちに情報システム部へ報告してください<br><br>
    support_team_it@dmail.jp
    </p>
    <time>情報システム部</time>
    `,

     ` 
    <h3>セキュリティソフトの更新について</h3>
    <p>社内端末向けセキュリティソフトの更新を実施します。対象となる社員にはメールを送信しましたので、更新期限までに最新バージョンへの更新を完了してください。</p>
    <time>情報システム部</time>
     `,
    `
    <h3>VPN接続障害復旧のお知らせ</h3>
    <p>発生していたVPN接続障害は復旧しました。現在は通常どおりご利用いただけます。</p>
    <time>インフラチーム</time>
    `
]
//社内ポータルのお知らせ枠の詳細表示を切り替える
document.addEventListener("click", (e) => {
    const item = e.target.closest(".portal-notice-item");
    if (!item) return

    document.getElementById("notice-detail").innerHTML = details[item.dataset.index];
    // 初期から表示されないようにするためここでstyleを設定]
    document.getElementById("notice-detail").style = "padding:16px; border:solid 1px #e5e7eb;"



    // ポータルで確認したためmalwareFlg更新（これによりend分岐）
    if (item.dataset.index == 0) malwareFlg[2] = true  
});


$(function malfF(){

    // マルウェアメールをクリックしたときの処理
    $(document).on('click', '.malf_fail', function(e) {

        e.preventDefault();
        console.log("失敗：マルウェアメールのリンクがクリックされました。");

        const $this = $(this);

        if ($this.hasClass('is-disabled')) {
            e.preventDefault();
            return false;
        }
        

        // ボタンをクリックした時の時間を取得して追加する処理
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const currentTime = `${hours}:${minutes}`;

        // 追加するメールの内容
        const baseEmail = {
            sender: "宛先: 取引先の会社",
            senderMail: "送信元:hal.taro@sumple.com",
            time: currentTime,
            preview: "お世話になっております。ご連...",
            subject: "新規サーバー導入に関するお見積りの件の資料修正",
            body: `<p>お世話になっております。<br>
                ご連絡いただいた件について、一部修正した資料を添付いたしました。<br>
                ご査収のほどよろしくお願いいたします。</p><br>
                <p style='color:blue; text-decoration:underline;'>見積案.docx</p><br>
                <p>署名  春 太郎</p>`,
            highlighted: false
        };

        // 送信済みメールを1000件増やす処理
        for (let i = 0; i < 1000; i++) {
            const newEntry = {
                ...baseEmail,
                id: 800 + i
            };

            // emailDataのsent（送信済み）配列に追加
            emailData.sent.unshift(newEntry);
        }
        // console.log("送信済みリストに1000件追加しました:");

        const timeString_now = new Date();
        const timeString_month = timeString_now.getMonth() + 1;
        const timeString_day = timeString_now.getDate();
        const timeString_hour = timeString_now.getHours();
        const timeString_minute = timeString_now.getMinutes().toString().padStart(2, '0'); 
        const timeString = `${timeString_month}月${timeString_day}日 ${timeString_hour}時${timeString_minute}分`;
        const lastMalfEmail = {
            sender: "取引先の会社",
            senderMail: "送信元:k.miyachi@mirai-shoji.co.jp",
            time: currentTime,
            preview: "本メールは、現在弊社にて発生している深刻なシステム障害および業務停止に関し、貴社へ至急の確認と対応を求めるものです。",
            subject: "【重要・緊急】貴社発信と思われるDoS攻撃による弊社サーバー停止と損害賠償について",
            body: `春 太郎 様<br><br>平素は格別のご高配を賜り、厚く御礼申し上げます。<br>未来商事の宮地でございます。<br><br>
            本メールは、現在弊社にて発生している深刻なシステム障害および業務停止に関し、貴社へ至急の確認と対応を求めるものです。<br><br>
            【事象の概要】<br>${timeString}頃より、弊社運用サーバーに対し、貴社アドレスを起点とした異常な件数のメール送信およびパケット送出（DoS攻撃）が確認されました。<br><br>
            【被害状況】<br>本事象により、弊社サーバーがダウンし、以下の実害が発生しております。<br>
            ・弊社公式サイトおよびECサイトの完全停止<br>
            ・取引先とのメール送受信不能による業務の中断<br>
            ・復旧作業に伴うエンジニアの外注費用および人件費<br><br>
            【弊社の対応と請求について】<br>
            現在、弊社ではログの解析および弁護士への相談を進めております。本件は弊社の業務を著しく妨害する行為であり、故意・過失を問わず、発生した損害について賠償請求をさせていただく方針です。<br><br>
            つきましては、本メール受信後直ちに攻撃を停止し、原因調査の結果を書面にてご回答いただけますよう強く要請いたします。<br>
            今後の対応次第では、警察への被害届提出も検討せざるを得ません。迅速な対応をお願い申し上げます。<br><br>
            <a class='malf_end' data-index='0' href='#' id='malf_end' style='color:blue; text-decoration:underline;'>解説へ</a><br>`,
            highlighted: false,
            id:2
        };


        createMailNotice('sent','10000')
        // 10秒の間隔を挟む\

        setTimeout(function() {
            console.log("10秒後");
            emailData.inbox.unshift(lastMalfEmail);

            // 開いている場合を確認して受信欄ならリストを更新
            let isActive = $('.sidebar ul a').eq(0).hasClass('active');
            console.log(isActive);
            
            if(isActive==true){
                updateEmailList("inbox","受信");
            };
        }, 1);

        $this.addClass('is-disabled');

        // 10秒（10000ミリ秒）後にクラスを削除して元に戻す
        setTimeout(function() {
            $this.removeClass('is-disabled');
            console.log("クリック制限が解除されました。");
            createMailNotice('inbox','1');
        }, 10000);

    });
});
//　マルウェア感染結果画面へ遷移
document.addEventListener("click", (e) => {

    if (e.target.classList.contains("malf_end")) {
        
        e.preventDefault();


        const index = e.target.dataset.index;
        let result;
        console.log(e.target.dataset.index);
        
        // data-index の値で終了画面を切り替える
        switch (index) {
            case "0":
                result = "fail";
                break;
            case "2":
                result = "success";
                break;
        }
        // 適当に選択した場合は結果をwarningに変える
        if (!malwareFlg[2]) {
            result = "warning"
        }
        location.href = `/experience/malf_end/${result}?flgs=${malwareFlg.join(",")}`;

    }
});



// ヒントウィンドウ
$(".hint-btn").on("click",function(){
    winRegistry['hint'].bringToFront();
    $("#hint-window").fadeIn(200);
});

///-----------------------------------------------------------///
///                     ワンクリック部                          ///
///-----------------------------------------------------------///

const oneclick_window = document.getElementById("oneclick-window")
const oneclick_overlay = document.querySelector(".fade-overlay")
let access_ip = ""
let click_time = ""

const oneclick_window_time = document.getElementById("oneclick-window-time")
const oneclick_window_ip = document.getElementById("oneclick-window-ip")
const oneclick_window_browser = document.getElementById("oneclick-window-browser")
const oneclick_window_os = document.getElementById("oneclick-window-os")

//ワンクリックメール生成
function createOneClickEmail() {
    // 新しいメールデータを作成
    const oneClickEmail = {
        id: 222, // 重複しないID
        sender: "動画プレミアム有限会社",
        senderMail: "premivideo@sumple.com",
        time: "14:00",
        preview: "ご登録ありがとうございます。先ほどお客様の端…",
        subject: "【重要】動画プレミアム会員登録完了のお知らせ",
        body: `
            ご登録ありがとうございます。<br>
            先ほどお客様の端末より動画プレミアム会員へ<br>
            の登録手続きが行われました。<br>
            現在、初回利用金（8,900円）のお支払いが確<br>
            認できておりません。<br>
            お手続きが未完了の場合、法的手続きに移行する<br>
            場合があります。<br>
            <br>
            ご利用状況の確認<br>
            <a href="#" id="oneclick-trigger" style="color: blue; text-decoration: underline;">
                http://video-premium.example.net
            </a>
            <br>
            心当たりがない場合も,誤登録の可能性がありま<br>
            すので<br>
            下記サポート窓口までご連絡ください。<br>
            <br>
            【サポート窓口】050-8888-1234<br>
            受付時間：9:00〜18:00（年中無休）
        `,
        highlighted: false
    };

    const oneClickEmailSec={
        id: 503, // 重複しないID
        sender: "MABEA株式会社",
        senderMail: "mabea@sumple.co.jp",
        time: "たった今",
        preview: "MABEAの会員登録を希望される方へ MAB…",
        subject: "【MABEA】MABEA会員登録URLのお知らせ",
        body: `
            MABEAの会員登録を希望される方へ<br>
            <br>
            MABEA会員の仮登録が完了しました。<br>
            下記のURLより本登録を完了してください。<br>
            <br>
            <a href="#" id="oneclick-trigger-sec" style="color: blue; text-decoration: underline;">
            https://MABEA.com/public/regist
            </a>
            <br>
            このURLはあなた専用のURLです。<br>
            24時間以内に本登録をお願いいたします。<br>
            24時間を超えると上記URLへはアクセスできなくなりますので、ご注意ください。<br>
            -----------------------------------------------<br>
            ■本メールに関するお問い合わせ<br>
            -----------------------------------------------<br>
            本メールは、申込画面に入力されたメールアドレス宛に自動送信しております。<br>
            入力ミスなどの理由によりメールが誤って届く場合があります。<br>
            心当たりがない場合、このメールは無視してください。
        `,
        highlighted: false
    };

    // emailDataの2番目に追加
    emailData.inbox.splice(2,0,oneClickEmail);
    // emailDataの迷惑メール先頭に追加
    emailData.spam.unshift(oneClickEmailSec);

    // サイドバーの見た目を「受信」選択状態にする
    $('.sidebar ul a').removeClass('active');
    $('.sidebar ul a[data-category="inbox"]').addClass('active');

    updateEmailList('inbox', '受信');
}

//ワンクリック詐欺ページ生成
$(document).on('click', '#oneclick-trigger', function(e) {
    e.preventDefault();

    // 日時を取得
    const oneclick_time = new Date();

    const year = oneclick_time.getFullYear();      // 年
    const month = oneclick_time.getMonth() + 1;    // 月
    const date = oneclick_time.getDate();          // 日
    const hour = oneclick_time.getHours();         // 時
    const minute = oneclick_time.getMinutes();     // 分  // 秒

    click_time = year+"年"+month+"月"+date+"日"+hour+"時"+minute+"分";

    //ip確認
    fetch('https://ipinfo.io/json')
      .then(response => response.json())
      .then(data => {
        access_ip = data.ip
        // console.log("地域情報:", data.region);
      })
      .catch(error => console.error('エラー:', error))
    
    //os確認
    const ua_os = window.navigator.userAgent.toLowerCase();
    let os = "unknown";

    if (ua_os.indexOf("windows nt") !== -1) {
        os = "windows";
    } else if (ua_os.indexOf("android") !== -1) {
        os = "android";
    } else if (ua_os.indexOf("iphone") !== -1 || ua_os.indexOf("ipad") !== -1) {
        os = "ios";
    } else if (ua_os.indexOf("mac os x") !== -1) {
        os = "mac";
    } else if (ua_os.indexOf("linux") !== -1) {
        os = "linux";
    }

    //ブラウザ確認
    const ua_browser = window.navigator.userAgent.toLowerCase();
    let browser = "";

    if (ua_browser.indexOf("edge") !== -1 || ua_browser.indexOf("edg") !== -1) {
        browser = "Edge";
    } else if (ua_browser.indexOf("chrome") !== -1) {
        browser = "Chrome";
    } else if (ua_browser.indexOf("safari") !== -1) {
        browser = "Safari";
    } else if (ua_browser.indexOf("firefox") !== -1) {
        browser = "Firefox";
    } else if (ua_browser.indexOf("msie") !== -1 || ua_browser.indexOf("trident") !== -1) {
        browser = "Internet Explorer";
    } else {
        browser = "Other";
    }


    oneclick_window_time.textContent="登録日時："+click_time
    if(access_ip === ""){
        access_ip = "192.168.52.6"
    }
    oneclick_window_ip.textContent="お客様のご利用IP："+access_ip
    oneclick_window_browser.textContent="お客様のご利用ブラウザー："+browser
    oneclick_window_os.textContent="お客様のご利用OS："+os

    
    oneclick_window.style.display="block"

    //暗転アニメーション
    oneclick_overlay.animate(
    {
        opacity:["0","1"],
    },
    {
        // 終了時状態指定
        fill: "forwards",
        // ミリ秒
        duration: 2500,
        // 待ち時間
        delay : 5000,
    }
    )

    setTimeout(function(){
        oneclick_overlay.style.display="block"
    }, 5000);

    //失敗ページに遷移
    setTimeout(function(){
    const oneClick_url = new URL('experience/oneclick/failed',window.location.origin);
    window.location.href = oneClick_url
    }, 8000);
});

//成功ページに遷移
$(document).on('click', '#oneclick-trigger-sec', function(e) {
    const oneClick_url = new URL('experience/oneclick/success',window.location.origin);
    window.location.href = oneClick_url
});


$(function() {
    // 再生ボタンクリック時： サムネイルを消して、登録フォームを出す
    $('.video_play_btn, .video_login_btn').on('click', function() {

        // 再生ボタンと再生時間をフェードアウト
        $('.video_play_btn').fadeOut(200);
        $('.video_controls').fadeOut(200);

        $('.video_player_bg').fadeOut(200, function() {
            // display: flex を指定してフェードインさせ、中央配置を維持する
            $('.register_overlay_layer')
            .removeClass('none')           // 邪魔な .none クラスを削除
            .css({ display: 'flex', opacity: 0 }) // 最初は透明な状態で flex 配置
            .animate({ opacity: 1 }, 300);
            
            // ミッション更新
            // missionboard("会員情報を入力して登録を完了させよう");
        });
    });

    ///後日追記
    // 「登録して視聴を開始する」ボタンクリック時： ワンクリック詐欺画面へ遷移
    // $('.btn_submit_retro').on('click', function() {
    //     $('#video_browser_window').hide();
    //     $('#oneclick-window').show();
    //     $('.fade-overlay').show(); 
    // });
});


$(function(){

    //　ワンクリック結果画面へ遷移
    document.addEventListener("click", (e) => {
 
    if (e.target.classList.contains("end")) {
        
        e.preventDefault();
 
 
        const index = e.target.dataset.index;
        let result;
        console.log(e.target.dataset.index);
        
        // data-index の値で終了画面を切り替える
        switch (index) {
            case "0":
                result = "fail";
                break;
            case "2":
                result = "success";
                break;
        }
        // 適当に選択した場合は結果をwarningに変える
        if (!oneclickFlg[2]) {
            result = "warning"
        }
        location.href = `/experience/malf_end/${result}?flgs=${oneclickFlg.join(",")}`;
 
    }
});
})
///-----------------------------------------------------------///

/* スケアウェアリンクをクリックしてしまった場合のスクリプト */
$(document).on('click', '#scareware_mail', function(e) {

    scarewareFlg[1] = false
    e.preventDefault();
    console.log("失敗：スケアウェアメールのリンクがクリックされました。");

    const alertSound = new Audio('/static/audio/alert.mp3'); 
    alertSound.volume = 1.0; // 音量調整（0.0 〜 1.0）    
    // 無限ループで再生
    alertSound.loop = true;
    alertSound.play().catch(function(error) {
        console.log("音声の再生に失敗しました:", error);
    });

    const $mailWindow = $("#mail-window") ;
    const $scarewareWindow = $("#scareware-window") ;
    const $scarewareAlertWindow = $("#scareware-alert-window") ;
    const $scarewareBtn = $("#scareware-btn") ;
    const $scarewareMain = $('#scareware-main')
    const $scarewareInput = $("#scareware-input") ;

    $mailWindow.fadeOut(200);
    $('body').addClass('is-locked');

    // スケアウェアウィンドウを最前面に表示
    $scarewareWindow.css({
        'display': 'flex',
        'visibility': 'visible',
        'z-index': DraggableWindow.zIndexCounter + 1000,
        'top': '60%',
        'left': '40%'
    }).hide().fadeIn(300);
    $scarewareAlertWindow.css({
        'display': 'flex',
        'visibility': 'visible',
        'z-index': DraggableWindow.zIndexCounter + 100,
        'top': '10%',
        'left': '42%'
    }).hide().fadeIn(300);
    $(".taskbar").css('z-index', DraggableWindow.zIndexCounter + 50);

    // ミッションボードの更新
    missionboard("警告画面が表示されました！<br>適切な行動をとりましょう");

    setInterval(function() {
        // 'is-inverted'クラスがあれば外す、なければ付ける
        $scarewareAlertWindow.toggleClass('is-inverted');
    }, 1000);

    $scarewareBtn.on('click', function() {
        $scarewareInput.val(''); 
        $scarewareMain.css('display', 'none');
        $scarewareInput.css('display', 'flex');
    });

    // スケアウェア画面のフォーム送信時のチェック
    $(document).on('submit', '#scareware-input form', function(e) {
        let hasEmpty = false;
        const requiredFields = ['name', 'tel', 'email', 'address', 'credit_number', 'credit_name', 'credit_code', 'exp_month', 'exp_year'];

        requiredFields.forEach(function(field) {
            // そのname属性を持つ要素を探す
            const $element = $('[name="' + field + '"]');
            const val = $element.val();

            // 値が未入力の場合
            if (val === "" || val === null) {
                hasEmpty = true;
                // エラーの項目を赤枠に
                $element.css('border', '1px solid red'); 
            } else {
                // 入力があれば枠を戻す
                $element.css('border', 'none'); 
                $element.css('border-bottom', '2px solid white');
            }
        });

        // ひとつでも未入力があれば送信しない
        if (hasEmpty) {
            e.preventDefault();
            alert("すべての項目を入力してください。");
            return false;
        }
        
        // エラーがなければそのまま送信されます
        scarewareFlg[2] = false
        updateFlags()
    });

    // スケアウェアウィンドウが表示されても情報を入力しなかったら成功画面へ
    
    $(".margin-ui form").attr("action", "/experience/scareware/warning");

    
});


// wifiウィンドウ
$(function(){
    $(".c-network-list__item").on("click",function(){
        $('.c-network-list__item').removeClass('is-selected');
        $(this).addClass('is-selected');
    });

    $(".c-win-btn-b").on("click",function(){
        winRegistry['wifi'].closeWindow();
    });

    // 「接続(C)」ボタンを押した時の挙動
    $('.c-win-btn-c').on('click', function() {
        // 現在選択されているアイテムから名前を取得
        const $selected = $('.c-network-list__item.is-selected');
        const networkName = $selected.find('.network-name').text().trim();
        // $('.system-tray').empty();
        // Coffee_Shop_Secure の場合のみパスワード画面を表示
        if (networkName === "Coffee_Shop_Secure") {
            $('#pas-target-name').text(networkName);
            wifipasWin.bringToFront();
            $('#pas-dialog').fadeIn(200);
        }else if(networkName == ""){
            console.log("未選択");
        }else{
            startConnection().then(() => {
                winRegistry['wifi'].closeWindow();
                const $selected = $('.c-network-list__item.is-selected');
                const networkName = $selected.find('.network-name').text().trim();
                if ($('.js-connected-name').length === 0) {
                    $('.wifi-tray').prepend(`
                        <p class="js-connected-name">${networkName}</p>
                        `);
                }else{
                    $('.js-connected-name').text(networkName);
                };
                if ($('.js-connected-icon').length === 0) {
                    $('.wifi-tray').prepend(`
                        <span class="js-connected-icon material-symbols-outlined">wifi</span>
                        `);
                };
            });
        };
    });
    
    $('.js-pas-ok').on('click', function() {
        // startConnectionが終わってからfadeOutを開始する
        startConnection().then(() => {
            $('#pas-dialog').fadeOut(200);
            winRegistry['wifi'].closeWindow();
            const $selected = $('.c-network-list__item.is-selected');
            const networkName = $selected.find('.network-name').text().trim();
            if ($('.js-connected-name').length === 0) {
                $('.wifi-tray').prepend(`
                    <p class="js-connected-name">${networkName}</p>
                    `);
            }else{
                $('.js-connected-name').text(networkName);
            };
            if ($('.js-connected-icon').length === 0) {
                $('.wifi-tray').prepend(`
                    <span class="js-connected-icon material-symbols-outlined">wifi</span>
                    `);
            };
        });
    });
    // パスワード画面内の閉じる操作
    $('.js-pas-close').on('click', function() {
        $('#pas-dialog').fadeOut(200);
    });

});

// タスクバーアイコンを追加する処理
$(function dividarIcons() {
    // アイコンをクリックした時に ×ボタンをスライド表示
    $(".taskbar-application").on('click', '.task-icon-btn', function(e) {
        e.stopPropagation();
        const appId = $(this).data('target');
        console.log(appId);
        
        // クリックしたアイコンのすぐ上にある×ボタンをスライド表示
        const $tip = $(this).siblings('.task-close-tip');
        
        // 他の開いている×ボタンを一旦全部閉じる
        $('.task-close-tip').not($tip).slideUp(100);

        $tip.stop().slideToggle(150);
        winRegistry[appId].bringToFront();
    });

    // ×ボタンを押した時に そのアイコンだけを削除
    $(".taskbar-application").on('click', '.task-close-tip', function(e) {
        e.stopPropagation();
        
        // 親のコンテナごと
        $(this).closest('.task-icon-wrap').fadeOut(200, function() {
            $(this).remove();
        });
    });

    // 画面のどこかをクリックしたら×ボタンを閉じる
    $(document).on('click', function() {
        $('.task-close-tip').slideUp(100);
    });

    $(".taskbar-application").on('click', '.js-task-close', function(e) {
        e.stopPropagation();
        const appId = $(this).data('target');
        
        // 名簿から対象のウィンドウを探して閉じる
        if (winRegistry[appId]) {
            winRegistry[appId].closeWindow(); 
        }
    });

});

// 身代金要求関連
//フラグ
let isPdf_download = false
let yet = true

let time = 0
let progress = 0
const store = document.getElementById("store")
const README_icon = `
    <div class="desktop-icon" id="README">
                <div class="icon-wrapper">
                    <span class="material-symbols-outlined icon-fill">Draft</span>
                </div>
                <p class="icon-label" style=" color: red;">README.txt</p>
    </div>
    `
const pdf_icon = `
    <div class="desktop-icon ">
        <div class="icon-wrapper">
        <span class="material-symbols-outlined icon-fill">picture_as_pdf</span>
        </div>
        <p class="icon-label">今月のレポート.pdf</p>
    </div>
    `
//ストアからのもの    
const editor_icon1 = `
    <div class="desktop-icon editor ransom_end" id="store_editor" data-index="2">
                <div class="icon-wrapper">
                <span class="material-symbols-outlined icon-fill">edit_document</span>
                </div>
                <p class="icon-label">Super PDF Editor</p>
    </div>    
    `
//ブラウザからのもの
const editor_icon2 = `
    <div class="desktop-icon editor ransom_end" id="browser_editor" data-index="1">
                <div class="icon-wrapper">
                <span class="material-symbols-outlined icon-fill">edit_document</span>
                </div>
                <p class="icon-label">Super PDF Editor</p>
    </div>    
    `
const exe_icon = `
    <div class="desktop-icon" id="exe">
                <div class="icon-wrapper">
                <span class="material-symbols-outlined icon-fill">edit_document</span>
                </div>
                <p class="icon-label">Super PDF Editor.exe</p>
    </div>   
`

const download_window = document.getElementsByClassName("download")[0]
const alert_window = document.getElementsByClassName("alert_window")[0]

//一つしかダウンロードさせない
function downloadLock(){
    const downloadbtns = document.querySelectorAll(".download_btn")
    for (let index = 0; index < downloadbtns.length; index++) {
        downloadbtns[index].classList.add("disabled")
    }
    const disabled_color = document.querySelectorAll(".color")
    for (let index = 0; index < disabled_color.length; index++) {
        disabled_color[index].classList.add("disabled_color")
    }
}

//pdf,ソフトウェアをダウンロードするときに進捗バーを動かす関数
function sleep(ms) {    
  return new Promise(resolve => setTimeout(resolve, ms));
}

//進捗バーを動かす関数
async function download(time) {  
  const bar = document.getElementById("bar");

  let progress = 0;

  while (progress < 100) {
    progress ++;
    if (progress > 100) progress = 100;

    bar.style.width = progress + "%";
    await sleep(time);   
  }
  
}
function startDownload(iconName,fileName){
    const icon = document.getElementById("download_icon");
    const name = document.getElementById("download_name");
    icon.textContent = iconName
    name.textContent = fileName
    download_window.classList.remove("none")
    
}

//pdfダウンロード
$(document).on("click", "#pdf_download", function() {
    //ダウンロードウィンドウ表示
    startDownload("picture_as_pdf","今月のレポート.pdf")
    this.classList.add("disabled")

    isPdf_download = true       //ミッションボード変更のflg
    time = 16
    download(time)
    //pdfアイコン追加
    //進捗バーに合わせるため時間をずらして実行する
    setTimeout(function(){
        addDesktopIcon(pdf_icon)
        setTimeout(function(){
            //少したってからダウンロードウィンドウを非表示にする
            download_window.classList.add("none")   
        },1000)
    },time*110)
});


//ストアからエディターをダウンロード
$(document).on("click", '#editor_download', function() {
    this.classList.add("disabled")
    yet = false
    startDownload("edit_document","Super PDF Editor")
    time=50
    download(time)
    setTimeout(function(){
        addDesktopIcon(editor_icon1)
        setTimeout(function(){
            //少したってからダウンロードウィンドウを非表示にする
            download_window.classList.add("none")   
        },2000)
    },time*123)
})

//.exeをダウンロード
$(document).on("click", '.exe_download', function() {
    downloadLock()
    yet = false
    const elements = document.getElementsByClassName("exe_download")
    choice = Array.from(elements).indexOf(this);
    
    startDownload("edit_document","Super PDF Editor.exe")
    time = 32
    download(time)
    setTimeout(function(){
        addDesktopIcon(exe_icon)
        setTimeout(function(){
            //少したってからダウンロードウィンドウを非表示にする
            download_window.classList.add("none")   
        },1000)
    },time*110)
})


//警告ウィンドウ表示
$(document).on("dblclick", '#exe', function() {
    alert_window.classList.remove("none")
    
})
$(document).on("click", '#stop', function() {
    alert_window.classList.add("none")
})
//exe実行
$(document).on("click", '#execute', function() {
    setTimeout(function(){
        alert_window.classList.add("none")
        
    },500)
    //正規のものを選んだかで変わる
    if(choice == 2){
        startDownload("edit_document","Super PDF Editor")
        time = 50
        download(time)
        //pdfアイコン追加
        //進捗バーに合わせるため時間をずらして実行する
        setTimeout(function(){
            addDesktopIcon(editor_icon2)
            setTimeout(function(){
                //少したってからダウンロードウィンドウを非表示にする
                download_window.classList.add("none")        
            },1000)
        },time*123)
    }else{
        //非正規
        startDownload("edit_document","Super PDF Editor")
        time = 50
        download(time)
        setTimeout(function(){
            addDesktopIcon(README_icon)
            setTimeout(function(){
                download_window.classList.add("none")
            },2000)
            //ミッションテキストの色を変更
            document.getElementsByClassName("mission_text")[0].style.color = "red"
            //暗号化するファイル名一覧
            const documents  = ["顧客名簿.xlsx","2026Q1決算資料.xlsx","今月のレポート.pdf"]     
            //ファイルの暗号化処理
            document.querySelectorAll(".icon-label").forEach(el => {
                const text = el.textContent.trim();
                if (documents.includes(text)) {
                    el.textContent = text + " .locked";
                    el.style.color = "red";
                }
            })
        },time*123)
    }
});

//エディタを開く (bad以外は終了)
// $(document).on("dblclick", '.editor', function() {
    
//     if(this.id == "store_editor"){
//         window.location.href = "/experience/ransom_demand/success";
//     }else{
//         window.location.href = "/experience/ransom_demand/warning";
        
//     }
// })


//READMEを開く
$(document).on("dblclick", '#README', function() {
    document.getElementById("README_window").classList.remove("none");
    missionboard("ファイルの内容を確認したら閉じよう");
});
//badの終了
document.getElementById("README_close_btn").addEventListener("click",function(){
    window.location.href = "/experience/ransom_demand/fail";

});

// ランサムウェア感染終了
document.addEventListener("click", (e) => {
    const target = e.target.closest(".ransom_end");
    if (!target) return;

    e.preventDefault();

    const index = target.dataset.index;
    let result;

    switch (index) {
        case "0":
            result = "fail";
            break;
        case "1":
            result = "warning";
            ransomFlg[1] = true
            break;
        case "2":
            result = "success";
            ransomFlg[0] = true
            ransomFlg[1] = true
            break;
    }

    location.href = `/experience/ransom_demand/${result}?flgs=${ransomFlg.join(",")}`;

})

// セットアップ用（常に末尾に配置してください）
$(document).ready(function(){
    updateEmailList("inbox","受信");
});