const danceData = {
  samba: {
    name: "サンバ（ブラジル）",
    catch: "【特徴】圧倒的な熱量とリズム、華やかな衣装",
    energy: "打楽器隊（バテリア）の軽快なリズムに合わせ、高速で細かいステップを踏みながら腰や肩を激しく動かす、世界屈指のパワフルなダンスです。",
    costume: "羽根飾りやスパンコールを使った豪華なサンバ衣装のほか、練習やパレードでは動きやすくカラフルなフリンジ付きドレスやTシャツ＋ショートパンツなど、段階に合わせて楽しめます。",
    item: "基本的に体一つで踊ります（楽器演奏とダンサーが完全に分かれているため、ダンサーは楽器を持ちません）。",
    recommend: "浅草サンバカーニバルをはじめ日本各地にチームやスクールが多く、初心者からでも始めやすい環境が整っています。",
    url:"samba.html"
  },
  bollywood: {
    name: "ボリウッドダンス（インド）",
    catch: "【特徴】全身を使ったダイナミックな動きと極彩色の衣装",
    energy: "インド映画のミュージカルシーンでおなじみのダンスで、古典舞踊の要素にヒップホップやジャズを融合させた、ジャンプやターンが多い非常に運動量の高い踊りです。表情豊かに全身で喜びを表現します。",
    costume: "「レヘンガ（ロングスカートと短いトップスのセット）」や「サリー」など、刺繍やミラーワークが施されたキラキラと輝く民族衣装を着用します。",
    item: "一切不要です。手首を回す動きや首のアイソレーションなど、体の動きと表情だけで魅せます。",
    recommend: "音楽が明るくキャッチーで、フィットネス感覚で楽しく汗をかけるため、日本のダンススタジオでも人気が高まっています。",
     url:"bollywood.html"
  },
  african: {
    name: "アフリカンダンス（西アフリカ：ギニア、セネガルなど）",
    catch: "【特徴】大地を踏みしめる跳躍と解放感",
    energy: "重心を低く保ちながら、膝を高く上げたりジャンプしたり、全身を大きく使ってリズムを爆発させるダンスです。ストレス発散や解放感が抜群です。",
    costume: "「パーニュ」と呼ばれる、色鮮やかで大胆な幾何学模様や動物柄のアフリカンプリントの布を使ったスカートやドレス、ヘッドラップ（頭巻き）を身につけます。",
    item: "ダンサー自身は何も持ちません（プロの奏者が叩くジャンベという太鼓の音に合わせて踊ります）。裸足で踊ることも多いです。",
    recommend: "決まった型を綺麗に揃えることよりも「リズムに乗って自分らしくエネルギーを出すこと」が重視されるため、ダンス未経験の日本人でも入り込みやすい魅力があります。",
     url:"african.html"
  },
  flamenco: {
    name: "フラメンコ（スペイン）",
    catch: "【特徴】情熱的な感情表現と力強い足踏み",
    energy: "穏やかな踊りではなく、内面から湧き上がる喜怒哀楽を爆発させる激しい舞踊です。靴底で床を力強く打ち鳴らすステップ（サパテアード）と、キレのある腕や指先の動きが迫力満点です。",
    costume: "水玉模様やフリルがたっぷりあしらわれた華やかなドレス（トラヘ・デ・フラメンコ）や、大きなショール（マントン）をまといます。",
    item: "基本は自分の体（特に足のステップと手拍子「パルマ」）です。慣れてくると扇子（アバニコ）やカスタネットを使うこともありますが、必須ではありません。",
    recommend: "日本は世界でも有数の「フラメンコ大国」と言われるほど愛好家が多く、全国のカルチャースクールや専門スタジオで衣装レンタル付き体験などが充実しています。",
    url:"flamenco.html"
  },
  tahitian: {
    name: "タヒチアンダンス・オテア（タヒチ）",
    catch: "【特徴】高速ドラムビートと腰のキレ",
    energy: "ハワイアンフラよりもテンポが速く、特に「オテア」というスタイルは、打楽器の激しいビートに合わせて腰を高速で回転させたり振ったりする、非常にスポーティーで力強い踊りです。",
    costume: "植物の繊維で作った腰蓑（モレ）や、花・羽根のヘッドドレスなど、南国らしい華やかな衣装を着ます。",
    item: "手ぶらで踊ります。",
    recommend: "日本ではフラダンス教室の多くがタヒチアンも併設しており、入門のハードルが非常に低いです。",
     url:"tahitian.html"
  },
  aboriginal: {
    name: "アボリジナルダンス（オーストラリア）",
    catch: "【特徴】自然と精霊・動物を表現する神秘的な舞踊",
    energy: "オーストラリアの先住民アボリジナルの踊りで、動物（カンガルーやエミューなど）の動きを模倣したり、精霊や神話を表現したりします。大地のエネルギーを体現する力強いダンスです。",
    costume: "自然の素材や大地をイメージした伝統的なペイント・装飾など、自然とのつながりを大切にしたスタイルで踊ります。",
    item: "ダンサーは身一つで踊り、ディジュリドゥという伝統管楽器の独特な音色に合わせて舞います。",
    recommend: "型にはまった振り付けよりも、動物や自然になりきる表現力やスピリチュアルな世界観を楽しみたい方にぴったりです。",
    url:" aboriginal.html"
  }
};

const form = document.getElementById('dance-form');
const resultArea = document.getElementById('result-area');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const scores = {
    samba: 0,
    bollywood: 0,
    african: 0,
    flamenco: 0,
    tahitian: 0,
    aboriginal: 0
  };

  for (let i = 1; i <= 5; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (!selected) {
      alert(`Q${i} の質問に回答してください！`);
      return;
    }
    const targets = selected.value.split(',');
    targets.forEach(dance => {
      if (scores[dance] !== undefined) {
        scores[dance]++;
      }
    });
  }

  // 最高スコアのダンスを判定
  let bestDance = 'samba';
  let maxScore = -1;
  for (const [dance, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      bestDance = dance;
    }
  }

  const result = danceData[bestDance];
  document.getElementById('res-name').textContent = result.name;
  document.getElementById('res-catch').textContent = result.catch;
  document.getElementById('res-details').innerHTML = `
    <li><span class="detail-label">🔥 エネルギッシュさ：</span>${result.energy}</li>
    <li><span class="detail-label">👗 衣装：</span>${result.costume}</li>
    <li><span class="detail-label">🥁 道具：</span>${result.item}</li>
    <li><span class="detail-label">🇯🇵 日本人への勧めやすさ：</span>${result.recommend}</li>
  `;

 document.getElementById('res-link').href = result.url;

  resultArea.style.display = 'block';
  resultArea.scrollIntoView({ behavior: 'smooth' });
});

function resetQuiz() {
  form.reset();
  resultArea.style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
