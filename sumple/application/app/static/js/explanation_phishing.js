const btn = document.getElementById('mailbox_open');
const img1 = document.getElementById('image1');
const img2 = document.getElementById('image2');
const firstSection = document.getElementById('first_explanation');
const nextSection = document.getElementById('next_explanation');
const readLink = document.getElementById('read_explanation');

const img1NewSrc = btn.dataset.imgMailbox;
const finalImageSrc = btn.dataset.imgFake;

const phishing_symbol = document.getElementById("phishing-symbol")

let isResultMode = false;

function saveExplanationRecord() {
    const currentExplanationId = 8; 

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

btn.addEventListener('click', function() {

    if (isResultMode) {
        phishing_symbol.textContent="arrow_forward_ios"

        firstSection.style.display = "none" ;
        nextSection.style.display = "block";
        saveExplanationRecord();
        return;
    }

    // ポストと封筒の画像に変更しボタンを消す
    img1.src = img1NewSrc;        
    img2.style.display = "block";
    // btn.style.display = "none";
    btn.style.visibility = "hidden";

    setTimeout(function() {
        
        // 手紙の画像のみに変更
        img1.style.display = "none";
        img2.src = finalImageSrc;
        img2.style.position = "static"; 
        img2.style.width = "70%";
        img2.style.margin = "0 auto";

        // ボタンの文字を変更
        btn.textContent = "それは困る！";
        // btn.style.display = "inline-block";
        btn.style.visibility = "visible";

        isResultMode = true;
        

    }, 3000);

});

readLink.addEventListener('click', function(event) {
    event.preventDefault();
    phishing_symbol.textContent="arrow_forward_ios"

    firstSection.style.display = "none";
    nextSection.style.display = "block";

    saveExplanationRecord();
});