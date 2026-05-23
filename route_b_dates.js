/* New Route B for 6 chars: pure date scenarios, no burden on the man */
const ROUTE_B_DATES = {

intj: [
  { stage:'I  ──  THE MUSEUM',
    text:`<span class="narr">[現代美術館・共通の友人の紹介で待ち合わせ]</span>
グレーのジャケットの男性が、一枚の絵を長く見ていた。
<span class="he">「── {name}さん。この絵、どう見える？」</span>
クールな視線で、いきなり感想を求められる。`,
    choices:[
      { text:'「正解はないけど、── 私には『沈黙の選択』に見える。蓮にはどう見えてる？」',
        reaction:'<span class="he">「── {name}さん、面白い視点だ。聞かせて」</span><span class="heart">♡ 蓮、知的な対話に招かれた。</span>',
        e:{affection:20, trust:15, calm:5} },
      { text:'「うーん、難しいですね…抽象的で」',
        reaction:'<span class="he">「ですね」</span>',
        e:{affection:10, calm:5} },
      { text:'「正解、教えてください」',
        reaction:'<span class="he">「── 正解を求める時点で、芸術じゃないかな」</span> 失望。',
        e:{affection:4} },
      { text:'「えー、よく分からない、可愛くないし」',
        reaction:'蓮、無表情で次の絵に進んだ。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE JAZZ BAR',
    text:`<span class="narr">[後日、彼が選んだジャズバー]</span>
<span class="he">「── ここ、僕がたまに一人で来る店」</span>
珍しく、自分のテリトリーに招いてくれた。`,
    choices:[
      { text:'「蓮の一人時間に、私を入れてくれてありがとう」',
        reaction:'<span class="he">「── {name}さん、その理解、僕の答えそのものだ」</span><span class="heart">♡ 蓮、境界への敬意に深く感謝。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「素敵なお店ですね」',
        reaction:'<span class="he">「気に入った？」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、一人で来るの？寂しくない？」',
        reaction:'<span class="he">「── そう取られると、説明が難しい」</span> 距離。',
        e:{affection:4} },
      { text:'「もっと賑やかな店の方がよくない？」',
        reaction:'蓮、グラスを長く見つめた。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE QUIET CONVERSATION',
    text:`<span class="narr">[2杯目を傾けながら]</span>
<span class="he">「── {name}さんは、5年後、自分が何をしていたい？」</span>
珍しく未来の話を振ってきた。`,
    choices:[
      { text:'「具体的な答えはまだ。── けど、価値観の合う人と歩いていたい。蓮は？」',
        reaction:'<span class="he">「── 質問返しのタイミングが、{name}らしい」</span><span class="heart">♡ 蓮、対等な視座に深く好感。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「キャリアアップしたいです」',
        reaction:'<span class="he">「いい目標だ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、考えてない、その日その日」',
        reaction:'<span class="he">「── そう、ですか」</span> 失望。',
        e:{affection:4} },
      { text:'「蓮が決めてくれたら、私は合わせる」',
        reaction:'<span class="he">「── それは、僕が望む相手じゃない」</span> 突き放す。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE RAIN UMBRELLA',
    text:`<span class="narr">[バーを出ると突然の雨、傘は一本だけ]</span>
<span class="he">「── 駅まで送る」</span>
無言で傘を差し出してくれる。`,
    choices:[
      { text:'「ありがとう。── 蓮の歩幅、ちょっと早いね」',
        reaction:'蓮、初めて少し速度を緩めた。<span class="he">「── 気づかなかった」</span><span class="heart">♡ 蓮、細かい観察に静かに感激。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「ありがとうございます」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、家まで送ってくれます？」',
        reaction:'<span class="he">「── 駅で十分です」</span> 引いた。',
        e:{affection:4} },
      { text:'「あ、私一人で大丈夫」',
        reaction:'蓮、傘を差し出したまま<span class="he">「── お気をつけて」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[半年後、最初の美術館の前]</span>
<span class="he">「{name}。── 最初にここで会った日から、僕の人生に組み込みたい人だった」</span>
<span class="he">「正式に、付き合ってほしい」</span>`,
    choices:[
      { text:'「私もそう感じてた。── 蓮の人生に組み込まれること、私の中で計画通り」',
        reaction:'<span class="he">「── {name}、君は本当に、僕の対の存在だ」</span><span class="heart">♡ 蓮、対等な合意に深く確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「お願いします」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:8} },
      { text:'「えー、もっと熱く言ってよ！」',
        reaction:'<span class="he">「── 僕の流儀、知ってるだろ」</span> 失望。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 期限は？」</span> 効率モード。',
        e:{affection:4} }
    ] }
],

entj: [
  { stage:'I  ──  THE WINE TASTING',
    text:`<span class="narr">[ホテルのワインテイスティングイベント]</span>
共通の知人の紹介で隣の席に。
<span class="he">「{name}さん。── 今夜のテイスティング、3つ目のシャトーが本命だと、僕は読んでる」</span>`,
    choices:[
      { text:'「興味深い読み。── 私はまだ予測しないで楽しむ派、けど隼人の予測、検証したい」',
        reaction:'<span class="he">「── {name}、君と並んで飲める夜は、稀少だ」</span><span class="heart">♡ 隼人、知的駆け引きに深く好感。</span>',
        e:{affection:20, trust:15, calm:5} },
      { text:'「楽しみですね」',
        reaction:'<span class="he">「ええ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、当てるんですか？難しそう」',
        reaction:'<span class="he">「── 当てる、ではなく予測する」</span> 失望。',
        e:{affection:4} },
      { text:'「全部美味しそう」',
        reaction:'<span class="he">「── 区別ができないと、選べないですよ」</span> 微妙。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE PRIVATE DINNER',
    text:`<span class="narr">[後日、彼が予約した個室レストラン]</span>
<span class="he">「{name}、今夜は、僕の選んだ店で、僕のペースで」</span>`,
    choices:[
      { text:'「いいですよ。── ただ、次回は私が選ぶ番、で対等にいきましょう」',
        reaction:'<span class="he">「── {name}、その応答、僕の理想の相手だ」</span><span class="heart">♡ 隼人、対等の宣言に深く確信。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「ありがとう、楽しみ」',
        reaction:'<span class="he">「いきましょう」</span>',
        e:{affection:10, calm:5} },
      { text:'「全部隼人に任せます」',
        reaction:'<span class="he">「── それは、僕が望むパートナーじゃない」</span> 突き放す。',
        e:{affection:4} },
      { text:'「えー、私のペースも入れて？」',
        reaction:'<span class="he">「── ペースの取り合いは、対話の中で」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE FUTURE TALK',
    text:`<span class="narr">[食事中、彼が静かに語る]</span>
<span class="he">「── {name}、僕は10年後、もう一段階上の事業を立ち上げる」</span>
<span class="he">「── 君は、10年後、どこにいたい？」</span>`,
    choices:[
      { text:'「私も10年後、自分の領域で頂点目指してる。── 隣り合った頂点、登りませんか」',
        reaction:'<span class="he">「── {name}、その答え、僕の人生最高の応答」</span><span class="heart">♡ 隼人、対等な野心に確信。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「私もキャリア続けてると思います」',
        reaction:'<span class="he">「いい姿勢だ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、まだ考えてない」',
        reaction:'<span class="he">「── 君は、考えるべきだ」</span> 失望。',
        e:{affection:4} },
      { text:'「隼人の事業、応援する役で」',
        reaction:'<span class="he">「── 君は対等な相手だ、応援役じゃない」</span> 微妙。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE NIGHT VIEW',
    text:`<span class="narr">[彼が選んだ屋上ラウンジ、東京の夜景]</span>
<span class="he">「{name}。── この夜景、見て、何を感じる？」</span>`,
    choices:[
      { text:'「圧倒的。── けど、私の見たい景色も、いつか並べて見せたい」',
        reaction:'<span class="he">「── {name}、君は僕の人生で初めて、対等に立ち上がってくる人だ」</span><span class="heart">♡ 隼人、対等な野心の表明に深く確信。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「綺麗ですね」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、隼人の選ぶ景色、最高ですね！」',
        reaction:'<span class="he">「── ペットの褒め言葉は、要らない」</span> 失望。',
        e:{affection:4} },
      { text:'「私には縁のない世界…」',
        reaction:'<span class="he">「── 諦める態度は、僕の相手じゃない」</span> 突き放す。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[屋上、夜景を背に]</span>
<span class="he">「{name}。── 君を、僕の人生の経営パートナーに、迎えたい。── 結婚を前提に」</span>`,
    choices:[
      { text:'「経営パートナー、肩書きは喜んで。── ただし、対等な議決権と、独立性の保証で」',
        reaction:'<span class="he">「── {name}、その条件提示、僕の探していた答え」</span><span class="heart">♡ 隼人、対等な伴侶を確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「お願いします」',
        reaction:'<span class="he">「賢明だ」</span>',
        e:{affection:10, calm:8} },
      { text:'「えー、ロマンチック演出は？」',
        reaction:'<span class="he">「── 知ってるだろ、僕の流儀」</span> 失望。',
        e:{affection:4} },
      { text:'「全部隼人に合わせる」',
        reaction:'<span class="he">「── それは、僕の望む結婚じゃない」</span> 終了。',
        e:{affection:4} }
    ] }
],

istp: [
  { stage:'I  ──  THE VINTAGE BIKE MUSEUM',
    text:`<span class="narr">[ヴィンテージバイク博物館、共通の友人の誘いで]</span>
彼は無言で1台のバイクを長く見ている。
<span class="he">「── これ、70年代の名車。── {name}さん、興味ある？」</span>`,
    choices:[
      { text:'「ある。── 凌が何を見てるか、もっと興味ある」',
        reaction:'<span class="he">「── じゃ、ここから2時間、付き合える？」</span><span class="heart">♡ 凌、彼の世界への興味に深く好感。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「綺麗なバイクですね」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっと、バイク詳しくないので…」',
        reaction:'<span class="he">「そう」</span> 黙。',
        e:{affection:4} },
      { text:'「いつ帰れますか？」',
        reaction:'<span class="he">「── 早めに切り上げる」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE TOURING INVITATION',
    text:`<span class="narr">[1週間後、LINE]</span>
<span class="he">高梨：日曜、海岸線ツーリング。── 後ろ、来るか？</span>
短い。でも初めての「2人乗り」誘い。`,
    choices:[
      { text:'「乗る。── 凌の運転に身を預けるの、信頼の証として、嬉しい」',
        reaction:'<span class="he">高梨：── 任せろ</span><span class="heart">♡ 凌、信頼の表明に深く感謝。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「行きたい、何時に拾ってくれる？」',
        reaction:'<span class="he">高梨：8時</span>',
        e:{affection:10, calm:5} },
      { text:'「2人乗り、怖くない？」',
        reaction:'<span class="he">高梨：── 怖いなら、一人で別の車で来てもいい</span> 距離。',
        e:{affection:4} },
      { text:'「えー、後ろは退屈そう」',
        reaction:'<span class="he">高梨：── そっか、別の機会で</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE COAST STOP',
    text:`<span class="narr">[海岸の道の駅で休憩]</span>
<span class="he">「── どうだった、後ろの景色」</span>
珍しく、自分から聞いてくれた。`,
    choices:[
      { text:'「凌の背中越しの景色、── 私だけが見られる特別な角度だった」',
        reaction:'凌、初めて長く目を合わせた。<span class="he">「── そういう見方、できる人、初めて」</span><span class="heart">♡ 凌、詩的な共感に深く惹かれた。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「最高だった、ありがとう」',
        reaction:'<span class="he">「ならよかった」</span>',
        e:{affection:10, calm:5} },
      { text:'「もう少し安全運転してほしい…」',
        reaction:'<span class="he">「── 安全運転だった」</span> 微妙。',
        e:{affection:4} },
      { text:'「次は私の好きな場所行きたい」',
        reaction:'凌、黙って頷くだけ。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE QUIET DINNER',
    text:`<span class="narr">[ツーリング帰り、定食屋で]</span>
<span class="he">「── 喋らないけど、{name}と居ると、楽だ」</span>`,
    choices:[
      { text:'「私も。── 凌の沈黙、私の人生で一番心地いい時間」',
        reaction:'凌、グラスを止めて笑った。<span class="he">「── {name}、覚えとく」</span><span class="heart">♡ 凌、沈黙の同居に深く幸福。</span>',
        e:{affection:20, trust:18, calm:12} },
      { text:'「私も楽です」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「もっと話してくれていいのに」',
        reaction:'<span class="he">「── 努力してる」</span> ぎこちなく。',
        e:{affection:4} },
      { text:'「凌のこと、もっと知りたい」',
        reaction:'<span class="he">「── ゆっくりで」</span> 引いた。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[彼のバイクの前で]</span>
<span class="he">「{name}。── 後ろ、ずっと乗るか？」</span>
彼の最大の告白。`,
    choices:[
      { text:'「乗る。── 凌の選ぶ道、私も一緒に見たい」',
        reaction:'凌、ヘルメットを優しく被せてくれた。<span class="he">「── 任せろ」</span><span class="heart">♡ 凌、行動で示す愛に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、ずっと」',
        reaction:'<span class="he">「決まり」</span>',
        e:{affection:10, calm:8} },
      { text:'「えー、ずっとは長くない？」',
        reaction:'<span class="he">「── じゃ、{name}のペースで」</span> 寂しい。',
        e:{affection:4} },
      { text:'「もっとロマンチックに言って」',
        reaction:'<span class="he">「── 言葉、苦手」</span> 困惑。',
        e:{affection:4} }
    ] }
],

istj: [
  { stage:'I  ──  THE CLASSIC CONCERT',
    text:`<span class="narr">[サントリーホール、共通の知人の紹介]</span>
<span class="he">「{name}さん、本日は来てくださり、ありがとうございます」</span>
丁寧なお辞儀。`,
    choices:[
      { text:'「こちらこそ。── 慎一さんが選んだ曲目、楽しみにしてました」',
        reaction:'<span class="he">「── {name}さん、事前に調べてくださった」</span><span class="heart">♡ 慎一、誠意への返礼に深く感謝。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「素敵なホールですね」',
        reaction:'<span class="he">「ええ」</span>',
        e:{affection:10, calm:5} },
      { text:'「クラシック、よく分からないんで眠くなりそう…」',
        reaction:'<span class="he">「── そうですか、無理なさらず」</span> 失望。',
        e:{affection:4} },
      { text:'「もっとカジュアルな店でよかったのに」',
        reaction:'<span class="he">「── 次回、検討します」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE INTERMISSION',
    text:`<span class="narr">[休憩時間、ロビー]</span>
<span class="he">「── 第2楽章の弦の入り、{name}さんはどう感じましたか」</span>`,
    choices:[
      { text:'「予想を裏切る入り方、── 慎一さんの今夜の選曲意図、ここで分かった気がする」',
        reaction:'<span class="he">「── {name}さん、最高の聴き手です」</span><span class="heart">♡ 慎一、深い理解に深く感動。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「美しかったです」',
        reaction:'<span class="he">「ええ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっと、よく覚えてないです…」',
        reaction:'<span class="he">「── そうですか」</span> 失望。',
        e:{affection:4} },
      { text:'「もっと派手な曲がいいかも」',
        reaction:'<span class="he">「── 趣味の違いですね」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE TRADITIONAL DINNER',
    text:`<span class="narr">[後の老舗料亭での食事]</span>
<span class="he">「── 私の祖父が、戦後すぐから通っていた店です」</span>`,
    choices:[
      { text:'「ご家族の歴史を、私と共有してくださって、嬉しい」',
        reaction:'<span class="he">「── {name}さんになら、話せると思いました」</span><span class="heart">♡ 慎一、誠実な共有への返礼に深く感激。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「素敵な伝統ですね」',
        reaction:'<span class="he">「はい」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、こんな高い店、悪いです…」',
        reaction:'<span class="he">「── お気になさらず」</span> 微妙。',
        e:{affection:4} },
      { text:'「もっと若い人向けの店も知りたい」',
        reaction:'<span class="he">「── では別の機会に」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE PROMISE',
    text:`<span class="narr">[後日、彼からのLINE]</span>
<span class="he">慎一：{name}さん。── 毎月第2土曜、19時、コンサートに通う習慣にしませんか</span>`,
    choices:[
      { text:'「ぜひ。── 月1の継続的な約束、私の生活の柱にしたい」',
        reaction:'<span class="he">慎一：── {name}さん、その表現、僕の理想です</span><span class="heart">♡ 慎一、安定への賛同に深く感動。</span>',
        e:{affection:20, trust:20, calm:12} },
      { text:'「いいですね、楽しみ」',
        reaction:'<span class="he">慎一：では、決まりで</span>',
        e:{affection:10, calm:5} },
      { text:'「毎月決まった日って、束縛みたい」',
        reaction:'<span class="he">慎一：── そう取られるなら、撤回します</span> 失望。',
        e:{affection:4} },
      { text:'「気分で決めましょう」',
        reaction:'<span class="he">慎一：── 私は計画的に進めたいです</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[半年後、最初のホールの前]</span>
<span class="he">「{name}さん。── 結婚を前提に、お付き合いをお願いします」</span>`,
    choices:[
      { text:'「お願いします。── 慎一さんと一緒に、堅実な毎日を積み上げていきたい」',
        reaction:'<span class="he">「── {name}さん、その答え、僕の人生で最も嬉しい」</span><span class="heart">♡ 慎一、誠実な合意に深く確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「お願いします」',
        reaction:'<span class="he">「ありがとうございます」</span>',
        e:{affection:10, calm:8} },
      { text:'「もっとロマンチックに言ってください」',
        reaction:'<span class="he">「── 私のまっすぐが、私の流儀です」</span> 失望。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── お待ちします、必ず」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

isfp: [
  { stage:'I  ──  THE PHOTO EXHIBITION',
    text:`<span class="narr">[彼が好きな写真展、共通の友人の紹介で同行]</span>
<span class="he">「── {name}、この一枚、一番好き」</span>
無言で一枚の写真を指す。`,
    choices:[
      { text:'「この一枚、── 涼が見てる『静かな決意』、私にも伝わる」',
        reaction:'涼、長く{name}を見た。<span class="he">「── 言葉になった」</span><span class="heart">♡ 涼、感性の共鳴に深く感動。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「素敵な写真ですね」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっと、私、こういうの分からなくて…」',
        reaction:'<span class="he">「── そっか」</span> 寂しい。',
        e:{affection:4} },
      { text:'「もっとカラフルな写真の方が好き」',
        reaction:'涼、黙って次の作品に進んだ。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE SAKURA WALK',
    text:`<span class="narr">[桜の季節、彼がカメラを下げて散歩]</span>
<span class="he">「── 撮らずに、一緒に歩こう」</span>
珍しく、カメラを使わない。`,
    choices:[
      { text:'「涼が撮らない瞬間、私だけが見られる涼の素顔、見たい」',
        reaction:'涼、初めて長く笑った。<span class="he">「── {name}、撮らせて」</span><span class="heart">♡ 涼、彼の素を尊重された喜び。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「散歩、楽しいですね」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、カメラ持ってないの？せっかくの桜なのに」',
        reaction:'<span class="he">「── 撮らない日、もあっていい」</span> 失望。',
        e:{affection:4} },
      { text:'「私を撮って？」',
        reaction:'<span class="he">「── 今日は、撮らない約束で」</span> ぎこちなく。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE QUIET CAFE',
    text:`<span class="narr">[花見後、静かなカフェ]</span>
<span class="he">「── {name}と一緒の時間、僕、何も考えなくていい」</span>`,
    choices:[
      { text:'「私も。── 涼と一緒の沈黙、私の人生で一番贅沢な時間」',
        reaction:'<span class="he">「── {name}、それが、僕の世界の答え」</span><span class="heart">♡ 涼、沈黙の共有に深く幸福。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「私も楽しい」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「もっと話して、何考えてるか教えて」',
        reaction:'<span class="he">「── 圧、です」</span> 萎縮。',
        e:{affection:4} },
      { text:'「私といて、つまらなくない？」',
        reaction:'<span class="he">「── そんなはず、ない」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE SECRET SHOT',
    text:`<span class="narr">[後日、彼から1枚の写真が届く]</span>
<span class="he">涼：── 桜の日、こっそり1枚だけ撮ってた。{name}の横顔</span>`,
    choices:[
      { text:'「涼の目に映ってる私、知らない私だった。── ずっと撮り続けて」',
        reaction:'<span class="he">「── {name}、ずっと撮らせて」</span><span class="heart">♡ 涼、感性の共有に確信。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「嬉しい、ありがとう」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、こっそり撮ったの？それ、ちょっと…」',
        reaction:'<span class="he">「── ごめん」</span> 萎縮。',
        e:{affection:4} },
      { text:'「私の顔、もっと加工して綺麗にして」',
        reaction:'<span class="he">「── 加工は、しない」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[海辺、夕焼け]</span>
<span class="he">「{name}。── 君が、僕の隣にずっといてくれる？」</span>`,
    choices:[
      { text:'「いる。── 涼の世界に、私だけが入れる場所、ずっと守る」',
        reaction:'<span class="he">「── {name}、君と一緒なら、僕は撮り続けられる」</span><span class="heart">♡ 涼、共に変化する愛に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、ずっと」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:8} },
      { text:'「涼が私だけを見るって約束して」',
        reaction:'<span class="he">「── 束縛、苦しい」</span> 萎縮。',
        e:{affection:4} },
      { text:'「考えさせて、責任重い」',
        reaction:'<span class="he">「── ですよね、ごめんなさい」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

enfp: [
  { stage:'I  ──  THE FILM FESTIVAL',
    text:`<span class="narr">[短編映画祭、彼が知人の紹介で隣の席]</span>
<span class="he">「{name}さん、初めまして！── この作品見て、絶対泣くって今から確信してる」</span>`,
    choices:[
      { text:'「私も泣く予感、── 蒼太さんの直感、私と同じ周波数かも」',
        reaction:'<span class="he">「── {name}さん、ヤバい、運命の予感」</span><span class="heart">♡ 蒼太、感情の同期に深く惹かれた。</span>',
        e:{affection:20, trust:12, calm:5} },
      { text:'「楽しみですね、初めまして」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、まだ見てないのに分かるんですか？」',
        reaction:'<span class="he">「── ですよね、決めつけました」</span> 萎縮。',
        e:{affection:4} },
      { text:'「私、感動系は苦手で…」',
        reaction:'<span class="he">「── そっか、残念」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE EMOTIONAL SHARE',
    text:`<span class="narr">[映画後、二人とも涙ぐむ]</span>
<span class="he">「── {name}さん、最後のシーン、何を感じた？」</span>`,
    choices:[
      { text:'「『この瞬間が永遠』っていう、矛盾した感情。── 蒼太さんも？」',
        reaction:'<span class="he">「── {name}さん、それ、まさに俺の言いたかった」</span><span class="heart">♡ 蒼太、魂で繋がる感覚に確信。</span>',
        e:{affection:20, trust:15, calm:5} },
      { text:'「感動しました、本当に」',
        reaction:'<span class="he">「俺も」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっと、よく分からなかったかも…」',
        reaction:'<span class="he">「── ですよね、難しいよね」</span> 失望。',
        e:{affection:4} },
      { text:'「ハッピーエンドの方がよかった」',
        reaction:'<span class="he">「── そういう見方も、あるね」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE NIGHT BEACH',
    text:`<span class="narr">[映画祭の余韻が冷めない夜]</span>
<span class="he">「{name}、今から、海行かない？── 今夜の感情、海で消化したい」</span>`,
    choices:[
      { text:'「行く。── 蒼太の感情の波、私も一緒に乗りたい」',
        reaction:'<span class="he">「── {name}、最高すぎ、今夜は永遠の予感」</span><span class="heart">♡ 蒼太、即決と共感に深く惹かれた。</span>',
        e:{affection:20, trust:15, calm:5} },
      { text:'「行きたい、お願いします」',
        reaction:'<span class="he">「行こう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、今から？明日早いし…」',
        reaction:'<span class="he">「── そっか、また今度」</span> 萎縮。',
        e:{affection:4} },
      { text:'「もっと計画的に動きたい」',
        reaction:'<span class="he">「── 計画はワクワク殺すんよね」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE BEACH TALK',
    text:`<span class="narr">[夜の海辺、二人で]</span>
<span class="he">「{name}、── 俺、感情で動くタイプだから、{name}を時々振り回しちゃうかも。── ごめん」</span>`,
    choices:[
      { text:'「蒼太の感情、振り回されるんじゃなくて、── 一緒に乗りたい波」',
        reaction:'<span class="he">「── {name}、それが、俺の人生最高の言葉」</span><span class="heart">♡ 蒼太、受容と共創に深く救われた。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「全然OK、私も感情派」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、振り回さないでね、計画大事」',
        reaction:'<span class="he">「── そっか、合わないかな」</span> 引いた。',
        e:{affection:4} },
      { text:'「私が止めてあげる」',
        reaction:'<span class="he">「── 止めないで欲しい」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[満天の星の下]</span>
<span class="he">「{name}、── 運命的に、好きになった。── ずっと、一緒に感じ続けてくれる？」</span>`,
    choices:[
      { text:'「一緒に。── 蒼太の感情、私の論理、最強のチームになろう」',
        reaction:'<span class="he">「── {name}、運命的に、一生分の言葉」</span><span class="heart">♡ 蒼太、感情と論理の融合に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、ずっと一緒」',
        reaction:'<span class="he">「最高」</span>',
        e:{affection:10, calm:8} },
      { text:'「えー、早すぎ、結婚は無理」',
        reaction:'<span class="he">「── 直感で来てよ」</span> 寂しい。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 直感、信じて」</span> 寂しい。',
        e:{affection:4} }
    ] }
]

};
