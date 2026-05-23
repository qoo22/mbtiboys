/* ROUTE B: 16 characters × 5 scenes × 4 choices = 80 scenes
   Each scene: 1 correct(aff=20)、1 neutral(aff=10)、2 wrong(aff=4) */
const ROUTE_B = {

intj: [
  { stage:'I  ──  THE BUSINESS MEETING',
    text:`<span class="narr">[クライアントオフィス・会議室]</span>
プレゼン相手としてやって来たのは、グレーのスーツの男性。
冷ややかな視線と、こちらのデータへの的確な指摘。
<span class="he">「桐谷です。{name}さん、御社の戦略には3つの脆弱性がある」</span>`,
    choices:[
      { text:'「指摘の妥当性、論破させてください。データはこちらに」',
        reaction:'<span class="he">「── {name}さん、面白い。聞きましょう」</span><span class="heart">♡ 蓮、{name}を「対等な相手」と認識した。</span>',
        e:{affection:20, trust:18, calm:5} },
      { text:'「ご指摘、本社に持ち帰り検討します」',
        reaction:'<span class="he">「── 結構です」</span> ビジネスライクな対応、それ以上は広がらない。',
        e:{affection:10, calm:5} },
      { text:'「えっと、すみません、もう一度ゆっくり…」',
        reaction:'蓮の興味が、急速に冷めていくのが分かった。',
        e:{affection:4} },
      { text:'「そんな指摘されても、急に対応できません」',
        reaction:'<span class="he">「では次の議題に進みましょう」</span> 即座に話題が切り替わった。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE EFFICIENT EMAIL',
    text:`<span class="narr">[後日、彼からのメール]</span>
件名：要件のみ。
本文：「明日18時、共同提案の打ち合わせ。{name}さんに来てほしい。アジェンダ添付。」
スタンプも、絵文字も、一切ない。`,
    choices:[
      { text:'「了解。アジェンダの追加項目1つあります、事前送付します」',
        reaction:'<span class="he">桐谷：最高の返信だ</span><span class="heart">♡ 蓮、{name}の業務遂行能力を尊敬。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「了解、行きます」',
        reaction:'<span class="he">桐谷：結構です</span> 必要十分。',
        e:{affection:10, calm:5} },
      { text:'「『{name}さん』って、もう少し丁寧な言い方できませんか？」',
        reaction:'長い既読時間。<span class="he">桐谷：誠意のつもりです。失礼があれば、別の方に依頼します</span>',
        e:{affection:4} },
      { text:'「明日って急ですね…」',
        reaction:'<span class="he">桐谷：では別日で。{name}さんの都合を3案、ください</span> 効率的に処理された。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE PROJECT FAILURE',
    text:`<span class="narr">[深夜、彼からLINE]</span>
<span class="he">桐谷：── {name}、僕のミスで案件が炎上した</span>
<span class="he">桐谷：共謀ではないが、僕の責任だ。── 連絡が来ると思う</span>`,
    choices:[
      { text:'「責任は分担、{name}も巻き込まれた当事者。今からタスク再振り3案出す」',
        reaction:'<span class="he">「── {name}、君は本当に対等な相棒だ」</span><span class="heart">♡ 蓮、深く感謝。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「大変だね、何か手伝えること？」',
        reaction:'<span class="he">「いえ、僕で対応します」</span> 距離があった。',
        e:{affection:10, calm:5} },
      { text:'「えっ大丈夫？私も巻き込まれたら困るんだけど…」',
        reaction:'<span class="he">「── 失礼。{name}は無関係に処理します」</span> 即座に距離を取られた。',
        e:{affection:4} },
      { text:'「責任、ちゃんと取ってくださいね」',
        reaction:'<span class="he">「── もちろん」</span> 無表情。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE BOUNDARY',
    text:`<span class="narr">[案件解決後、彼のオフィス]</span>
珍しく、彼が個人的な質問をした。
<span class="he">「{name}さん。── 仕事と私生活の境界、どう引いてる？」</span>`,
    choices:[
      { text:'「境界は引かない。同じ価値観で動く相手なら、両方シームレスでいい」',
        reaction:'<span class="he">「── {name}、僕の探していた答えだ」</span><span class="heart">♡ 蓮、{name}を「人生のパートナー候補」と認識。</span>',
        e:{affection:20, trust:18, calm:5} },
      { text:'「ちゃんと分けてる。ON/OFFは大事」',
        reaction:'<span class="he">「常識的だ」</span> それ以上聞かれなかった。',
        e:{affection:10, calm:5} },
      { text:'「えー、急に深い話するね」',
        reaction:'蓮は瞬時に話題を切り替えた。',
        e:{affection:4} },
      { text:'「桐谷さんは引いてるんですか？じゃあ私もそうします」',
        reaction:'<span class="he">「── 合わせる必要はない」</span> 失望が見えた。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE PROPOSAL',
    text:`<span class="narr">[1年後、彼のマンション]</span>
<span class="he">「{name}。── 仕事の相棒から、人生の相棒に、肩書きを変えたい」</span>
<span class="he">「結婚、検討してくれないか」</span>`,
    choices:[
      { text:'「肩書きの変更、賛成。条件、夜通し詰めよう」',
        reaction:'<span class="he">「── {name}、君は本当に完璧だ」</span><span class="heart">♡ 蓮、{name}を生涯のパートナーと確信。</span>',
        e:{affection:20, trust:20, calm:12} },
      { text:'「うん、私も同じこと考えてた」',
        reaction:'<span class="he">「── ありがとう」</span> 静かに頷いた。',
        e:{affection:10, calm:8} },
      { text:'「ねえ、もっとロマンチックに言ってよ！」',
        reaction:'<span class="he">「── そう来るか」</span> 失望が見えた。',
        e:{affection:4} },
      { text:'「えー、急すぎ。考えさせて」',
        reaction:'<span class="he">「── 了解。期限は？」</span> 効率モードに戻った。',
        e:{affection:4} }
    ] }
],

entp: [
  { stage:'I  ──  THE PITCH NIGHT',
    text:`<span class="narr">[起業家ピッチコンテスト、彼が優勝]</span>
打ち上げで隣の席に座った彼が、ニヤリと笑う。
<span class="he">「{name}ちゃん、俺の優勝祝うために来た？それとも俺の競合スカウト？」</span>`,
    choices:[
      { text:'「両方かも。私もスタートアップ出資側だから」',
        reaction:'<span class="he">「── ヤバい、{name}ちゃん、最高の相手」</span><span class="heart">♡ 慎吾、{name}を「知的同類」認定。</span>',
        e:{affection:20, trust:12, heart:12} },
      { text:'「優勝おめでとうございます！」',
        reaction:'<span class="he">「ありがと、{name}ちゃんも飲も」</span>',
        e:{affection:10, heart:5} },
      { text:'「えーっと、ファンというか…」',
        reaction:'慎吾はすぐ別の人と話し始めた。',
        e:{affection:4} },
      { text:'「私、ピッチ得意じゃないんで…」',
        reaction:'<span class="he">「了解、じゃ別の話しよ」</span> 退屈そう。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE SINGAPORE INVITE',
    text:`<span class="narr">[24時間後、LINE]</span>
<span class="he">早川：今シンガポール。{name}ちゃん、来週来る？経費は俺持ち</span>`,
    choices:[
      { text:'「面白い。けど経費は半々で、対等にいきたい」',
        reaction:'<span class="he">早川：── {name}ちゃん、惚れる</span><span class="heart">♡ 慎吾、{name}の対等性に降伏。</span>',
        e:{affection:20, trust:15, heart:10} },
      { text:'「行く！ありがとう」',
        reaction:'<span class="he">早川：OK、フライト取る</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ急すぎ、有給取れるか分からない…」',
        reaction:'<span class="he">早川：了解、次の機会で</span>',
        e:{affection:4} },
      { text:'「全部出してくれるなら、行きます」',
        reaction:'<span class="he">早川：── あー、{name}ちゃん、そっち系か</span> 興味喪失。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE RIVAL',
    text:`<span class="narr">[シンガポールのバー、別の女性投資家]</span>
彼女が彼と親しげに業界話。
<span class="he">「{name}、こちら俺の昔のライバル」</span>`,
    choices:[
      { text:'「初めまして。慎吾の弱点、教えてくれます？」',
        reaction:'ライバル爆笑。<span class="he">「{name}最強じゃん」</span><span class="heart">♡ 慎吾、{name}の対応力に魅了。</span>',
        e:{affection:20, trust:12, heart:15} },
      { text:'「初めまして」',
        reaction:'普通の挨拶、慎吾の表情は変わらない。',
        e:{affection:10} },
      { text:'「あ、お邪魔だったかな…」',
        reaction:'慎吾は引き止めなかった。',
        e:{affection:4} },
      { text:'「慎吾、紹介もう少し詳しくして？」',
        reaction:'<span class="he">「あー、後で」</span> 雑に流された。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE FATIGUE',
    text:`<span class="narr">[半年後、彼のテンションが落ちる]</span>
<span class="he">「── {name}、俺さ、たまに何が楽しいか分からなくなる」</span>`,
    choices:[
      { text:'「分からない時期も人生の一部。次のワクワク、一緒に探そ」',
        reaction:'<span class="he">「── {name}、それが俺の探してた言葉」</span><span class="heart">♡ 慎吾、{name}を「最高のパートナー」と確信。</span>',
        e:{affection:20, trust:15, heart:10} },
      { text:'「珍しいね、休もう」',
        reaction:'<span class="he">「ありがと」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、慎吾らしくない、テンション上げて」',
        reaction:'<span class="he">「── 無理だわ」</span> 失望。',
        e:{affection:4} },
      { text:'「私といる時はどう？楽しい？」',
        reaction:'<span class="he">「── あー、{name}も求めてくる側か」</span> 重さに引いた。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE NON-MARRIAGE',
    text:`<span class="narr">[1年後、海辺]</span>
<span class="he">「{name}、結婚は俺はちょっと違う。けど、── 人生をずっと組み立て続けたい」</span>`,
    choices:[
      { text:'「同感。結婚という枠じゃなく、関係を更新し続けよう」',
        reaction:'<span class="he">「── {name}、運命的すぎ」</span><span class="heart">♡ 慎吾、{name}と価値観が完全一致。</span>',
        e:{affection:20, trust:18, heart:12} },
      { text:'「うん、それでいい」',
        reaction:'<span class="he">「{name}最高」</span>',
        e:{affection:10, heart:5} },
      { text:'「えー、結婚はしないの？普通する」',
        reaction:'<span class="he">「── だよね、合わなかったね」</span> 距離。',
        e:{affection:4} },
      { text:'「私は結婚したいかな…」',
        reaction:'<span class="he">「── 悪い、{name}にはちゃんとしてあげれない」</span>',
        e:{affection:4} }
    ] }
],

infj: [
  { stage:'I  ──  THE WAITING ROOM',
    text:`<span class="narr">[病院の待合室、彼が私の前に座る]</span>
<span class="he">「── {name}さん、ですよね。お加減は？」</span>
彼自身は、患者ではない様子。`,
    choices:[
      { text:'「気にして下さってありがとう。── 藤代さんは、ここで何を？」',
        reaction:'<span class="he">「── {name}さんに聞かれると、答えたくなりますね」</span><span class="heart">♡ 透、相互理解の予感。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「あ、藤代さん、こんにちは。検診です」',
        reaction:'<span class="he">「お大事に」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、また会いましたね、偶然？」',
        reaction:'<span class="he">「── そうですね」</span> 何かを察した目で。',
        e:{affection:4} },
      { text:'「私、忙しくて。失礼します」',
        reaction:'<span class="he">「── すみません、引き止めて」</span> 静かに傷ついた。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE TREATMENT QUESTION',
    text:`<span class="narr">[後日、カフェ]</span>
<span class="he">「{name}さんは、僕に治療されたいですか？それとも、ただ話を聞いてほしいですか」</span>`,
    choices:[
      { text:'「治療じゃなくて、私を見てほしい。私も藤代さんを見たい」',
        reaction:'<span class="he">「── {name}さん、僕の人生で最も欲しい言葉」</span><span class="heart">♡ 透、{name}と魂で繋がった。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「話を聞いてほしいかな」',
        reaction:'<span class="he">「ええ、聞きます」</span>',
        e:{affection:10, calm:5} },
      { text:'「治療…っていうほどの問題ない」',
        reaction:'<span class="he">「── ですよね、ごめんなさい」</span> 距離。',
        e:{affection:4} },
      { text:'「えっと、両方？」',
        reaction:'<span class="he">「── 分かりました」</span> 困惑。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE PATIENT BOUNDARY',
    text:`<span class="narr">[彼が患者に共感しすぎて疲弊]</span>
<span class="he">「── {name}、僕は患者との境界を、よく見失う」</span>`,
    choices:[
      { text:'「藤代の優しさは、藤代を守るために線を引いて」',
        reaction:'<span class="he">「{name}、君の言葉が、僕の指針です」</span><span class="heart">♡ 透、INFJの本質を見抜かれた。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「大変な仕事だね、ゆっくり休んで」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「医者なんだから割り切れば？」',
        reaction:'<span class="he">「── そう簡単なら、こうなってません」</span> 失望。',
        e:{affection:4} },
      { text:'「私のことも、患者みたいに思ってる？」',
        reaction:'<span class="he">「── そう聞かれるの、悲しい」</span>',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE ROLE REVERSAL',
    text:`<span class="narr">[私が体調を崩した時、彼が看護]</span>
<span class="he">「{name}、今夜は何も言わなくていい。── 隣にいる」</span>`,
    choices:[
      { text:'「藤代がいてくれる、それだけで治る気がする」',
        reaction:'<span class="he">「── {name}、僕も同じことを、君に思う」</span><span class="heart">♡ 透、静かな魂の対話。</span>',
        e:{affection:20, trust:18, calm:12} },
      { text:'「ありがとう、寝ます」',
        reaction:'<span class="he">「ゆっくり」</span>',
        e:{affection:10, calm:5} },
      { text:'「忙しいでしょ？大丈夫だから帰っていい」',
        reaction:'<span class="he">「── 帰れ、と言われた気持ちです」</span>',
        e:{affection:4} },
      { text:'「もっと話して、寂しい」',
        reaction:'<span class="he">「── 今は、{name}が休む時間です」</span>',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE RAIN STATION',
    text:`<span class="narr">[雨の駅、傘の下]</span>
<span class="he">「{name}。── 季節も場所も関係なく、僕は{name}と一生繋がっていたい」</span>`,
    choices:[
      { text:'「藤代の魂の周波数、私は私の魂で受け止め続けたい」',
        reaction:'静かに、深く頷いた。<span class="he">「── 約束です」</span><span class="heart">♡ 透、魂の繋がりを確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「私も、藤代さんとずっと」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:8} },
      { text:'「えー、雨の中の告白、ロマンチック！」',
        reaction:'<span class="he">「── ノリではなく」</span> 失望。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 待ちます、いつまでも」</span> 寂しさ。',
        e:{affection:4} }
    ] }
],

estp: [
  { stage:'I  ──  THE CLUB',
    text:`<span class="narr">[西麻布のラウンジ]</span>
<span class="he">「ねえ{name}ちゃん、こういう所、慣れてる？」</span>`,
    choices:[
      { text:'「慣れてないけど、蒼は刺激の達人っぽい。今夜教えて？」',
        reaction:'<span class="he">「{name}、最高の生徒だ」</span><span class="heart">♡ 蒼、刺激への扉を開く。</span>',
        e:{affection:20, trust:10, heart:15} },
      { text:'「たまに来る」',
        reaction:'<span class="he">「いいね」</span>',
        e:{affection:10, heart:5} },
      { text:'「あんま、ここ苦手で…」',
        reaction:'<span class="he">「次は静かな店連れてく」</span> 退屈そう。',
        e:{affection:4} },
      { text:'「私、明日早いから…」',
        reaction:'<span class="he">「了解、また機会あれば」</span> 興味喪失。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE MORNING',
    text:`<span class="narr">[翌朝、彼の部屋]</span>
<span class="he">「{name}、目覚めた？朝飯作った、起きて」</span>`,
    choices:[
      { text:'「料理できるんだ。── 蒼の知らない一面、もっと見たい」',
        reaction:'<span class="he">「{name}、今日も帰したくない」</span><span class="heart">♡ 蒼、好奇心を返されて深く惹かれた。</span>',
        e:{affection:20, trust:10, heart:12} },
      { text:'「ありがとう、いただきます」',
        reaction:'<span class="he">「召し上がれ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、もうこんな時間？！」',
        reaction:'<span class="he">「{name}、慌てなくていい」</span> 雑な反応。',
        e:{affection:4} },
      { text:'「私、こういう関係は…」',
        reaction:'<span class="he">「了解。{name}のペースで」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE TRIP',
    text:`<span class="narr">[突然の誘い]</span>
<span class="he">「{name}、来週宮古島サーフィン、有給取れる？俺と」</span>`,
    choices:[
      { text:'「取る、有給5日。サーフィン初心者だけど、教えて？」',
        reaction:'<span class="he">「{name}、最強の彼女候補だ」</span><span class="heart">♡ 蒼、即決＋冒険心に魅了。</span>',
        e:{affection:20, trust:12, heart:15} },
      { text:'「行きたい！」',
        reaction:'<span class="he">「決まり」</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ急すぎ、調整できないかも…」',
        reaction:'<span class="he">「了解、また誘うわ」</span> 失望。',
        e:{affection:4} },
      { text:'「サーフィンとか無理、もっと近場で」',
        reaction:'<span class="he">「あー、{name}そういう感じか」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE RIVAL PHOTO',
    text:`<span class="narr">[SNSで彼の同業者女性営業との写真流出]</span>
<span class="he">「── {name}、誤解させたなら謝る」</span>`,
    choices:[
      { text:'「謝罪はいらない、説明だけ聞かせて。納得したら次の話しよう」',
        reaction:'<span class="he">「{name}、最高の対応」</span><span class="heart">♡ 蒼、{name}の冷静さに惚れた。</span>',
        e:{affection:20, trust:15, heart:8} },
      { text:'「うん、信じる」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, trust:5} },
      { text:'「えっ、最低！信じてたのに！」',
        reaction:'<span class="he">「── 重い、{name}」</span>',
        e:{affection:4} },
      { text:'「いいよ、別に」',
        reaction:'<span class="he">「{name}、何で怒らないの？怖い」</span>',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE SUNSET',
    text:`<span class="narr">[海辺、夕日]</span>
<span class="he">「{name}、俺、お前のことだけは飽きてない。── 一緒に冒険続けて」</span>`,
    choices:[
      { text:'「一生分の刺激、私が用意する。蒼が飽きたら、その時は逃げないで言って」',
        reaction:'<span class="he">「{name}、その潔さ、一生分の説得力」</span><span class="heart">♡ 蒼、対等な刺激に確信。</span>',
        e:{affection:20, trust:15, heart:12} },
      { text:'「私もずっと蒼と」',
        reaction:'<span class="he">「決まり」</span>',
        e:{affection:10, heart:5} },
      { text:'「ちゃんと安定したい、結婚とかどう思う？」',
        reaction:'<span class="he">「── {name}、その質問、今は早い」</span>',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「了解、{name}のペースで」</span> 寂しさ。',
        e:{affection:4} }
    ] }
],

istp: [
  { stage:'I  ──  THE BREAKDOWN',
    text:`<span class="narr">[私のバイクが故障、彼の店に運ばれる]</span>
<span class="he">「── {name}、エンジン全部開ける。1週間預けて」</span>`,
    choices:[
      { text:'「全部任せる。──私、見学に来ていい？整備の手元、観察したい」',
        reaction:'<span class="he">「── 来ていい」</span><span class="heart">♡ 凌、実用性＋静かな好奇心を歓迎。</span>',
        e:{affection:20, trust:15, calm:10} },
      { text:'「お願いします、いくらかかる？」',
        reaction:'見積もり淡々と。<span class="he">「12万」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ1週間も？通勤に困る…」',
        reaction:'<span class="he">「── 仕方ない」</span> 黙。',
        e:{affection:4} },
      { text:'「他の店なら早いかな…」',
        reaction:'<span class="he">「どうぞ」</span> 興味喪失。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE QUOTE',
    text:`<span class="narr">[3日後、見積もり]</span>
<span class="he">「12万。── 内訳、メールで」</span>`,
    choices:[
      { text:'「12万、了解。振込は明日。── 内訳、お願いします」',
        reaction:'<span class="he">「── {name}、楽だ」</span><span class="heart">♡ 凌、最短対応に深く好感。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「分かりました、ありがとう」',
        reaction:'<span class="he">「了」</span>',
        e:{affection:10, calm:5} },
      { text:'「ちょっと高い…まけられない？」',
        reaction:'<span class="he">「適正価格です」</span> 距離。',
        e:{affection:4} },
      { text:'「内訳、口頭で説明して？」',
        reaction:'<span class="he">「── メールでいい？」</span> 面倒そう。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE OBSERVATION',
    text:`<span class="narr">[工房で一日見学、3時間無言]</span>
<span class="he">「── {name}、いるの忘れてた」</span>`,
    choices:[
      { text:'「忘れてくれて嬉しい。── 凌の集中する姿、今日のご褒美」',
        reaction:'初めて長く微笑む。<span class="he">「{name}、変わってる」</span><span class="heart">♡ 凌、沈黙の同居に幸福。</span>',
        e:{affection:20, trust:18, calm:12} },
      { text:'「集中してたね、お疲れ」',
        reaction:'<span class="he">「ありがと」</span>',
        e:{affection:10, calm:5} },
      { text:'「ちょっと寂しかったかも…」',
        reaction:'<span class="he">「── ごめん」</span> 困惑。',
        e:{affection:4} },
      { text:'「もっと話してくれたらいいのに」',
        reaction:'<span class="he">「── 努力する」</span> ぎこちなく。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE EX',
    text:`<span class="narr">[元カノが店に来る]</span>
彼女が「凌、元気？」と気安く話しかける。
<span class="he">「── {name}、紹介する、昔の同業者」</span>`,
    choices:[
      { text:'「初めまして。── 凌の腕、伝説ですよね」',
        reaction:'元カノ「分かる人いて嬉しい」、<span class="he">「{name}、ありがとう」</span><span class="heart">♡ 凌、自然な対応に救われた。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「初めまして」',
        reaction:'普通の挨拶。',
        e:{affection:10} },
      { text:'「あ、お邪魔だったかな…」',
        reaction:'<span class="he">「── 帰らないで」</span> 焦る。',
        e:{affection:4} },
      { text:'「元カノ？」',
        reaction:'<span class="he">「── そういう聞き方、苦手」</span>',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE OFFER',
    text:`<span class="narr">[修理完了後、彼の店]</span>
<span class="he">「── {name}。俺の工房、二階空いてる。── 住むか」</span>`,
    choices:[
      { text:'「住む。── 私の作業スペースも置かせて、対等に」',
        reaction:'<span class="he">「── 対等で、{name}」</span><span class="heart">♡ 凌、実用的かつ自立的な提案に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「いいの？住む、ありがとう」',
        reaction:'<span class="he">「うん」</span>',
        e:{affection:10, calm:8} },
      { text:'「えっ嬉しいけど、自分の家もあるし…」',
        reaction:'<span class="he">「── 了解」</span> 引いた。',
        e:{affection:4} },
      { text:'「住むけど、家事はあなたが多めにね」',
        reaction:'<span class="he">「── 分担、話そう」</span> ぎこちなく。',
        e:{affection:4} }
    ] }
],

enfj: [
  { stage:'I  ──  THE SCHOOL FESTIVAL',
    text:`<span class="narr">[文化祭、彼が完璧にホスト]</span>
<span class="he">「{name}さん、来てくれて嬉しいです。── 全クラス案内します」</span>`,
    choices:[
      { text:'「ありがとう。── けど、玲が一番楽しんでる場所、教えて？」',
        reaction:'<span class="he">「── そんなこと、聞かれたの初めてです」</span><span class="heart">♡ 玲、{name}に彼自身を見られた。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「ぜひお願いします」',
        reaction:'<span class="he">「もちろん」</span>',
        e:{affection:10, calm:5} },
      { text:'「忙しそうなら、自分で回ります」',
        reaction:'<span class="he">「いえ、案内します」</span> 微妙な距離。',
        e:{affection:4} },
      { text:'「玲先生、人気者ですね」',
        reaction:'<span class="he">「ありがとうございます」</span> 表面的。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE PERFECT TOUR',
    text:`<span class="narr">[案内中、職員や生徒に挨拶しまくる玲]</span>
<span class="he">「{name}さん、楽しめてますか？」</span>`,
    choices:[
      { text:'「楽しい。── けど、玲の本当の今日の気持ち、聞かせて」',
        reaction:'<span class="he">「── {name}さんは、僕を見ている」</span><span class="heart">♡ 玲、INFJ的に深い対話を歓迎。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「すごく楽しい、ありがとう」',
        reaction:'<span class="he">「よかった」</span> 安堵。',
        e:{affection:10, calm:5} },
      { text:'「玲、職員室で休んでていいよ」',
        reaction:'<span class="he">「── 大丈夫です」</span> 拒絶。',
        e:{affection:4} },
      { text:'「忙しそうだから、もう帰る」',
        reaction:'<span class="he">「── 待ってください」</span> 焦り。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE GRADUATE',
    text:`<span class="narr">[卒業生が熱弁]</span>
<span class="he">卒業生：玲先生、もっと自分のためにも生きてほしい</span>`,
    choices:[
      { text:'（玲に小声で）「私もそう思う、玲」',
        reaction:'玲、固まる。<span class="he">「── {name}さん、どうして」</span><span class="heart">♡ 玲、卒業生と同じ視点を持つ{name}に救われた。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「玲、優しすぎますね」',
        reaction:'玲、苦笑。',
        e:{affection:10, calm:3} },
      { text:'「私から見ても、玲は完璧」',
        reaction:'<span class="he">「── そう、ですか」</span> 失望。',
        e:{affection:4} },
      { text:'「人気で羨ましい」',
        reaction:'<span class="he">「── 違うんです」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE QUIET MOMENT',
    text:`<span class="narr">[文化祭後、二人だけの教室]</span>
<span class="he">「── {name}さん、今日、僕が何を望んでいたか、誰も聞いてくれませんでした」</span>`,
    choices:[
      { text:'「玲、今、聞いていい？── {name}は、何を望んでた？」',
        reaction:'<span class="he">「── 君と、二人だけで話す時間を」</span><span class="heart">♡ 玲、{name}にだけ本音を伝えた。</span>',
        e:{affection:20, trust:20, calm:12} },
      { text:'「玲、お疲れ様」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「みんな玲の頑張り、知ってるよ」',
        reaction:'<span class="he">「── そういうことじゃ、ない」</span>',
        e:{affection:4} },
      { text:'「玲、休めば？」',
        reaction:'<span class="he">「── そう簡単じゃないんです」</span>',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE SHORE',
    text:`<span class="narr">[海辺、夕焼け]</span>
<span class="he">「{name}。── 君と一緒なら、僕は自分のために生きていいですか」</span>`,
    choices:[
      { text:'「いい。── 私が玲の『自分自身』を、ずっと見続ける」',
        reaction:'<span class="he">「── {name}、君が、僕の許可書です」</span><span class="heart">♡ 玲、{name}に「自分自身」として認められた。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、もちろん」',
        reaction:'涙ぐむ。<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:8} },
      { text:'「えっ、玲は完璧じゃない？」',
        reaction:'<span class="he">「── そう見せてただけです」</span>',
        e:{affection:4} },
      { text:'「玲が私を支えてくれるって思ってた」',
        reaction:'<span class="he">「── ですよね、ごめんなさい」</span>',
        e:{affection:4} }
    ] }
],

infp: [
  { stage:'I  ──  THE LITERARY EVENT',
    text:`<span class="narr">[文学イベント、隅で緊張する彼]</span>
<span class="he">「── {name}さん、来てくれてたんですね。びっくり」</span>`,
    choices:[
      { text:'「ファンです、けど、それより詩自身が緊張してるの伝わってきた」',
        reaction:'<span class="he">「── 見抜かれるの、嬉しい」</span><span class="heart">♡ 詩、INFPの感受性を尊重された。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「詩さんのファンで来ました」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「詩、もっと自信持ってよ、有名なんだから」',
        reaction:'<span class="he">「── ですよね、頑張ります」</span> 萎縮。',
        e:{affection:4} },
      { text:'「サインしてくれます？」',
        reaction:'<span class="he">「もちろん」</span> 表面的。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE SPECIAL INSCRIPTION',
    text:`<span class="narr">[サイン会、私の番]</span>
<span class="he">「── 何か、特別な言葉、書いていいですか」</span>`,
    choices:[
      { text:'「詩が、今日感じたままの一行で」',
        reaction:'<span class="he">「── {name}、その答え、僕の人生のテーマです」</span><span class="heart">♡ 詩、INFPの世界観への信頼を感じた。</span>',
        e:{affection:20, trust:15, heart:10} },
      { text:'「お任せします」',
        reaction:'慎重に書く。',
        e:{affection:10, calm:5} },
      { text:'「『{name}へ、大ファンです』みたいなのお願い」',
        reaction:'<span class="he">「── 分かりました」</span> 失望。',
        e:{affection:4} },
      { text:'「えっ嬉しい、何でも！」',
        reaction:'<span class="he">「── じゃあ、シンプルに」</span> 普通。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE WRITING BLOCK',
    text:`<span class="narr">[詩のアトリエ]</span>
<span class="he">「── 最近、書けない。{name}に見せたかった原稿、白紙です」</span>`,
    choices:[
      { text:'「白紙のページも、詩の一部。── 私、その時期も、隣で見たい」',
        reaction:'涙ぐむ。<span class="he">「── {name}、そんな言葉、僕、もらえる立場じゃない」</span><span class="heart">♡ 詩、空白を受け入れられた救い。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「ゆっくりでいいよ、待つ」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、頑張って！詩なら書ける！」',
        reaction:'<span class="he">「── そう簡単じゃないんです」</span>',
        e:{affection:4} },
      { text:'「プロなんだから、出版日守らないと」',
        reaction:'<span class="he">「── 分かってます」</span> 重い空気。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE PUBLISHER PRESSURE',
    text:`<span class="narr">[編集部からのプレッシャー]</span>
<span class="he">「── {name}、出版社が新作の方向性変えろって。── 僕の世界、壊される気がする」</span>`,
    choices:[
      { text:'「詩、君の世界が君のもの。── 出版社が壊せない世界、私と一緒に守ろう」',
        reaction:'泣く。<span class="he">「── {name}、君が僕の救いです」</span><span class="heart">♡ 詩、世界観の守護者を見つけた。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「詩の好きな方向で書いて」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「プロなんだから、商業的視点も大事」',
        reaction:'<span class="he">「── やっぱり、{name}も」</span> 絶望。',
        e:{affection:4} },
      { text:'「編集部の言うこと聞いた方がいいんじゃない？」',
        reaction:'<span class="he">「── そう、ですよね」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE RAIN STREET',
    text:`<span class="narr">[雨の路上]</span>
<span class="he">「{name}、── 君が、僕の物語の続きを書いてください」</span>`,
    choices:[
      { text:'「詩の物語は、詩自身が書く。── 私は、詩が安心して書ける場所」',
        reaction:'涙。<span class="he">「── {name}、それが、僕の探していた居場所」</span><span class="heart">♡ 詩、共依存にならない愛に救われた。</span>',
        e:{affection:20, trust:20, calm:12} },
      { text:'「うん、一緒に書こう」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、私書けないよ！」',
        reaction:'<span class="he">「── 比喩です」</span> 寂しい。',
        e:{affection:4} },
      { text:'「責任重い、私、詩の人生背負えない」',
        reaction:'<span class="he">「── ですよね、ごめんなさい」</span> 自己崩壊。',
        e:{affection:4} }
    ] }
],

entj: [
  { stage:'I  ──  THE NEGOTIATION',
    text:`<span class="narr">[商談、隼人と対峙]</span>
<span class="he">「{name}さん、御社の提案には40%の余地がある。── 反論を3つ、3分で」</span>`,
    choices:[
      { text:'「1つ目、ベンチマーク誤読。2つ目、リスク係数。3つ目、提案者の経験値。── 時計、止めて」',
        reaction:'<span class="he">「── {name}、面白い」</span><span class="heart">♡ 隼人、対等な戦闘力を認識。</span>',
        e:{affection:20, trust:18, calm:5} },
      { text:'「えっと、まず…ベンチマークについて」',
        reaction:'<span class="he">「結構」</span>',
        e:{affection:10, calm:5} },
      { text:'「3分は短すぎませんか？」',
        reaction:'<span class="he">「では別の相手で」</span> 即終了。',
        e:{affection:4} },
      { text:'「上司に確認してから返信します」',
        reaction:'<span class="he">「上司ではなく、君と話したい」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE RESCUE',
    text:`<span class="narr">[交渉決裂寸前]</span>
<span class="he">「── {name}、提案を続けて」</span>`,
    choices:[
      { text:'「双方向の収益配分モデル、提案書、明日朝7時送付。── 受け止めて」',
        reaction:'<span class="he">「── 受け止める。{name}、君と仕事したい」</span><span class="heart">♡ 隼人、対等な提案に深く好感。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「では、もう一度練り直して提案します」',
        reaction:'<span class="he">「了」</span>',
        e:{affection:10, calm:5} },
      { text:'「私には荷が重いです…」',
        reaction:'<span class="he">「次の方」</span> 即終了。',
        e:{affection:4} },
      { text:'「上司にお願いします」',
        reaction:'<span class="he">「君がやるべきだ」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE INSIDER',
    text:`<span class="narr">[彼の密かな買収計画]</span>
<span class="he">「{name}にだけ、話す。── 来月、競合A社、買収する」</span>`,
    choices:[
      { text:'「面白い。── 買収後の体制、私の視点で、シミュレーションさせて」',
        reaction:'<span class="he">「── 君が、僕の最高の参謀だ」</span><span class="heart">♡ 隼人、{name}を参謀に。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「すごい計画ですね、頑張ってください」',
        reaction:'<span class="he">「了」</span> 距離。',
        e:{affection:10, calm:3} },
      { text:'「えっ、私に話していいんですか？」',
        reaction:'<span class="he">「── 君は話せる相手だ。── 違うか？」</span>',
        e:{affection:4} },
      { text:'「インサイダーじゃ…」',
        reaction:'<span class="he">「合法だ、心配しなくていい」</span> 軽く流される。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE ACQUISITION',
    text:`<span class="narr">[彼が私の会社を買いたいと]</span>
<span class="he">「{name}、君の会社を僕が買う。── 君は、子会社社長として残る」</span>`,
    choices:[
      { text:'「条件、対等に詰めましょう。── 私の独立性、私のチーム、私の意思決定権、3点」',
        reaction:'<span class="he">「── {name}、君は、僕の人生最高の交渉相手だ」</span><span class="heart">♡ 隼人、対等性確保に深く満足。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「考えさせてください」',
        reaction:'<span class="he">「期限は」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、私の会社、それで売っていいの？」',
        reaction:'<span class="he">「君が決めることだ」</span> 突き放す。',
        e:{affection:4} },
      { text:'「全部隼人さんに任せます」',
        reaction:'<span class="he">「── ペットには、しない」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE LIFE PARTNERSHIP',
    text:`<span class="narr">[1年後、彼のオフィス]</span>
<span class="he">「{name}。── 君を、僕の人生の経営パートナーに、迎えたい」</span>`,
    choices:[
      { text:'「経営パートナー、肩書きは喜んで。── ただし、対等な議決権で」',
        reaction:'<span class="he">「── 即決、可決。{name}、君が生涯の伴侶だ」</span><span class="heart">♡ 隼人、対等な野心に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「お願いします」',
        reaction:'<span class="he">「賢明だ」</span>',
        e:{affection:10, calm:8} },
      { text:'「えー、ロマンチックさが足りない！」',
        reaction:'<span class="he">「── 君は知ってるだろ、僕の流儀」</span> 失望。',
        e:{affection:4} },
      { text:'「全部隼人さんに合わせます」',
        reaction:'<span class="he">「── それは、僕が望む相手じゃない」</span> 終了。',
        e:{affection:4} }
    ] }
],

intp: [
  { stage:'I  ──  THE CONFERENCE',
    text:`<span class="narr">[国際学会の懇親会、一人で座る彼]</span>
<span class="he">「── あ、{name}さん。同じテーブル、変ですよね、お互い」</span>`,
    choices:[
      { text:'「変じゃない。── あなたの今日の発表、私の理論と相補的でした」',
        reaction:'<span class="he">「── そう感じてくれた人、初めて」</span><span class="heart">♡ 悠、知的同類認定。</span>',
        e:{affection:20, trust:15, heart:8} },
      { text:'「初めまして」',
        reaction:'普通の挨拶。',
        e:{affection:10, calm:3} },
      { text:'「英語、緊張しますね」',
        reaction:'<span class="he">「── ですね」</span> 距離。',
        e:{affection:4} },
      { text:'「桐生さんって有名ですよね」',
        reaction:'<span class="he">「── そんなことは」</span> 興味喪失。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE COLLABORATION',
    text:`<span class="narr">[一緒に論文書こうと提案]</span>
<span class="he">「{name}と俺で、共著論文。── アイデアあるんだけど、聞く？」</span>`,
    choices:[
      { text:'「聞く。── 私が章割2と4を担当、結合方法、議論しよう」',
        reaction:'<span class="he">「── {name}、最高すぎ」</span><span class="heart">♡ 悠、知的共闘に魅了。</span>',
        e:{affection:20, trust:18, heart:10} },
      { text:'「ぜひ、聞きたい」',
        reaction:'<span class="he">「OK」</span>',
        e:{affection:10, calm:5} },
      { text:'「私で大丈夫？論文書くの久しぶり…」',
        reaction:'<span class="he">「── じゃあ別の人で」</span> 興味喪失。',
        e:{affection:4} },
      { text:'「忙しいから、簡単な分担でお願い」',
        reaction:'<span class="he">「── 共著は対等が原則だよ」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE ALL-NIGHTER',
    text:`<span class="narr">[徹夜のテレカン、3週連続]</span>
<span class="he">「── {name}、3週連続徹夜、ごめん」</span>`,
    choices:[
      { text:'「謝らないで。── 私たちの集中時間、人生で一番贅沢」',
        reaction:'<span class="he">「── {name}、君と仕事するの、生まれて一番楽しい」</span><span class="heart">♡ 悠、INTP的な幸福を実感。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「全然OK、楽しい」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「ちょっと疲れた、休もう？」',
        reaction:'<span class="he">「── 了解、{name}は休んで」</span> 寂しさ。',
        e:{affection:4} },
      { text:'「もう少し効率的に進めたい」',
        reaction:'<span class="he">「── 効率って、研究と違うんだよ」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE SPLIT REVIEW',
    text:`<span class="narr">[論文評価が真っ二つに]</span>
<span class="he">「── {name}、A会議で却下、B会議で絶賛。割れた」</span>`,
    choices:[
      { text:'「割れたのは、私たちの理論が、新しい何かを切り開いてる証拠」',
        reaction:'<span class="he">「── {name}、君の言葉、僕の防御壁です」</span><span class="heart">♡ 悠、{name}の論理に救われた。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「気にしないで、価値はある」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、批判受けたら不採用？」',
        reaction:'<span class="he">「── そんな単純じゃない」</span> 距離。',
        e:{affection:4} },
      { text:'「もっと無難な内容にすればよかったね」',
        reaction:'<span class="he">「── それは、{name}の言葉とは思えない」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE PARTNERSHIP',
    text:`<span class="narr">[論文採用された夜、研究室]</span>
<span class="he">「{name}。── 君なしで、論文書けない。── 君なしで、たぶん、生きられない」</span>`,
    choices:[
      { text:'「論理的にも、感情的にも、私たちは不可分。── 公式化、しよう」',
        reaction:'<span class="he">「── {name}、その表現、僕の生涯のパートナーシップ宣言」</span><span class="heart">♡ 悠、論理と感情の融合に確信。</span>',
        e:{affection:20, trust:20, heart:12} },
      { text:'「私もです」',
        reaction:'<span class="he">「よかった」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、急にロマンチック！」',
        reaction:'<span class="he">「── 普段のままで、言いました」</span> 失望。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 了解、{name}のペースで」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

estj: [
  { stage:'I  ──  THE INDUSTRY MIXER',
    text:`<span class="narr">[業界交流会、同業者として]</span>
<span class="he">「{name}か。── 業界の中で、本気で話せる人少ないんだ。今日来てくれてよかった」</span>`,
    choices:[
      { text:'「同感。── 今日5つ、業界の本音、聞かせて」',
        reaction:'<span class="he">「── {name}、最高の質問」</span><span class="heart">♡ 圭吾、具体的な依頼に好感。</span>',
        e:{affection:20, trust:18, calm:5} },
      { text:'「圭吾、お疲れ様」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっと、初対面みたいで緊張する」',
        reaction:'<span class="he">「以前同窓会でも会ったよ」</span> 失望。',
        e:{affection:4} },
      { text:'「人多くて疲れる…」',
        reaction:'<span class="he">「外で話そうか」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE SCHEDULE SHARE',
    text:`<span class="narr">[後日、彼から事務的LINE]</span>
<span class="he">圭吾：今月の俺の予定共有していい？合わせやすい日、提案して</span>`,
    choices:[
      { text:'「了解、私の予定も共有する。隔週木曜19時、ベース提案」',
        reaction:'<span class="he">「── {name}、最高に合理的」</span><span class="heart">♡ 圭吾、対等な計画性に好感。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「OK、見ます」',
        reaction:'<span class="he">「了」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、事務的すぎない？」',
        reaction:'<span class="he">「── 効率的、と言ってほしい」</span> 距離。',
        e:{affection:4} },
      { text:'「全部圭吾の予定に合わせる」',
        reaction:'<span class="he">「── それは、対等じゃない」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE WORK CONSULT',
    text:`<span class="narr">[彼が仕事の相談、対等な視点を求める]</span>
<span class="he">「{name}の業界視点で、この案件、どう見る？」</span>`,
    choices:[
      { text:'「私の視点で3点。── 詳細、3時間後送る。電話する？」',
        reaction:'<span class="he">「── {name}、本気で頼れる相棒だ」</span><span class="heart">♡ 圭吾、対等な相談相手に確信。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「うーん、難しいけど考えてみる」',
        reaction:'<span class="he">「待つ」</span>',
        e:{affection:10, calm:5} },
      { text:'「私には分からないかも、専門外」',
        reaction:'<span class="he">「君の視点が欲しい」</span> 失望。',
        e:{affection:4} },
      { text:'「圭吾が決めればいいんじゃない？」',
        reaction:'<span class="he">「── ヒントが欲しいだけだ」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE NY ASSIGNMENT',
    text:`<span class="narr">[彼の海外赴任話]</span>
<span class="he">「{name}。── 来年から3年間、ニューヨーク赴任が決まった」</span>`,
    choices:[
      { text:'「ニューヨーク、行こう。── 私のキャリアも、世界対応にできる」',
        reaction:'<span class="he">「── {name}、君なら言ってくれると、信じてた」</span><span class="heart">♡ 圭吾、対等な人生選択に深く感激。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「えっ、すごい、おめでとう」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「3年間遠距離？無理じゃない…」',
        reaction:'<span class="he">「── 別の答えがあったはず」</span> 失望。',
        e:{affection:4} },
      { text:'「私を置いていくの？」',
        reaction:'<span class="he">「── 一緒に行く選択肢、まだ提示してない」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE NY PROPOSAL',
    text:`<span class="narr">[告白]</span>
<span class="he">「{name}。── 結婚して、ニューヨークに、一緒に行ってほしい」</span>`,
    choices:[
      { text:'「行く。── 私もNYで自分のキャリア立ち上げる。対等で」',
        reaction:'<span class="he">「── {name}、それが、僕の理想の結婚」</span><span class="heart">♡ 圭吾、対等な家庭に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、行く」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:8} },
      { text:'「結婚は嬉しいけど、NYは…」',
        reaction:'<span class="he">「── 約束する、君のキャリアも守る」</span> でも距離。',
        e:{affection:4} },
      { text:'「全部圭吾に合わせる」',
        reaction:'<span class="he">「── それは、僕の望む結婚じゃない」</span> 失望。',
        e:{affection:4} }
    ] }
],

esfj: [
  { stage:'I  ──  THE REGULAR',
    text:`<span class="narr">[私が一人でカフェ来店]</span>
<span class="he">「{name}ちゃん、最近毎週来てくれてる、嬉しい〜」</span>`,
    choices:[
      { text:'「翔太のカフェ、私の安全地帯になってる」',
        reaction:'<span class="he">「── そんな言葉、もらえると思ってなかった」</span><span class="heart">♡ 翔太、感謝の表明に深く感激。</span>',
        e:{affection:20, trust:15, calm:10} },
      { text:'「美味しいから、つい」',
        reaction:'<span class="he">「ありがと」</span>',
        e:{affection:10, calm:5} },
      { text:'「他に居場所ないだけ」',
        reaction:'<span class="he">「── 寂しい言い方」</span> 心配。',
        e:{affection:4} },
      { text:'「特に意味ないけど」',
        reaction:'<span class="he">「── そうか」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE FAMILY',
    text:`<span class="narr">[彼の家族の話]</span>
<span class="he">「うちのカフェ、家族みんなで切り盛りしてるんだ」</span>`,
    choices:[
      { text:'「家族の温度、{name}が感じてる理由が分かった」',
        reaction:'<span class="he">「── {name}ちゃん、もっと知って」</span><span class="heart">♡ 翔太、家族価値観を理解された。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「素敵ですね」',
        reaction:'<span class="he">「ありがと」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、家族経営って大変そう」',
        reaction:'<span class="he">「── 大変、と思って育ってない」</span> 残念。',
        e:{affection:4} },
      { text:'「私、家族と疎遠だから羨ましい…」',
        reaction:'<span class="he">「── 寂しい話だね」</span> 心配。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE SISTER',
    text:`<span class="narr">[彼の妹がカフェに来て、私に]</span>
<span class="he">妹：{name}さん、お兄ちゃん、{name}さん本気だね、見てて分かる</span>`,
    choices:[
      { text:'「私も翔太に本気。── 妹さん、お兄さんの良さ、誰より知ってますよね」',
        reaction:'妹「やった！{name}さん認定」、<span class="he">「{name}ちゃん、最高すぎ」</span><span class="heart">♡ 翔太、家族包括的反応に大喜び。</span>',
        e:{affection:20, trust:15, heart:8} },
      { text:'「えっそうですか、嬉しい」',
        reaction:'翔太、ニコニコ。',
        e:{affection:10, calm:5} },
      { text:'「いや、まだ分からないですよ」',
        reaction:'妹「えー？」<span class="he">「── {name}ちゃん」</span> 寂しい。',
        e:{affection:4} },
      { text:'（翔太に小声で）「妹に何言ってるの？」',
        reaction:'<span class="he">「── 自然の流れだよ」</span> 困惑。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE PARENTS',
    text:`<span class="narr">[両親に紹介される]</span>
<span class="he">両親：{name}さん、翔太がいつもお世話になってます</span>`,
    choices:[
      { text:'「こちらこそ、翔太の温かさは、ご家族の温度ですね」',
        reaction:'両親感涙、<span class="he">「── {name}ちゃん、最高すぎ」</span><span class="heart">♡ 翔太、家族への賛辞に幸福。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「初めまして、こちらこそ」',
        reaction:'普通の挨拶。',
        e:{affection:10, calm:5} },
      { text:'「えっと、緊張します…」',
        reaction:'両親「ゆっくりで〜」、翔太、寂しい。',
        e:{affection:4} },
      { text:'「翔太、紹介早くない？」',
        reaction:'<span class="he">「── {name}ちゃん、両親、傷つく」</span>',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE WEDDING',
    text:`<span class="narr">[結婚の話]</span>
<span class="he">「{name}ちゃん、結婚式、{name}ちゃんが望む形でしよう」</span>`,
    choices:[
      { text:'「家族みんなで囲める結婚式、二人で作ろ」',
        reaction:'<span class="he">「── {name}ちゃん、それが俺の夢」</span><span class="heart">♡ 翔太、家族包括的な家庭を確信。</span>',
        e:{affection:20, trust:18, calm:12} },
      { text:'「うん、一緒に考えよう」',
        reaction:'<span class="he">「楽しみ」</span>',
        e:{affection:10, calm:5} },
      { text:'「結婚式、簡素でいいよ？」',
        reaction:'<span class="he">「── 家族、ガッカリしちゃう」</span> 残念。',
        e:{affection:4} },
      { text:'「翔太に全部任せる」',
        reaction:'<span class="he">「── {name}ちゃんの希望も聞きたい」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

isfj: [
  { stage:'I  ──  THE VOLUNTEER',
    text:`<span class="narr">[子供病院のボランティアで再会]</span>
<span class="he">「── {name}さん、こんなところで」</span>`,
    choices:[
      { text:'「直樹さんに会えると思ってなかった。── 子供たち、なんで来てるんですか？」',
        reaction:'<span class="he">「── {name}さんが聞いてくれること、嬉しい」</span><span class="heart">♡ 直樹、彼自身に興味を持たれた。</span>',
        e:{affection:20, trust:15, calm:8} },
      { text:'「ボランティアです、よろしく」',
        reaction:'<span class="he">「ええ」</span>',
        e:{affection:10, calm:5} },
      { text:'「あ、お疲れ様、忙しそうですね」',
        reaction:'<span class="he">「── ええ」</span> 残念。',
        e:{affection:4} },
      { text:'「先生がボランティアなんて凄い！」',
        reaction:'<span class="he">「── 普通のことです」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE DISCOVERY',
    text:`<span class="narr">[彼が私の小さな善意を発見]</span>
<span class="he">「{name}さん、子供たちにいつも絵本読んでくれてるんですね」</span>`,
    choices:[
      { text:'「直樹さんが気付いてくれたこと、私の今日の宝物」',
        reaction:'<span class="he">「── {name}さん、ずっと見てましたから」</span><span class="heart">♡ 直樹、細やかな相互観察を実感。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「気付いてくれてありがとう」',
        reaction:'笑顔。',
        e:{affection:10, calm:5} },
      { text:'「大したことないですよ」',
        reaction:'<span class="he">「── そういう謙遜、{name}さんらしい」</span> でも残念。',
        e:{affection:4} },
      { text:'「直樹さんの方が凄いです」',
        reaction:'<span class="he">「── 自分の話を逸らさないで」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE CARE',
    text:`<span class="narr">[彼が私の食事や睡眠を心配]</span>
<span class="he">「{name}さん、最近、目の下のクマ、心配です」</span>`,
    choices:[
      { text:'「直樹に見られていると思うと、それだけで眠れる気がする」',
        reaction:'<span class="he">「── {name}さん、僕の役割を、与えてくれて、ありがとう」</span><span class="heart">♡ 直樹、{name}に存在を認められた。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「ありがとう、気をつける」',
        reaction:'<span class="he">「無理しないで」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、見ないでよ恥ずかしい」',
        reaction:'<span class="he">「── ごめんなさい」</span> 萎縮。',
        e:{affection:4} },
      { text:'「直樹さんも疲れた顔してるよ？」',
        reaction:'<span class="he">「── 大丈夫です」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE ROLE REVERSAL',
    text:`<span class="narr">[彼が過労で倒れる]</span>
<span class="he">「── {name}さん、僕、自分のことは後回しで」</span>`,
    choices:[
      { text:'「今度は私が守る番。── 病院、私が連れて行く」',
        reaction:'<span class="he">「── {name}さん、初めて、頼っていいですか」</span><span class="heart">♡ 直樹、{name}に守られる側に。</span>',
        e:{affection:20, trust:18, calm:10} },
      { text:'「ゆっくり休んで」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、看護師なのに自分の体雑にしすぎ」',
        reaction:'<span class="he">「── 説教は、辛いです」</span> 萎縮。',
        e:{affection:4} },
      { text:'「私、看病は得意じゃないんで…」',
        reaction:'<span class="he">「── 大丈夫です、一人で」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[彼が回復後]</span>
<span class="he">「{name}さん。── 君を守りたい人生を、ください」</span>`,
    choices:[
      { text:'「守る・守られるじゃなくて、── お互い守り合う人生、はじめよう」',
        reaction:'<span class="he">「── {name}さん、それが、僕の本当の願いです」</span><span class="heart">♡ 直樹、対等な家庭を確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、お願いします」',
        reaction:'涙ぐむ。',
        e:{affection:10, calm:8} },
      { text:'「えー、私が守ってもらう側です」',
        reaction:'<span class="he">「── そうじゃなく、対等で」</span> 微妙。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 待ちます、いつまでも」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

istj: [
  { stage:'I  ──  THE LEGAL CONSULT',
    text:`<span class="narr">[法律相談]</span>
<span class="he">「{name}さん、ご相談、伺います。── 30分、お時間頂きます」</span>`,
    choices:[
      { text:'「ありがとうございます。── 私の質問、3点に整理してきました。順番でいいですか」',
        reaction:'<span class="he">「── {name}さん、最高の依頼人です」</span><span class="heart">♡ 慎一、効率的な準備に深く好感。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「お忙しい中、ありがとう」',
        reaction:'<span class="he">「ええ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっと、長くなりそうで、すみません」',
        reaction:'<span class="he">「── ご準備、お任せします」</span> 残念。',
        e:{affection:4} },
      { text:'「弁護士の先生、頼れますよね」',
        reaction:'<span class="he">「── 私の専門範囲内なら」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE RELATIONSHIP CHANGE',
    text:`<span class="narr">[相談後、彼の提案]</span>
<span class="he">「{name}さん。── 弁護士と依頼人の関係を、変えたい、と思っています」</span>`,
    choices:[
      { text:'「同じことを、私も考えてました。── 関係性の更新、正式に話しましょう」',
        reaction:'<span class="he">「── {name}さん、勇気が、要りました」</span><span class="heart">♡ 慎一、対等な決断に深く感激。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「えっ、嬉しいです」',
        reaction:'慎一、安堵。',
        e:{affection:10, calm:5} },
      { text:'「えっ、依頼人と弁護士って、ダメじゃ…」',
        reaction:'<span class="he">「── 仰る通り。撤回します」</span> 失望。',
        e:{affection:4} },
      { text:'「変えたい、って、どういう意味？」',
        reaction:'<span class="he">「── 言葉通りです」</span> ぎこちなく。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE RULES',
    text:`<span class="narr">[彼が業界規則に悩む]</span>
<span class="he">「── {name}さんとの関係、業界倫理に抵触しないか、夜眠れません」</span>`,
    choices:[
      { text:'「規則の中で、私たちが取れる最大限の合法性、一緒に整理しましょう」',
        reaction:'<span class="he">「── {name}さん、本気で、考えてくれるんですね」</span><span class="heart">♡ 慎一、規則も含めた対等性に深く感謝。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「大丈夫、ゆっくり考えて」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、別にバレなければいいじゃない」',
        reaction:'<span class="he">「── それは、僕の流儀ではないです」</span> 失望。',
        e:{affection:4} },
      { text:'「規則なんて、無視すれば？」',
        reaction:'<span class="he">「── {name}さん、本気ですか？」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE REFUSAL',
    text:`<span class="narr">[別の依頼を断ると言い出す]</span>
<span class="he">「{name}さんとの関係を守るため、その案件、断ります」</span>`,
    choices:[
      { text:'「私のために、仕事を犠牲にしないで。── 私たちの関係は、別の解で守ろう」',
        reaction:'<span class="he">「── {name}さん、君は、僕の人生を守る人だ」</span><span class="heart">♡ 慎一、{name}に深く感謝。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「えっ、それでいいの？」',
        reaction:'<span class="he">「{name}さんを優先します」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、ありがとう、嬉しい」',
        reaction:'<span class="he">「── 嬉しいだけ、ですか」</span> 失望。',
        e:{affection:4} },
      { text:'「それは違う、案件は受けて」',
        reaction:'<span class="he">「── 分かりました」</span> 義務的。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[告白]</span>
<span class="he">「{name}さん。── 規則を超えても、君と一緒にいたい」</span>`,
    choices:[
      { text:'「規則の中で、最も誠実な形で、一緒にいる方法を、二人で建てよう」',
        reaction:'<span class="he">「── {name}さん、その答え、僕の人生で最も嬉しい」</span><span class="heart">♡ 慎一、規則の中での愛に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「ありがとう、私も」',
        reaction:'涙ぐむ。',
        e:{affection:10, calm:8} },
      { text:'「えっ、規則破ってくれるんだ？」',
        reaction:'<span class="he">「── そういう意味では、ない」</span> 失望。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 待ちます、必ず」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

isfp: [
  { stage:'I  ──  THE MODEL REQUEST',
    text:`<span class="narr">[彼が私のモデルを依頼]</span>
<span class="he">「── {name}を、僕の被写体にさせてほしい」</span>`,
    choices:[
      { text:'「光栄。── 涼が見ている私を、見せて？」',
        reaction:'<span class="he">「── {name}、その質問が、僕の作品のテーマ」</span><span class="heart">♡ 涼、感性の共有に魅了。</span>',
        e:{affection:20, trust:15, heart:10} },
      { text:'「ぜひ、お願いします」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、私で大丈夫？モデル経験ないし…」',
        reaction:'<span class="he">「── 大丈夫です」</span> 距離。',
        e:{affection:4} },
      { text:'「お金、いただいていいんですか？」',
        reaction:'<span class="he">「── そういう話じゃなくて」</span> 失望。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE EXHIBITION PREP',
    text:`<span class="narr">[個展準備で時間共有]</span>
<span class="he">「{name}と過ごす時間、僕の作品の質を、変えた」</span>`,
    choices:[
      { text:'「私が変えたんじゃなくて、涼が私を通じて、自分の感性を深めただけ」',
        reaction:'<span class="he">「── {name}、その理解、僕の救い」</span><span class="heart">♡ 涼、彼の本質を見抜かれた。</span>',
        e:{affection:20, trust:18, calm:8} },
      { text:'「私も、楽しい時間」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「私のおかげって嬉しい！」',
        reaction:'<span class="he">「── そうじゃなくて」</span> 寂しい。',
        e:{affection:4} },
      { text:'「もっと私のこと撮って」',
        reaction:'<span class="he">「── 君を撮るのは、僕のため」</span> 距離。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE FAMILY CONFLICT',
    text:`<span class="narr">[彼の両親が創作を反対]</span>
<span class="he">「── 親が、写真は趣味止まり、医学部に戻れと」</span>`,
    choices:[
      { text:'「涼の人生は、涼が決めること。── 私は、君の選択を支える」',
        reaction:'<span class="he">「── {name}、その言葉が、僕の人生の盾」</span><span class="heart">♡ 涼、彼の選択を支持された。</span>',
        e:{affection:20, trust:20, calm:8} },
      { text:'「親の気持ちも分かる、けど」',
        reaction:'涼、複雑。',
        e:{affection:10, calm:5} },
      { text:'「えー、医者の方が安定するし、いいんじゃない？」',
        reaction:'<span class="he">「── やっぱり、{name}も」</span> 絶望。',
        e:{affection:4} },
      { text:'「親に従った方が、楽だよ？」',
        reaction:'<span class="he">「── 言わないで欲しかった」</span> 自己崩壊。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE CANCEL CRISIS',
    text:`<span class="narr">[個展中止の危機]</span>
<span class="he">「── {name}、個展、出来ないかも」</span>`,
    choices:[
      { text:'「出来なくても、涼が撮った瞬間は、ずっと残る。── 私が、見続けてる」',
        reaction:'涙。<span class="he">「── {name}、君は、僕の世界そのもの」</span><span class="heart">♡ 涼、感性の存在意義を肯定された。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「大丈夫、また機会ある」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、ここまで来たのに勿体ない！」',
        reaction:'<span class="he">「── 圧、です」</span> 萎縮。',
        e:{affection:4} },
      { text:'「私、何かできることある？」',
        reaction:'<span class="he">「── 君がいてくれれば、それで」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[個展開催後]</span>
<span class="he">「{name}。── 君が、僕の被写体で在り続けてくれる？」</span>`,
    choices:[
      { text:'「在り続ける。── 涼の感性が変わったら、私も新しい私を見せる」',
        reaction:'<span class="he">「── {name}、君と一緒なら、僕は撮り続けられる」</span><span class="heart">♡ 涼、共に変化する愛に確信。</span>',
        e:{affection:20, trust:20, calm:15} },
      { text:'「うん、ずっと」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:8} },
      { text:'「私のことだけ撮って、他は撮らないで」',
        reaction:'<span class="he">「── 束縛、苦しい」</span> 萎縮。',
        e:{affection:4} },
      { text:'「考えさせて、責任重い」',
        reaction:'<span class="he">「── ですよね、ごめんなさい」</span> 寂しい。',
        e:{affection:4} }
    ] }
],

esfp: [
  { stage:'I  ──  THE SET',
    text:`<span class="narr">[撮影現場、私がスタイリスト]</span>
<span class="he">「{name}ちゃん、俺の今日の衣装、君のセンスでお願い」</span>`,
    choices:[
      { text:'「任せて。── 楓くんの輝きを、最大化する3パターン用意した」',
        reaction:'<span class="he">「{name}ちゃん、最高の相棒だ」</span><span class="heart">♡ 楓、プロとして応える{name}に魅了。</span>',
        e:{affection:20, trust:12, heart:15} },
      { text:'「頑張ります、何でも」',
        reaction:'<span class="he">「楽しみ」</span>',
        e:{affection:10, calm:5} },
      { text:'「えっ、私で大丈夫かな…」',
        reaction:'<span class="he">「{name}ちゃん、自信持って」</span> 寂しい。',
        e:{affection:4} },
      { text:'「楓くんに合わせます」',
        reaction:'<span class="he">「{name}ちゃんの提案、聞きたい」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE RUNWAY',
    text:`<span class="narr">[ファッションショー、彼が会場を盛り上げる]</span>
<span class="he">「{name}ちゃん、見てた？俺の今日のウォーク」</span>`,
    choices:[
      { text:'「見てた。── 楓くんの目線、3秒、私と合った瞬間あったよね」',
        reaction:'<span class="he">「── {name}ちゃん、気づいた？俺もそれだけ覚えてる」</span><span class="heart">♡ 楓、細かい瞬間の共有に深く嬉しい。</span>',
        e:{affection:20, trust:12, heart:15} },
      { text:'「カッコよかった！」',
        reaction:'<span class="he">「ありがと」</span>',
        e:{affection:10, heart:5} },
      { text:'「あー、人多くて、ちゃんと見れなかった…」',
        reaction:'<span class="he">「── あー、寂しい」</span> 残念。',
        e:{affection:4} },
      { text:'「他のモデルも素敵だったね」',
        reaction:'<span class="he">「── 俺の話してよ」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE WORLD TOUR',
    text:`<span class="narr">[パリ・ミラノ・東京と転戦]</span>
<span class="he">「{name}ちゃん、来週ミラノ、3日だけ来てくれる？」</span>`,
    choices:[
      { text:'「行く。── 楓くんの非日常に、私が日常を持ち込む」',
        reaction:'<span class="he">「── {name}ちゃん、それが俺の癒し」</span><span class="heart">♡ 楓、華やかさと日常の融合に深く幸せ。</span>',
        e:{affection:20, trust:15, heart:12} },
      { text:'「行く！」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ仕事休めないかも…」',
        reaction:'<span class="he">「{name}ちゃん、無理しないで」</span> 寂しい。',
        e:{affection:4} },
      { text:'「ミラノって、何しに行くの？」',
        reaction:'<span class="he">「── 楓のため、じゃダメ？」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE SCANDAL',
    text:`<span class="narr">[他のモデルとの写真流出]</span>
<span class="he">「{name}ちゃん、ごめん、誤解だから、信じて」</span>`,
    choices:[
      { text:'「楓を信じる、信じてる、けど、── 説明、ちゃんと聞かせて、対等に」',
        reaction:'<span class="he">「── {name}ちゃん、それが、最高の彼女の対応」</span><span class="heart">♡ 楓、信頼＋透明性に深く感謝。</span>',
        e:{affection:20, trust:18, heart:10} },
      { text:'「うん、信じる」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, trust:5} },
      { text:'「えっ、最低！信じてたのに！」',
        reaction:'<span class="he">「── 重い、{name}ちゃん」</span> 残念。',
        e:{affection:4} },
      { text:'「いいよ、別に気にしてない」',
        reaction:'<span class="he">「── 何で怒らないの？怖い」</span>',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[告白]</span>
<span class="he">「{name}ちゃん。── 俺の人生で、{name}ちゃんだけは、別格」</span>`,
    choices:[
      { text:'「楓の『別格』、ずっと私にして？── 私も楓を、世界で一番眩しく見続ける」',
        reaction:'<span class="he">「── {name}ちゃん、その言葉、永遠に保存する」</span><span class="heart">♡ 楓、輝きの相互認証に確信。</span>',
        e:{affection:20, trust:15, heart:15} },
      { text:'「私も、楓くんが特別」',
        reaction:'<span class="he">「やった！」</span>',
        e:{affection:10, heart:5} },
      { text:'「えー、本当？モデル仲間にも言ってない？」',
        reaction:'<span class="he">「── 信じてよ」</span> 寂しい。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 寂しい、{name}ちゃん」</span>',
        e:{affection:4} }
    ] }
],

enfp: [
  { stage:'I  ──  THE INVITE',
    text:`<span class="narr">[彼が私のYouTube動画出演を依頼]</span>
<span class="he">「{name}、俺のチャンネル、出演してくれない？直感で、絶対バズる」</span>`,
    choices:[
      { text:'「直感、信じる。── 私の専門も活かせる企画、3つ提案する」',
        reaction:'<span class="he">「{name}、最高すぎ」</span><span class="heart">♡ 蒼太、直感＋具体性に魅了。</span>',
        e:{affection:20, trust:12, heart:12} },
      { text:'「えっ、嬉しい、出ます」',
        reaction:'<span class="he">「やった」</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ、私、顔出しNG…」',
        reaction:'<span class="he">「── そっか、残念」</span> 失望。',
        e:{affection:4} },
      { text:'「再生回数、保証してくれる？」',
        reaction:'<span class="he">「── 直感の話だよ」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'II  ──  THE VIRAL',
    text:`<span class="narr">[共演動画がバズる、視聴者からカップル疑惑]</span>
<span class="he">「{name}、俺ら、もうカップル扱いされてるよ」</span>`,
    choices:[
      { text:'「視聴者の直感も、私たちと同じ周波数。── 否定する必要ある？」',
        reaction:'<span class="he">「── {name}、ヤバい、最高の彼女」</span><span class="heart">♡ 蒼太、視聴者の直感を肯定された。</span>',
        e:{affection:20, trust:15, heart:12} },
      { text:'「えっ、恥ずかしい」',
        reaction:'<span class="he">「俺、嬉しいけど」</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ、誤解されたら困る、否定しないと」',
        reaction:'<span class="he">「── 寂しい」</span> 萎縮。',
        e:{affection:4} },
      { text:'「私、有名になりたくないんだけど」',
        reaction:'<span class="he">「── 仕方ないか」</span> 残念。',
        e:{affection:4} }
    ] },
  { stage:'III  ──  THE COLLAB',
    text:`<span class="narr">[一緒にチャンネル始めようと提案]</span>
<span class="he">「{name}、俺らで、新しいチャンネル、作らない？」</span>`,
    choices:[
      { text:'「作る。── テーマ案、3つ。今夜詰める？」',
        reaction:'<span class="he">「{name}、運命の相棒だ」</span><span class="heart">♡ 蒼太、即決＋共創に確信。</span>',
        e:{affection:20, trust:15, heart:12} },
      { text:'「やってみたい、楽しそう」',
        reaction:'<span class="he">「最高」</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ、リスク大きすぎ…」',
        reaction:'<span class="he">「── 安全第一だよね」</span> 失望。',
        e:{affection:4} },
      { text:'「蒼太に任せる、私は出演するだけ」',
        reaction:'<span class="he">「── 対等じゃない」</span> 寂しい。',
        e:{affection:4} }
    ] },
  { stage:'IV  ──  THE BACKLASH',
    text:`<span class="narr">[視聴者からの批判で彼が落ち込む]</span>
<span class="he">「── {name}、コメ欄、辛い。── 俺、無理かも」</span>`,
    choices:[
      { text:'「批判は、私たちが既存の枠組みを壊してる証拠。── 一緒に、新しい答え作ろう」',
        reaction:'<span class="he">「── {name}、君が、俺の盾と剣」</span><span class="heart">♡ 蒼太、彼の脆さを守られた。</span>',
        e:{affection:20, trust:20, calm:10} },
      { text:'「気にしないで、好きでやってる人多いよ」',
        reaction:'<span class="he">「ありがとう」</span>',
        e:{affection:10, calm:5} },
      { text:'「えー、メンタル弱いね蒼太、強くなって」',
        reaction:'<span class="he">「── 説教、辛い」</span> 萎縮。',
        e:{affection:4} },
      { text:'「やめてもいいんじゃない？」',
        reaction:'<span class="he">「── {name}、君も諦めるの？」</span> 絶望。',
        e:{affection:4} }
    ] },
  { stage:'V  ──  THE CONFESSION',
    text:`<span class="narr">[告白]</span>
<span class="he">「{name}と一緒なら、何でも作れる。── 結婚も、家庭も、人生も」</span>`,
    choices:[
      { text:'「全部、一緒に作ろう。── 蒼太の直感、私の論理、最強のチーム」',
        reaction:'<span class="he">「{name}、運命的に、一生分の言葉」</span><span class="heart">♡ 蒼太、感情と論理の融合に確信。</span>',
        e:{affection:20, trust:18, heart:15} },
      { text:'「うん、一緒に作る」',
        reaction:'<span class="he">「最高」</span>',
        e:{affection:10, heart:5} },
      { text:'「えっ、結婚も？早すぎない？」',
        reaction:'<span class="he">「── {name}、直感で来てよ」</span> 寂しい。',
        e:{affection:4} },
      { text:'「考えさせて」',
        reaction:'<span class="he">「── 直感、信じて」</span> 寂しい。',
        e:{affection:4} }
    ] }
]

};
