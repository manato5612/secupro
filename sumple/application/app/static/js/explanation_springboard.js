const btn = document.getElementById('btn');
const imageBox = document.querySelector('.image-box');
const img1 = document.getElementById('image1');
const img2 = document.getElementById('image2');
const firstSection = document.getElementById('first_explanation');
const nextSection = document.getElementById('next_explanation');
const readLink = document.getElementById('read_explanation');

const springboard_Symbol = document.getElementById("springboard-symbol")

function saveExplanationRecord() {
    const currentExplanationId = 9; 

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

window.addEventListener('load', function() {
    
    setTimeout(function() {
        // 吹き出しを表示する
        imageBox.classList.add('active');
    }, 3000);

});

btn.addEventListener('click', function() {
    springboard_Symbol.textContent="arrow_forward_ios"
    firstSection.style.display = "none" ;
    nextSection.style.display = "block";
    saveExplanationRecord();
});

readLink.addEventListener('click', function(event) {
    event.preventDefault();
    springboard_Symbol.textContent="arrow_forward_ios"

    firstSection.style.display = "none";
    nextSection.style.display = "block";
    saveExplanationRecord();
});