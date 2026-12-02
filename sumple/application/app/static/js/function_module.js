// ミッションボードの文字を変更する関数
const $mission = $(".mission_text")
export function missionboard(msg) {
    $mission.removeClass("is-visible");

    // 少しだけ待機
    setTimeout(function() {
        // 文字を書き換える
        $mission.html(msg);
        $mission.addClass("is-visible");
    }, 50);
};



export function showLockAlert() {
    const $container = $('#lock-alert-container');
    const alertHtml = `
        <div class="lock_alert">
            <h2>この機能は現在ロックされています。</h2>
        </div>
    `;
    const $newAlert = $(alertHtml);

    // 新しい通知を追加
    $container.prepend($newAlert);

    // 表示アニメーションを少し遅らせて実行
    setTimeout(() => $newAlert.addClass('is-show'), 10);

    // 最大数（2つ）を超えたら古いものを削除
    const $currentAlerts = $container.find('.lock_alert');
    if ($currentAlerts.length > 2) {
        // 一番古い（配列の最後にある）要素をフェードアウトさせて消す
        $currentAlerts.last().removeClass('is-show').delay(400).queue(function() {
            $(this).remove();
        });
    }

    // 一定時間（3秒）で自動消去
    setTimeout(() => {
        if ($newAlert.parent().length) {
            $newAlert.removeClass('is-show').delay(400).queue(function() {
                $(this).remove();
            });
        }
    }, 3000);
};