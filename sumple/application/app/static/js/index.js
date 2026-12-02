$(function() {
    // 1. スクロール時のヘッダー背景色変更
    $(window).on('scroll', function() {
        const $header = $('.site-header');
        if ($(this).scrollTop() > 50) {
            $header.css('background-color', 'rgba(255, 255, 255, 0.8)');
        } else {
            $header.css('background-color', 'rgba(255, 255, 255, 0.1)');
        }
    });

    // 2. モバイルメニューボタンのクリック
    $('.mobile-menu-trigger').on('click', function() {
        console.log('Mobile menu toggled');
    });

    // 3. ボタンのホバー時のアイコンアニメーション
    $('.btn').hover(
        function() {
            $(this).find('.material-symbols-outlined').css('transform', 'translateX(4px)');
        },
        function() {
            $(this).find('.material-symbols-outlined').css('transform', 'translateX(0)');
        }
    );


});