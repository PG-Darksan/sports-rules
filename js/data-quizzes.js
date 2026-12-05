/* ==========================================================================
   60 Sports Rules Multiple-Choice Quizzes (5 Questions per Sport × 12 Sports)
   Difficulties: beginner / intermediate / advanced
   ========================================================================== */
(function (global) {
  "use strict";

  const QUIZZES = [
    /* ---------------- SOCCER (5) ---------------- */
    {
      id: "q-soc-1",
      sportId: "soccer",
      difficulty: "beginner",
      question: "サッカーで、次のうち「直接受けてもオフサイドにならない」リスタートはどれ？",
      options: ["直接フリーキック", "コーナーキック", "センターからのキックオフ", "間接フリーキック"],
      answer: 1,
      explanation: "オフサイドが適用されないリスタートは「スローイン」「コーナーキック」「ゴールキック」の3つです。"
    },
    {
      id: "q-soc-2",
      sportId: "soccer",
      difficulty: "beginner",
      question: "サッカーのゴール判定で、ボールがどれくらいゴールラインを越えたら得点になる？",
      options: ["半分以上越えたとき", "少しでも線に触れたとき", "ボール全体が完全に越えたとき", "バウンドしたとき"],
      answer: 2,
      explanation: "真上から見てボールの全体（100%）がラインを完全に越えたときにゴールまたはアウト・オブ・プレーになります。"
    },
    {
      id: "q-soc-3",
      sportId: "soccer",
      difficulty: "intermediate",
      question: "サッカーで、味方が足で意図的に蹴ったバックパスをGKが自陣ペナルティエリア内で手でキャッチするとどうなる？",
      options: ["PK（ペナルティキック）", "相手の間接フリーキック", "GKにレッドカード", "問題なくプレー続行"],
      answer: 1,
      explanation: "味方の足による意図的なバックパスやスローインをGKが手で扱うと「バックパス反則」で相手の間接フリーキックになります（頭や胸で戻したボールならキャッチOK）。"
    },
    {
      id: "q-soc-4",
      sportId: "soccer",
      difficulty: "intermediate",
      question: "オフサイドポジションにいても「オフサイドにならない」条件として正しいのはどれ？",
      options: ["自陣（ハーフウェイラインより自陣側）にいるとき", "相手ペナルティエリア内にいるとき", "シュートを打つ直前のとき", "相手が10人以下のとき"],
      answer: 0,
      explanation: "自陣にいる選手は、相手守備陣が全員前に出ていてもオフサイドにはなりません。"
    },
    {
      id: "q-soc-5",
      sportId: "soccer",
      difficulty: "advanced",
      question: "PK（ペナルティキック）を蹴るペナルティマークは、ゴールラインから何メートルの距離にある？",
      options: ["9.15メートル", "11メートル", "16.5メートル", "18メートル"],
      answer: 1,
      explanation: "ペナルティマークはゴールラインの中央から11m（12ヤード）の位置です。なお9.15mは壁の距離・センターサークル半径です。"
    },

    /* ---------------- BASEBALL (5) ---------------- */
    {
      id: "q-bas-1",
      sportId: "baseball",
      difficulty: "beginner",
      question: "野球で、打者が「一塁へ駆け抜けた」あとファウル側へ出た場合、タッチされるとどうなる？",
      options: ["アウトになる", "セーフ（一塁のみ駆け抜けOK）", "二塁へ進む義務が生じる", "ボークになる"],
      answer: 1,
      explanation: "一塁だけはファウル側へ駆け抜けてもタッチアウトになりません。ただし二塁へ進もうとする素振りを見せるとタッチ対象になります。"
    },
    {
      id: "q-bas-2",
      sportId: "baseball",
      difficulty: "intermediate",
      question: "「インフィールドフライ」が適用されないアウトカウントはどれ？",
      options: ["0アウト", "1アウト", "2アウト", "すべてのアウトカウントで適用される"],
      answer: 2,
      explanation: "インフィールドフライは「0死または1死」で「1・2塁または満塁」のときに適用されます。2死では適用されません。"
    },
    {
      id: "q-bas-3",
      sportId: "baseball",
      difficulty: "intermediate",
      question: "野球の「振り逃げ」で、1塁に走者がいても打者が1塁へ走れるのはどの状況？",
      options: ["0アウトのとき", "1アウトのとき", "2アウトのとき", "いつでも走れる"],
      answer: 2,
      explanation: "第3ストライクを捕手が落球したとき、0死・1死は1塁が空いている場合のみですが、2死なら1塁に走者がいても振り逃げできます。"
    },
    {
      id: "q-bas-4",
      sportId: "baseball",
      difficulty: "advanced",
      question: "外野フライで走者がタッチアップするとき、元の塁から離れてよい最も早い瞬間はいつ？",
      options: ["打者が打った瞬間", "野手のグラブにボールが最初に触れた瞬間", "野手が完全に捕球して静止した瞬間", "審判がアウトとコールした瞬間"],
      answer: 1,
      explanation: "野手がお手玉しても、最初にグラブ（または体）に触れた瞬間から離塁可能です。故意にお手玉して時間稼ぎするのを防ぐためのルールです。"
    },
    {
      id: "q-bas-5",
      sportId: "baseball",
      difficulty: "beginner",
      question: "2ストライクの状態でバントした打球がファウルになった場合、どう判定される？",
      options: ["そのまま2ストライク継続", "三振アウト（スリーバント失敗）", "四球で一塁へ", "打ち直し"],
      answer: 1,
      explanation: "通常の打撃と違い、2ストライク後のバントがファウルになると「スリーバント失敗」で三振アウトとなります。"
    },

    /* ---------------- BASKETBALL (5) ---------------- */
    {
      id: "q-bsk-1",
      sportId: "basketball",
      difficulty: "beginner",
      question: "バスケットボール（FIBAルール）で、攻撃権を得てからシュートをリングに当てなければならない制限時間は？",
      options: ["14秒", "20秒", "24秒", "30秒"],
      answer: 2,
      explanation: "ショットクロックは24秒です。なお、オフェンスリバウンドを取った場合は14秒にリセットされます。"
    },
    {
      id: "q-bsk-2",
      sportId: "basketball",
      difficulty: "beginner",
      question: "シュートを放つ瞬間に足が3ポイントラインを少し踏んでいた場合、入ると何点？",
      options: ["3点", "2点", "1点", "バイオレーションで0点"],
      answer: 1,
      explanation: "3ポイントライン自体は2ポイントエリアに含まれます。完全にラインの外側から放ったシュートのみ3点です。"
    },
    {
      id: "q-bsk-3",
      sportId: "basketball",
      difficulty: "intermediate",
      question: "FIBA（国際・日本）ルールで、1人の選手が何回目のパーソナルファウルで退場になる？",
      options: ["3回", "4回", "5回", "6回"],
      answer: 2,
      explanation: "FIBA・日本の公式ルールでは5回で退場です（NBAのみ6回）。"
    },
    {
      id: "q-bsk-4",
      sportId: "basketball",
      difficulty: "intermediate",
      question: "攻撃側がバックコート（自陣）からフロントコート（相手陣）へボールを運ばなければならない制限時間は？",
      options: ["3秒", "5秒", "8秒", "12秒"],
      answer: 2,
      explanation: "「8秒ルール」により、攻撃開始から8秒以内にセンターラインを越えてフロントコートへ運ぶ必要があります。"
    },
    {
      id: "q-bsk-5",
      sportId: "basketball",
      difficulty: "advanced",
      question: "攻撃側選手が相手のペイントエリア（制限区域）内に連続して留まれる上限時間は？",
      options: ["3秒未満", "5秒未満", "8秒未満", "時間制限なし"],
      answer: 0,
      explanation: "「3秒ルール」により、攻撃側選手はペイントエリア内に連続3秒以上留まるとバイオレーションになります。"
    },

    /* ---------------- VOLLEYBALL (5) ---------------- */
    {
      id: "q-vol-1",
      sportId: "volleyball",
      difficulty: "beginner",
      question: "バレーボールで、サーブ権を取り戻したときのローテーションの回転方向は？",
      options: ["時計回り", "反時計回り", "毎回チームが選べる", "前後だけ入れ替わる"],
      answer: 0,
      explanation: "サーブ権を獲得するたびに、コート上の6人は「時計回り」に1ポジションずつ移動します。"
    },
    {
      id: "q-vol-2",
      sportId: "volleyball",
      difficulty: "beginner",
      question: "バレーボールで「足で蹴ってボールをレシーブする」行為はルール上どうなる？",
      options: ["キック反則で相手得点", "合法（体のどの部位でもOK）", "リベロのみ許可される", "警告が与えられる"],
      answer: 1,
      explanation: "バレーボールでは足や頭を含め、体のどの部位でボールに触れても合法です！"
    },
    {
      id: "q-vol-3",
      sportId: "volleyball",
      difficulty: "intermediate",
      question: "守備専門の「リベロ」がルール上おこなうことが禁止されているプレーはどれ？",
      options: ["後衛選手との何度もの交代", "ダイビングレシーブ", "サーブやブロック", "アンダーハンドトス"],
      answer: 2,
      explanation: "国際ルールでは、リベロはサーブ・ブロック（ブロックの試み含む）・ネットより高い位置からのアタックヒットが禁止されています。"
    },
    {
      id: "q-vol-4",
      sportId: "volleyball",
      difficulty: "intermediate",
      question: "5セットマッチのバレーボールで、最終第5セットは何点先取で勝利？",
      options: ["11点", "15点", "21点", "25点"],
      answer: 1,
      explanation: "第1〜4セットは25点先取、最終第5セットのみ15点先取（いずれも2点差必要）です。"
    },
    {
      id: "q-vol-5",
      sportId: "volleyball",
      difficulty: "advanced",
      question: "ブロックでボールに触れた後、同じチームはあと何回までボールに触って返球できる？",
      options: ["1回", "2回", "3回（ブロックは回数に含まない）", "0回（即相手へ返す）"],
      answer: 2,
      explanation: "ブロックの接触はチームの3打制限に含まれないため、ブロック後にさらに3回触って攻撃できます。"
    },

    /* ---------------- TENNIS (5) ---------------- */
    {
      id: "q-ten-1",
      sportId: "tennis",
      difficulty: "beginner",
      question: "テニスで「0点」のことを英語で何と呼ぶ？",
      options: ["ゼロ (Zero)", "ラブ (Love)", "ニール (Nil)", "ナッシング (Nothing)"],
      answer: 1,
      explanation: "テニスでは0ポイントを「ラブ（Love）」と呼びます（フランス語で卵を意味する l'œuf が由来という説が有名です）。"
    },
    {
      id: "q-ten-2",
      sportId: "tennis",
      difficulty: "beginner",
      question: "テニスで40対40の同点状態のことを何と呼ぶ？",
      options: ["タイブレーク", "アドバンテージ", "デュース", "セットポイント"],
      answer: 2,
      explanation: "40-40がデュース（Deuce）。そこから1ポイントリードするとアドバンテージ、さらにもう1ポイント取るとゲーム獲得です。"
    },
    {
      id: "q-ten-3",
      sportId: "tennis",
      difficulty: "intermediate",
      question: "サーブがネットの上端に触れて正しいサービスボックスに入った場合、何回まで「レット（やり直し）」できる？",
      options: ["1回まで", "2回まで", "3回まで", "回数制限なし"],
      answer: 3,
      explanation: "サーブのレットには回数制限がありません。何度続けてネットに触れて入っても、そのつどやり直しになります。"
    },
    {
      id: "q-ten-4",
      sportId: "tennis",
      difficulty: "intermediate",
      question: "通常のセットでゲームカウントが「6-6」になったときのタイブレークは、原則何ポイント先取？",
      options: ["5ポイント", "7ポイント", "10ポイント", "15ポイント"],
      answer: 1,
      explanation: "通常のタイブレークは2点差をつけて7ポイント先取です（グランドスラムの最終セットのみ10ポイントマッチタイブレークを採用）。"
    },
    {
      id: "q-ten-5",
      sportId: "tennis",
      difficulty: "advanced",
      question: "サーブを打つ瞬間より前に、サーバーの足がベースラインを踏んでしまうと何という反則？",
      options: ["ダブルフォルト", "フットフォルト", "ラインオーバー", "ノットアップ"],
      answer: 1,
      explanation: "インパクト前にベースラインを踏んだりコート内へ入ったりすると「フットフォルト」となり、フォルト（1回失敗）とみなされます。"
    },

    /* ---------------- RUGBY (5) ---------------- */
    {
      id: "q-rug-1",
      sportId: "rugby",
      difficulty: "beginner",
      question: "ラグビー（15人制）で「トライ」を決めたときに入る点数は何点？",
      options: ["3点", "4点", "5点", "6点"],
      answer: 2,
      explanation: "トライは5点！さらにその直後のコンバージョンゴール（2点）を決めると合計7点になります。"
    },
    {
      id: "q-rug-2",
      sportId: "rugby",
      difficulty: "beginner",
      question: "ラグビーで、ボールをキャッチミス等で前方に落としてしまう反則は何と呼ばれる？",
      options: ["スローフォワード", "ノックオン", "オフサイド", "ノットリリースザボール"],
      answer: 1,
      explanation: "ボールを手や腕で前方に落とす・弾く反則は「ノックオン（ノックフォワード）」と呼ばれ、相手ボールのスクラムになります。"
    },
    {
      id: "q-rug-3",
      sportId: "rugby",
      difficulty: "intermediate",
      question: "ラグビーでイエローカード（シンビン）が出された選手は、何分間の一時退場になる？",
      options: ["2分間", "5分間", "10分間", "15分間"],
      answer: 2,
      explanation: "15人制ラグビーのシンビン（一時退場）は10分間です。時間経過後にグラウンドへ戻れます。"
    },
    {
      id: "q-rug-4",
      sportId: "rugby",
      difficulty: "intermediate",
      question: "ラグビーのペナルティゴールとドロップゴールの得点はそれぞれ何点？",
      options: ["どちらも2点", "どちらも3点", "ペナルティ3点・ドロップ2点", "ペナルティ2点・ドロップ3点"],
      answer: 1,
      explanation: "ペナルティゴールもドロップゴールもどちらも3点です。コンバージョンゴールのみ2点です。"
    },
    {
      id: "q-rug-5",
      sportId: "rugby",
      difficulty: "advanced",
      question: "ラグビーで後半40分のホーンが鳴った瞬間、まだプレーが続いている場合どうなる？",
      options: ["ホーンと同時に即終了", "次に反則やタッチアウト等でボールが死ぬまで続く", "あと1分だけ延長する", "トライするまで終わらない"],
      answer: 1,
      explanation: "時間切れのホーンが鳴ってもインプレー中は試合が続行し、タッチラインへ出る・ノックオンする・得点するなどでプレーが切れた瞬間にノーサイドになります。"
    },

    /* ---------------- BADMINTON (5) ---------------- */
    {
      id: "q-bad-1",
      sportId: "badminton",
      difficulty: "beginner",
      question: "バドミントンの1ゲームは原則何点先取？",
      options: ["11点", "15点", "21点", "25点"],
      answer: 2,
      explanation: "現在のラリーポイント制では21点先取・3ゲーム中2ゲーム先取で勝利です。"
    },
    {
      id: "q-bad-2",
      sportId: "badminton",
      difficulty: "beginner",
      question: "バドミントンでサーバーの得点が「偶数（0, 2, 4...）」のとき、サーブはどこから打つ？",
      options: ["右のサービスコート", "左のサービスコート", "中央ライン上", "どちらでもよい"],
      answer: 0,
      explanation: "偶数は右サービスコート、奇数は左サービスコートから対角線上に打つルールです。"
    },
    {
      id: "q-bad-3",
      sportId: "badminton",
      difficulty: "intermediate",
      question: "バドミントンで20-20からデュースが続き「29-29」になった場合、何点目で決着する？",
      options: ["30点目（次の1点で終了！）", "31点目（2点差つくまで）", "引き分け再試合", "35点打ち切り"],
      answer: 0,
      explanation: "バドミントンは最大30点打ち切りルール。29-29の次の1点（30点目）を取った時点でそのゲームが決着します。"
    },
    {
      id: "q-bad-4",
      sportId: "badminton",
      difficulty: "intermediate",
      question: "国際ルールで、バドミントンのサーブを打つ瞬間にシャトル全体が収まっていなければならない床からの高さ上限は？",
      options: ["0.95メートル以下", "1.15メートル以下", "1.35メートル以下", "肩の高さ以下"],
      answer: 1,
      explanation: "BWFの固定高ルールにより、インパクト時にシャトル全体がコート面から1.15m以下である必要があります。"
    },
    {
      id: "q-bad-5",
      sportId: "badminton",
      difficulty: "advanced",
      question: "バドミントンの「シングルス」と「ダブルス」のラリー中のコートの広さの違いとして正しいのは？",
      options: ["シングルスの方が横幅が広い", "ダブルスの方が横幅が広く、奥行きは同じ", "シングルスの方が奥行きが長い", "まったく同じ広さ"],
      answer: 1,
      explanation: "ラリー中はどちらも一番奥のラインまで使いますが、横幅はダブルスの方が左右のサイドライン分広くなります（ただしダブルスのサーブ時のみ奥の手前ラインまで）。"
    },

    /* ---------------- TABLE TENNIS (5) ---------------- */
    {
      id: "q-tt-1",
      sportId: "tabletennis",
      difficulty: "beginner",
      question: "卓球の1ゲームは何点先取？",
      options: ["11点", "15点", "21点", "25点"],
      answer: 0,
      explanation: "2001年のルール改正以降、卓球は1ゲーム11点先取制となっています。"
    },
    {
      id: "q-tt-2",
      sportId: "tabletennis",
      difficulty: "beginner",
      question: "卓球のサーブ権は原則何本ごとに交代する？（デュース前）",
      options: ["1本交代", "2本交代", "3本交代", "5本交代"],
      answer: 1,
      explanation: "通常は2本交代、10-10のデュースからは2点差がつくまで1本交代になります。"
    },
    {
      id: "q-tt-3",
      sportId: "tabletennis",
      difficulty: "intermediate",
      question: "卓球のサーブで、ボールを手から垂直に何cm以上投げ上げる必要がある？",
      options: ["5cm以上", "10cm以上", "16cm以上", "30cm以上"],
      answer: 2,
      explanation: "ほぼ垂直に16cm以上トスを上げ、ボールが落下し始めてから打つ必要があります（ネットの高さ15.25cmより少し高いのが目安）。"
    },
    {
      id: "q-tt-4",
      sportId: "tabletennis",
      difficulty: "intermediate",
      question: "卓球のラリー中、ラケットを持っていない方の手（フリーハンド）を台の天板についてしまったらどうなる？",
      options: ["注意のみで続行", "相手の得点になる（失点）", "レットでやり直し", "サーブ権だけ失う"],
      answer: 1,
      explanation: "プレー中にフリーハンドが台の上面に触れると、即座に相手のポイントになります。"
    },
    {
      id: "q-tt-5",
      sportId: "tabletennis",
      difficulty: "advanced",
      question: "卓球のダブルスにおいて、味方ペアの打球順に関するルールはどれ？",
      options: ["近い方が自由に打ってよい", "必ず味方ペアが交互に1球ずつ打つ", "サーブした人が2回連続で打つ", "前衛と後衛でエリア分担する"],
      answer: 1,
      explanation: "テニスやバドミントンと違い、卓球のダブルスでは味方ペアが必ず交互に打たなければなりません。"
    },

    /* ---------------- AMERICAN FOOTBALL (5) ---------------- */
    {
      id: "q-af-1",
      sportId: "amfootball",
      difficulty: "beginner",
      question: "アメリカンフットボールで、攻撃側は何回の攻撃（ダウン）以内に10ヤード進めば攻撃権を更新できる？",
      options: ["2回", "3回", "4回", "5回"],
      answer: 2,
      explanation: "4回のダウン以内に10ヤード進めば「ファーストダウン更新」となり、再び1stダウンから4回の攻撃権を得ます。"
    },
    {
      id: "q-af-2",
      sportId: "amfootball",
      difficulty: "beginner",
      question: "アメリカンフットボールの「タッチダウン」自体の得点は？（トライフォーポイント前）",
      options: ["5点", "6点", "7点", "8点"],
      answer: 1,
      explanation: "タッチダウンは6点です。その後のトライフォーポイントでキック（1点）を決めると合計7点、プレイ（2点）を決めると合計8点になります。"
    },
    {
      id: "q-af-3",
      sportId: "amfootball",
      difficulty: "intermediate",
      question: "アメフトで、1プレー中に前方へのパス（フォワードパス）を投げられる回数は？",
      options: ["何回でも可能", "スクリメージラインより後ろから1回だけ", "前方パスは禁止", "1stダウンのみ可能"],
      answer: 1,
      explanation: "前方へのフォワードパスは1プレーにつき1回だけ、かつスクリメージラインより後方から投げなければなりません（横・後ろへのラテラルパスは何度でもOK）。"
    },
    {
      id: "q-af-4",
      sportId: "amfootball",
      difficulty: "intermediate",
      question: "アメフトで「フィールドゴール」を決めたときの得点は？",
      options: ["1点", "2点", "3点", "4点"],
      answer: 2,
      explanation: "キックでゴールポストの間を通すフィールドゴールは3点です。"
    },
    {
      id: "q-af-5",
      sportId: "amfootball",
      difficulty: "advanced",
      question: "攻撃側のボールキャリアを、攻撃側の自陣エンドゾーン内でタックルして倒すと守備側に2点が入るプレーを何と呼ぶ？",
      options: ["ファンブル", "インターセプト", "セイフティ", "タッチバック"],
      answer: 2,
      explanation: "守備側が相手を相手のエンドゾーン内で倒すと「セイフティ」で守備側に2点が入り、さらに攻撃権も得られます。"
    },

    /* ---------------- JUDO (5) ---------------- */
    {
      id: "q-jud-1",
      sportId: "judo",
      difficulty: "beginner",
      question: "柔道で、抑え込みが「一本」になる秒数は？",
      options: ["10秒", "15秒", "20秒", "30秒"],
      answer: 2,
      explanation: "現行ルールでは10秒〜19秒で「技あり」、20秒到達で「一本」となります。"
    },
    {
      id: "q-jud-2",
      sportId: "judo",
      difficulty: "beginner",
      question: "柔道で「指導」を何回受けると反則負けになる？",
      options: ["2回", "3回", "4回", "5回"],
      answer: 1,
      explanation: "消極的姿勢や場外などの軽微な反則「指導」が累積3回になると反則負けとなります。"
    },
    {
      id: "q-jud-3",
      sportId: "judo",
      difficulty: "intermediate",
      question: "柔道で本戦4分が終わって同点のときに行われる、時間無制限の延長戦を何と呼ぶ？",
      options: ["サドンデス", "タイブレーク", "ゴールデンスコア", "エキストララウンド"],
      answer: 2,
      explanation: "延長戦は「ゴールデンスコア（GS）」と呼ばれ、先にポイントを取るか相手が指導3回（反則負け）になった瞬間に決着します。"
    },
    {
      id: "q-jud-4",
      sportId: "judo",
      difficulty: "intermediate",
      question: "柔道で、すでに「技あり」を1つ持っている選手が抑え込みに入った場合、何秒で「合わせ技一本」になる？",
      options: ["5秒", "10秒", "15秒", "20秒"],
      answer: 1,
      explanation: "抑え込み10秒で2つ目の「技あり」が成立するため、その瞬間に合わせ技一本で勝利となります！"
    },
    {
      id: "q-jud-5",
      sportId: "judo",
      difficulty: "advanced",
      question: "場内（試合場）で掛け始めた投げ技が、勢いで場外に出てから相手が背中から着地した場合の判定は？",
      options: ["場外なので必ず無効", "場内で技が始まっていれば有効（ポイントになる）", "両者に指導", "やり直し"],
      answer: 1,
      explanation: "場内で開始された連続した技であれば、決まった位置が場外であってもポイントが認められます。"
    },

    /* ---------------- CURLING (5) ---------------- */
    {
      id: "q-cur-1",
      sportId: "curling",
      difficulty: "beginner",
      question: "カーリングで、1つのエンドが終わったときに得点できるのは？",
      options: ["ハウス内にストーンがある両チーム", "中心（ボタン）に最も近いストーンを持つ片方のチームだけ", "後攻（ハンマー）のチームだけ", "ストーンの数が多いチーム"],
      answer: 1,
      explanation: "1エンドで得点できるのはボタンに最も近いストーンを持つ片方のチームだけです。"
    },
    {
      id: "q-cur-2",
      sportId: "curling",
      difficulty: "beginner",
      question: "カーリングで「そのエンドの最終投を投げる有利な後攻権」を何と呼ぶ？",
      options: ["ブラシ", "ハンマー", "ボタン", "スキップ"],
      answer: 1,
      explanation: "後攻権は「ハンマー（Hammer）」と呼ばれます。最後に投げて相手の石を弾いたりボタンへ止めたりできるため圧倒的に有利です。"
    },
    {
      id: "q-cur-3",
      sportId: "curling",
      difficulty: "intermediate",
      question: "カーリングで、先攻チーム（ハンマーを持たない側）が得点することを何と呼ぶ？",
      options: ["スチール", "ブランク", "ドロー", "ガード"],
      answer: 0,
      explanation: "本来不利な先攻チームが得点を奪うことを「スチール（Steal）」と呼びます。"
    },
    {
      id: "q-cur-4",
      sportId: "curling",
      difficulty: "intermediate",
      question: "カーリングの「フリーガードゾーン（5ロックルール）」で、ガードストーンを弾き出してはいけないのは各エンド何投目まで？",
      options: ["2投目まで", "4投目まで", "5投目まで", "8投目まで"],
      answer: 2,
      explanation: "現在の5ロックルールでは、各エンドの最初の5投まではフリーガードゾーン内の相手ストーンを場外へ弾き出してはいけません。"
    },
    {
      id: "q-cur-5",
      sportId: "curling",
      difficulty: "advanced",
      question: "エンド終了時に両チームともハウス内にストーンがなく「0-0（ブランクエンド）」になった場合、次のエンドの後攻（ハンマー）は？",
      options: ["先攻と後攻が交代する", "前のエンドと同じチームが後攻を維持する", "じゃんけんで決める", "試合終了になる"],
      answer: 1,
      explanation: "ブランクエンドでは後攻権が移動しないため、後攻チームは1点だけ取るよりもあえて0-0にして次のエンドで複数得点を狙う高度な戦術を使います。"
    },

    /* ---------------- GOLF (5) ---------------- */
    {
      id: "q-gol-1",
      sportId: "golf",
      difficulty: "beginner",
      question: "ゴルフで、規定打数（パー）より「2打少なく」カップインしたときの名称は？",
      options: ["バーディ", "イーグル", "アルバトロス", "ボギー"],
      answer: 1,
      explanation: "パーより-1がバーディ、-2がイーグル、-3がアルバトロスです（+1はボギー）。"
    },
    {
      id: "q-gol-2",
      sportId: "golf",
      difficulty: "beginner",
      question: "ゴルフのラウンド中にキャディバッグへ入れて持ち運べるクラブの最大本数は？",
      options: ["10本", "12本", "14本", "18本"],
      answer: 2,
      explanation: "公式ルールで持ち運べるクラブの上限は14本と定められています。"
    },
    {
      id: "q-gol-3",
      sportId: "golf",
      difficulty: "intermediate",
      question: "ゴルフでボールが白い杭の「OB（アウトオブバウンズ）」に入ってしまったときの基本的な処置は？",
      options: ["無罰で打ち直し", "1罰打を加えて元の場所から打ち直し", "2罰打を加えて出た地点から打つ", "そのホールは棄権"],
      answer: 1,
      explanation: "OBは「ストロークと距離の罰」で、1罰打を加えて直前に打った場所から打ち直します（第1打OBなら次は3打目）。"
    },
    {
      id: "q-gol-4",
      sportId: "golf",
      difficulty: "intermediate",
      question: "現在のゴルフルールで、グリーン上からパットするとき「旗竿（ピン）を挿したまま打ってピンに当たった」場合は？",
      options: ["2罰打", "1罰打", "無罰（そのまま有効）", "やり直し"],
      answer: 2,
      explanation: "2019年のルール改定以降、グリーン上から旗竿を挿したままパットして当たっても無罰になりました！"
    },
    {
      id: "q-gol-5",
      sportId: "golf",
      difficulty: "advanced",
      question: "ゴルフで林などへ打ち込んだボールを探すことが許される制限時間（紛失球になるまで）は？",
      options: ["1分", "3分", "5分", "10分"],
      answer: 1,
      explanation: "以前は5分でしたが、現行ルールでは「3分以内」に見つからないと紛失球（ロストボール）となります。"
    }
  ];

  global.SportRules = global.SportRules || {};
  global.SportRules.QUIZZES = QUIZZES;
})(window);
