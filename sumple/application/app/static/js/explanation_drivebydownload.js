const firstSection = document.getElementById('first_explanation');
const nextSection = document.getElementById('next_explanation');
const btn = document.getElementById('next_screen');
const readLink = document.getElementById('read_explanation');
const drive_back = document.getElementById("drive_symbol");

let isResultMode = false;

function saveExplanationRecord() {
    const currentExplanationId = 10; 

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
        firstSection.style.display = "none" ;
        nextSection.style.display = "block";
        drive_back.textContent="arrow_forward_ios";
        saveExplanationRecord();
        return;
});



readLink.addEventListener('click', function(event) {
    event.preventDefault();
    
    firstSection.style.display = "none";
    nextSection.style.display = "block";
    drive_back.textContent="arrow_forward_ios";
    saveExplanationRecord();
});
