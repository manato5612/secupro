const password_analysis_symbol = document.getElementById("password_analysis-symbol")

//choicedがついているliの添え字を返す関数
function getChoicedIndex() {
  const lis = document.querySelectorAll("li");

  for (let i = 0; i < lis.length; i++) {
    if (lis[i].classList.contains("choiced")) {
      return i;  // 見つかった添え字
    }
  }

  return -1; // 見つからなかった場合
}


const explanationCategoryIds = [1, 2, 3]; 

function saveExplanationRecord(explanationId) {
    fetch('/explanation/make_record', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ explanation_id: explanationId })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        if (data.status === 'guest') {
            console.log('お知らせ:', data.message);
        } else if (data.status === 'saved') {
            console.log(`実績保存 (${explanationId}):`, data.message);
        } else if (data.error) {
            console.error('サーバーエラー:', data.error);
        }
    })
    .catch(error => {
        console.error('通信エラーまたは予期せぬエラー:', error);
    });
}

//表示ページ切替処理 
const pages = ["brute", "list", "dic"];
const allLis=document.querySelectorAll("ul li")
const detailBtns = document.querySelectorAll(".toDetail");
const backBtn = document.getElementById("back");

let num=0;
allLis.forEach((li, index) => {
  li.addEventListener("click", () => {

    // 全liのクラスをリセット
    allLis.forEach(l => {
      l.classList.remove("choiced");
      l.classList.add("other");
    });
    num=index%3
    // クリックされたliだけ choiced
    for (let index = num; index < allLis.length; index+=3) {
        allLis[index].classList.remove("other");
        allLis[index].classList.add("choiced");
    }
    

    // 全ページを非表示
    pages.forEach(id => {
      const page = document.getElementById(id);
      page.classList.remove("show");
      page.classList.add("none");
    });

    // 対応ページを表示
    const targetPage = document.getElementById(pages[index % 3]);
    targetPage.classList.remove("none");
    targetPage.classList.add("show");
  });
});

//詳細表示ボタン 

detailBtns.forEach(btn => {
  btn.addEventListener("click", () => {

    // 表示中のページ番号を取得
    const index = getChoicedIndex();

    // 全ページを消す
    pages.forEach(id => {
      document.getElementById(id).classList.remove("show");
      document.getElementById(id).classList.add("none");
    });

    // 全詳細も消す
    document.querySelectorAll(".detail").forEach(d => {
      d.classList.remove("show");
      d.classList.add("none");
    });

    // 対応する詳細を表示
    const detailId = "detail_" + pages[index];
    const targetDetail = document.getElementById(detailId);
    targetDetail.classList.remove("none");
    targetDetail.classList.add("show");

    if (index !== -1) {
        saveExplanationRecord(explanationCategoryIds[index]);
    }

    password_analysis_symbol.textContent="arrow_forward_ios"

  });
});


// 「解説を読む」ボタンのスキップ機能

// 「解説を読む」リンクの取得
const readLinks = document.querySelectorAll('[id="read_explanation"]');

readLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); 

    // 現在選択されているタブ（攻撃手法）のインデックスを取得
    const index = getChoicedIndex();

    // もし選択が見つからない場合は処理を中断
    if (index === -1) return;

    // 現在表示されているアニメーション画面をすべて非表示にする
    pages.forEach(id => {
      const page = document.getElementById(id);
      if (page) {
        page.classList.remove("show");
        page.classList.add("none");
      }
    });

    // 他の詳細ページが開いていた場合に備えて、すべての詳細を非表示にする
    document.querySelectorAll(".detail").forEach(d => {
      d.classList.remove("show");
      d.classList.add("none");
    });

    // 現在のタブに対応する詳細ページを表示する
    const detailId = "detail_" + pages[index];
    const targetDetail = document.getElementById(detailId);
    
    if (targetDetail) {
      targetDetail.classList.remove("none");
      targetDetail.classList.add("show");
    }

    saveExplanationRecord(explanationCategoryIds[index]);

    password_analysis_symbol.textContent="arrow_forward_ios"
  });
});

const select_btn=document.querySelector(".back")
const back_exp=document.getElementById("back-exp")
//戻る
// back_exp.addEventListener("click", () => {
// location.reload();
// });



//パスワード強度チェック
const eight = document.getElementById("eight");
const lg = document.getElementById("lg");
const nums = document.getElementById("num");
const ico = document.getElementById("ico");

const password=document.getElementById("password")
const gauge=document.querySelectorAll(".gauge");
const strength=document.getElementById("strength")
let feedback
let text=0
let count=0     //チェックに当てはまる個数をカウント


// 入力されたパスワードの強度チェック関数
// 数値を使っているか
function haveNumber(text) {
    if (/[0-9]/.test(text)) {
        return 1
    }
    return 0
}
// 大文字を使っているか
function haveUpper(text) {
    if (/[A-Z]/.test(text)) {
        return 1
    }
    return 0
}
// 記号（特殊文字）を使っているか
function haveSymbol(text) {
    if (/[^0-9a-zA-Z]/.test(text)) {
        return 1
    }
    return 0
}


// 入力されるたびに更新
password.addEventListener("input", () => {
    text=password.value
    
    count=0

    //文字をチェック
    //入力されてるか
    if (text.length>0) {
        count++
    }
    //文字数8以上か
    if(text.length>=8){        
        count++
        eight.textContent="check_circle"
        eight.style.color="#5BC265"
    }else{
        eight.textContent="cancel"
        eight.style.color="#E57373"
    }
    //数値があるか
    if (haveNumber(text)) {
        count++
        nums.textContent="check_circle"
        nums.style.color="#5BC265"
    }else{
        nums.textContent="cancel"
        nums.style.color="#E57373"
    }
    //アルファベット大文字があるか
    if (haveUpper(text)) {
        count++
        lg.textContent="check_circle"
        lg.style.color="#5BC265"
    }else{
        lg.textContent="cancel"
        lg.style.color="#E57373"
    }
    //記号（特殊文字があるか）
    if (haveSymbol(text)) {
        count++
        ico.textContent="check_circle"
        ico.style.color="#5BC265"
    }else{
        ico.textContent="cancel"
        ico.style.color="#E57373"
    }
    if (count==0){
        
        feedback=""
    }else{
        if (count<3) {
            feedback="危険なパスワードです"
        }else{
            if (count<4) {
                feedback="まあまあなパスワードです"
            }else{
                feedback="安全なパスワードです"
            }
        }
    }
    
    //ゲージ編集
    //テキスト初期化
    strength.textContent=""
    //クラス初期化
    for (let i = 0; i < gauge.length; i++) {
        gauge[i].classList.remove("color1")
        gauge[i].classList.remove("color2")
        gauge[i].classList.remove("color3")
    }
    //付与
    //文字の色と内容も付与
    for (let i = 0; i < count; i++) {
        if (count<3) {
            gauge[i].classList.add("color1")
            strength.style.color="#DC2626"
            strength.textContent=feedback
        }else{
            if (count<4) {
                gauge[i].classList.add("color2")
                strength.style.color="#D4E157"
                strength.textContent=feedback

            }else{
                gauge[i].classList.add("color3")
                strength.style.color="#5BC265"
                strength.textContent=feedback


            }
        }
    }
    
});


//  アニメーション部分 

// brute 
const first_screen = document.getElementById('first_screen')
const second_screen = document.getElementById('second_screen')
const therd_screen = document.getElementById('therd_screen')

const second_key_0 = document.getElementById('second_key_0')
const second_key_1 = document.getElementById('second_key_1')
const second_key_2 = document.getElementById('second_key_2')
const second_key_3 = document.getElementById('second_key_3')
const second_key_4 = document.getElementById('second_key_4')

const btn = document.getElementById('to_second');
const detail_btn = document.getElementById("to_detail")

const brute_text = document.getElementById('brute_text');

const first_bandit = document.getElementById('first_bandit');
const first_house_before = document.getElementById('first_house_before');
const therd_bandit = document.getElementById('therd_bandit');
const therd_house_after = document.getElementById('therd_house_before');

btn.addEventListener('click', function() {

    btn.disabled = true
    console.log("click")
    first_bandit.animate(
        {
            top:["60%", "35%"],
            left:["0%","45%"],
            maxWidth:["30%","15%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000
        }
    )
    first_bandit.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 2500,
        }
    )
    first_house_before.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 2500,
        }
    )

    btn.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 2500,
        }
    )


    setTimeout(function(){
        first_screen.style.display = "none"
        second_screen.style.display = "block"
        second()
    }, 4500);

});

function second(){

//  text 

    brute_text.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500
        }
    )

    setTimeout(function(){
    brute_text.textContent="この泥棒は手先がとても器用で、「0000」から「9999」までの実に1万回の試行を1秒で終わらせることができます";
    }, 1500);

    brute_text.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500,
            delay: 1500
        }
    )

// -------------------------------------------------------------------------------------------------------------------

    second_screen.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000
        }
    )

    second_key_0.animate(
        {
            top:["70%", "35%"],
            left:["10%","58%"],
            maxWidth:["10%","5%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 3000,
        }
    )

    second_key_0.animate(
        {
            top:["35%", "70%"],
            left:["58%","10%"],
            maxWidth:["5%","10%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 6000,
        }
    )

    second_key_1.animate(
        {
            top:["70%", "35%"],
            left:["25%","58%"],
            maxWidth:["10%","5%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 7000,
        }
    )

    second_key_1.animate(
        {
            top:["35%", "70%"],
            left:["58%","25%"],
            maxWidth:["5%","10%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 10000,
        }
    )

    second_key_2.animate(
        {
            top:["70%", "35%"],
            left:["40%","58%"],
            maxWidth:["10%","5%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 11000,
        }
    )

    second_key_2.animate(
        {
            top:["35%", "70%"],
            left:["58%","40%"],
            maxWidth:["5%","10%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 14000,
        }
    )

    second_key_3.animate(
        {
            top:["70%", "35%"],
            left:["55%","58%"],
            maxWidth:["10%","5%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 15000,
        }
    )

    second_key_3.animate(
        {
            top:["35%", "70%"],
            left:["58%","55%"],
            maxWidth:["5%","10%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 18000,
        }
    )

    second_key_4.animate(
        {
            top:["70%", "35%"],
            left:["70%","58%"],
            maxWidth:["10%","5%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 19000,
        }
    )

    second_key_4.animate(
        {
            top:["35%", "70%"],
            left:["58%","70%"],
            maxWidth:["5%","10%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 22000,
        }
    )

    second_screen.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 24000,
        }
    )
    setTimeout(function(){
        second_screen.style.display = "none"
        therd_screen.style.display = "block"
        therd()
    }, 26000);
}

function therd(){
    therd_screen.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000
        }
    )

    therd_bandit.animate(
        {
            top:["35%", "60%"],
            left:["45%","0%"],
            maxWidth:["15%","30%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 3000,
        }
    )

    detail_btn.animate(
        {
            opacity:["0","1"]
        },
        {
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            // 待ち時間
            delay : 6000,
        }
    )

    setTimeout(function(){
        detail_btn.disabled = false
        btn.style.display="none"
        detail_btn.style.display="block" 
    }, 6000);
}

// list

const list_screen = document.getElementById('list_screen');
const list_bandit_key = document.getElementById('list_bandit_key');
const list_house_before = document.getElementById('list_house_before');
const list_house_after = document.getElementById('list_house_after');
const list_houseA_before = document.getElementById('list_houseA_before');
const list_houseA_after = document.getElementById('list_houseA_after');
const list_houseB_before = document.getElementById('list_houseB_before');
const list_houseB_after = document.getElementById('list_houseB_after');
const list_penalty = document.getElementById('list_penalty');
const list_penaltyA = document.getElementById('list_penaltyA');
const list_penaltyB = document.getElementById('list_penaltyB');

const list_text = document.getElementById('list_text');

const list_animation_btn = document.getElementById('list_animation');
const list_change_btn = document.getElementById('list_change');
const list_detail_btn = document.getElementById('list_detail');


// click
list_animation_btn.addEventListener('click', function() {

    list_animation_btn.disabled = true;
    console.log("click");

//  text

    list_text.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500
        }
    )

    setTimeout(function(){
    list_text.textContent="泥棒がそのカギを使ってあなたの別荘など、あなたが所持している別の施設の開錠を試みています。";
    }, 1500);

    list_text.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500,
            delay: 1500
        }
    )

// -------------------------------------------------------------------------------------------------------------------
    list_bandit_key.animate(
        {
            top:["50%", "40%"],
            left:["100%","90%"],
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500
        }
    )
    list_house_before.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 2000,
        }
    )
    list_house_after.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 3000,
        }
    )

    list_penalty.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 500,
            // 待ち時間
            delay : 4000,
        }
    )

    list_animation_btn.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 0,
        }
    )

// ------------------------------------------------------------

    list_bandit_key.animate(
        {
            top:["40%", "40%"],
            left:["90%","55%"],
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500,
            // 待ち時間
            delay : 4500,
        }
    )

    list_houseA_before.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 7000,
        }
    )
    list_houseA_after.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 8000,
        }
    )

    list_penaltyA.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 500,
            // 待ち時間
            delay : 9000,
        }
    )

// --------------------------------------------------------

    list_bandit_key.animate(
        {
            top:["40%", "40%"],
            left:["55%","15%"],
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500,
            // 待ち時間
            delay : 10000,
        }
    )

    list_houseB_before.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 12000,
        }
    )
    list_houseB_after.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 13000,
        }
    )

    list_penaltyB.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 500,
            // 待ち時間
            delay : 14000,
        }
    )

    list_change_btn.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 14000,
        }
    )



    setTimeout(function(){
        list_animation_btn.style.display="none"
    }, 1000);

    setTimeout(function(){
        list_change_btn.style.display="block",
        list_change_btn.disabled = false
    }, 14000);

});
//-----------------------------------------------------------------------------------------------------------

list_change_btn.addEventListener("click",function(){

//  text ----------------------------------------------------------------------------------------------------

    list_text.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500
        }
    )

    setTimeout(function(){
    list_text.textContent="鍵穴を同じにしていると1つの鍵で他の施設にも侵入を許してしまいます";
    }, 1500);

    list_text.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500,
            delay: 1500
        }
    )

// -------------------------------------------------------------------------------------------------------------------


    list_change_btn.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 0,
        }
    )

    list_detail_btn.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 2000,
        }
    )

    setTimeout(function(){
        list_change_btn.style.display="none"
    }, 1000);

    setTimeout(function(){
        list_detail_btn.style.display="block",
        list_detail_btn.disabled = false
    }, 2000);
})


// dict

const dict_screen = document.getElementById('dict_screen');
const dict_bandit = document.getElementById('dict_bandit');
const dict_bandit_search = document.getElementById('dict_bandit_search');
const dict_house = document.getElementById('dict_house');
const dict_note = document.getElementById('dict_note');

const dict_text = document.getElementById('dict_text');

const dict_animation_btn = document.getElementById('dict_animation');
const dict_change_btn = document.getElementById('dict_change');
const dict_detail_btn = document.getElementById('dict_detail');

// click

dict_animation_btn.addEventListener("click",function(){

    dict_animation_btn.disabled = true

    dict_bandit.animate(
        {
            top:["60%", "35%"],
            left:["0%","45%"],
            maxWidth:["30%","15%"]
        },
        {
            // アニメーションスピード
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2500
        }
    )

    dict_animation_btn.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 0,
        }
    )

    setTimeout(function(){
        dict_animation_btn.style.display="none"
    }, 1000);

//

    dict_note.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1500,
            // 待ち時間
            delay : 3000,
        }
    )

    dict_change_btn.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 4500,
        }
    )

//  text 

    dict_text.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000, 
            delay : 2000
        }
    )

    setTimeout(function(){
        dict_text.textContent="合鍵の隠し場所が記されたメモ帳を見て、探しています。";
    }, 3000);

    dict_text.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            delay: 3000
        }
    )

// ----------------------------------------------------------------------------------------------------

    setTimeout(function(){
        dict_change_btn.style.display="block",
        dict_change_btn.disabled = false
    }, 4500);
})

dict_change_btn.addEventListener("click",function(){

    dict_change_btn.disabled = true;

    dict_change_btn.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 0,
        }
    )

    setTimeout(function(){
        dict_change_btn.style.display = "none";
    }, 1000);

    dict_bandit.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000
        }
    )

    dict_bandit_search.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            delay: 1000
        }
    )

    dict_bandit_search.animate(
        {
            top:["50%", "35%"],
            left:["80%","45%"],
        },
        {
            easing:"ease-in-out ",
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 2000,
            delay: 4000
        }
    )

    dict_bandit_search.animate(
        {
            opacity:["1","0"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            delay: 6000
        }
    )

    setTimeout(function(){
        dict_bandit_search.style.transform = "scale(1,1)";
    }, 7000);


    dict_bandit_search.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            delay: 7000
        }
    )

    dict_detail_btn.animate(
        {
            opacity:["0","1"]
        },
        {
            // 終了時状態指定
            fill: "forwards",
            // ミリ秒
            duration: 1000,
            // 待ち時間
            delay : 9000,
        }
    )

    setTimeout(function(){
        dict_detail_btn.style.display = "block";
        dict_detail_btn.disabled = false;
    }, 9000);
}

)