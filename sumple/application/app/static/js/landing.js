document.addEventListener('DOMContentLoaded', () => {
    // スクロール検知の設定
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // 要素が20%見えたらアニメーションを発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 画面内に入った場合
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // 上にスクロールして戻っても消えないように
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // .fade-up クラスを持つすべての要素を取得
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // ボトムセクションの検知
    const bottomSection = document.querySelector('.bottom-section');
    const header = document.querySelector('.header');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    const bottomObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // ボトムセクションが見えたら隠す
                header.classList.add('is-hidden');
                scrollIndicator.classList.add('is-hidden');
            } else {
                // ボトムセクションから離れたら表示する
                header.classList.remove('is-hidden');
                scrollIndicator.classList.remove('is-hidden');
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // ボトムセクションが10%画面に入ったら発火
    });

    if (bottomSection && header && scrollIndicator) {
        bottomObserver.observe(bottomSection);
    }

    // 左側ビジュアルの切り替え処理
    const contentSections = document.querySelectorAll('.content-section');
    const visuals = document.querySelectorAll('.visual-content');
    const horizPagination = document.getElementById('horiz-pagination');
    let currentSliderIndex = 0;

    const visualObserverOptions = {
        root: null,
        rootMargin: '-5% 0px -85% 0px', // 画面のちょうど中央
        threshold: 0
    };

    const visualObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const isSlider = entry.target.classList.contains('slider-section');
                
                // ドットナビゲーション
                if (horizPagination) {
                    if (isSlider) {
                        horizPagination.classList.add('is-active');
                    } else {
                        horizPagination.classList.remove('is-active');
                    }
                }

                let targetId = entry.target.getAttribute('data-target');
                
                // スライダーの場合は現在選択されているインデックスに応じる
                if (isSlider) {
                    targetId = currentSliderIndex === 0 ? 'vis-4' : 'vis-5';
                }
                
                visuals.forEach(v => v.classList.remove('is-active'));
                const targetVisual = document.getElementById(targetId);
                if (targetVisual) {
                    targetVisual.classList.add('is-active');
                }

                // 各セクションのアクティブ状態を更新
                contentSections.forEach(sec => sec.classList.remove('is-centered'));
                entry.target.classList.add('is-centered');
            }
        });
    }, visualObserverOptions);

    contentSections.forEach(sec => visualObserver.observe(sec));

    // ドットクリックによる切り替え処理 
    const sliderTrack = document.getElementById('slider-track');
    const horizDots = document.querySelectorAll('.horizontal-pagination .dot');
    
    if (sliderTrack && horizDots.length > 0) {
        horizDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                currentSliderIndex = index;
                
                // トラックを横にスライド
                sliderTrack.style.transform = `translateX(-${index * 50}%)`;
                
                // ドットのアクティブ状態を更新
                horizDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');

                // 左側のビジュアルも連動して切り替え
                visuals.forEach(v => v.classList.remove('is-active'));
                const targetId = index === 0 ? 'vis-4' : 'vis-5';
                const targetVisual = document.getElementById(targetId);
                if (targetVisual) {
                    targetVisual.classList.add('is-active');
                }
            });
        });
    }
});