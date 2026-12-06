/* ==========================================================================
   Referee Judge Visual Scenarios (18 Playable Referee Calls across 12 Sports)
   Each scenario pairs with a custom SVG scene + post-answer visual proof overlay.
   ========================================================================== */
(function (global) {
  "use strict";

  const SCENARIOS = [
    {
      id: "sc-soccer-offside-1",
      sportId: "soccer",
      sceneType: "soccer-offside-out",
      title: "スルーパスの瞬間！オフサイドか？",
      situation: "白チーム#10が相手陣内でスルーパスを出した瞬間、味方FW#9は赤チーム最終DFよりゴール側（右）に抜けていた。主審の判定は？",
      choices: [
        "笛を吹く：オフサイド（相手の間接FK）",
        "プレー続行：オンサイド",
        "レッドカードで退場"
      ],
      correctIndex: 0,
      proofLabel: "VAR解析：パス瞬間にFW#9が最終DFラインを越えていたためオフサイド",
      explanation: "パスが出た瞬間、FW#9が「相手陣内」かつ「ボールより前」かつ「相手後ろから2人目（GKの次＝最終DF）よりゴール側」にいたため、オフサイドが成立する"
    },
    {
      id: "sc-soccer-throwin",
      sportId: "soccer",
      sceneType: "soccer-throwin-safe",
      title: "スローインから裏へ抜けたFW！判定は？",
      situation: "白チームのロングスローイン。味方FW#9は赤チームの最終DFよりゴール側で待っており、スローインを直接受けた",
      choices: [
        "笛を吹く：オフサイド",
        "プレー続行：オンサイド（有効！）",
        "やり直し（ファウルスロー）"
      ],
      correctIndex: 1,
      proofLabel: "ルール確認：スローインからの直接パスはオフサイド対象外",
      explanation: "サッカーには「オフサイドにならない3大リスタート」がある。スローイン・コーナーキック・ゴールキックから直接ボールを受けた場合は、どこにいてもオフサイドにならない"
    },
    {
      id: "sc-soccer-line-1mm",
      sportId: "soccer",
      sceneType: "soccer-line-in",
      title: "ゴールライン際！真上から見た「1ミリ」判定",
      situation: "ライン際の折り返し。真上から確認すると、ボールの約85%は白線の外へ出ているが、残り15%がまだ白線の上にかかっている",
      choices: [
        "アウト・オブ・プレー（ゴールキック）",
        "インプレー続行（まだ割っていない！）",
        "コーナーキック"
      ],
      correctIndex: 1,
      proofLabel: "真上投影チェック：ボールの一部が白線の上に残っている＝インプレー",
      explanation: "サッカーのライン判定は「ボール全体（100%）がラインを完全に越えた瞬間」にアウト。真上から見て1mmでも白線にかかっていればインプレー続行"
    },
    {
      id: "sc-baseball-infield-fly",
      sportId: "baseball",
      sceneType: "baseball-if-valid",
      title: "1アウト満塁、内野へ高いフライ！",
      situation: "1アウト満塁。打者がショートの頭上に平凡な高いフライを打ち上げた。守備側が故意に落球して併殺を狙えそうな状況。審判のコールは？",
      choices: [
        "インフィールドフライ宣告（即・打者アウト）",
        "そのまま見守る（落球したらインプレー）",
        "ファウルボール宣告"
      ],
      correctIndex: 0,
      proofLabel: "成立条件クリア：1アウト（2アウト未満）＋1・2塁埋まり＋平凡な内野フライ",
      explanation: "無死または1死で「1・2塁」か「満塁」のとき、内野手が普通に捕れるフライには「インフィールドフライ」が宣告される。捕球しても落球しても打者はアウトで、故意落球による併殺を防ぐ"
    },
    {
      id: "sc-baseball-if-2out",
      sportId: "baseball",
      sceneType: "baseball-if-2out",
      title: "2アウト満塁で内野フライ！これはどうなる？",
      situation: "今度は「2アウト満塁」。打者がセカンドの頭上に平凡な高いフライを打ち上げた。インフィールドフライは宣告する？",
      choices: [
        "インフィールドフライを宣告する",
        "宣告しない（2アウトのため適用外！）",
        "ボークで押し出し"
      ],
      correctIndex: 1,
      proofLabel: "条件外：2アウトでは併殺が起きないため、インフィールドフライ適用なし",
      explanation: "インフィールドフライは「無死または1死」のときだけ適用される。2アウトでは故意落球で2つアウトを取る必要がないため宣告されず、捕球すれば3アウト、落球すればプレー続行"
    },
    {
      id: "sc-baseball-tagup",
      sportId: "baseball",
      sceneType: "baseball-tagup-early",
      title: "外野フライのタッチアップ！離塁の瞬間をチェック",
      situation: "1アウト3塁。レフトへの深いフライで、3塁走者はレフトのグラブにボールが「触れる前」に3塁ベースを離れて本塁へ走り出した",
      choices: [
        "得点認定（セーフ）",
        "離塁が早い：アピールがあればアウト！",
        "打撃妨害でやり直し"
      ],
      correctIndex: 1,
      proofLabel: "タイミング解析：ボール接触より前に離塁 → リタッチ違反でアウト対象",
      explanation: "タッチアップ（リタッチ）は、野手のグラブにボールが「最初に触れた瞬間」から離塁できる（完全捕球前でも可）。触れる前に離塁すると、守備側が元の塁へ送球してアピールすればアウトになる"
    },
    {
      id: "sc-basketball-3pt",
      sportId: "basketball",
      sceneType: "basketball-3pt-toe",
      title: "ブザービーター！3点か、2点か？",
      situation: "終了間際のロングシュートが決まった。スロー映像では、踏み切った瞬間にシューターの爪先が3ポイントラインの白線をわずかに踏んでいた",
      choices: [
        "3ポイントシュート（3点）",
        "2ポイントシュート（2点）",
        "バイオレーションでノーカウント"
      ],
      correctIndex: 1,
      proofLabel: "足元ズーム：3Pラインを踏んでいる＝2ポイントエリア扱い",
      explanation: "3ポイントライン自体は「2ポイントエリア」に含まれる。踏み切り時に少しでもラインに触れていたら2点、完全にラインの外から跳んで打てば3点"
    },
    {
      id: "sc-basketball-backcourt",
      sportId: "basketball",
      sceneType: "basketball-backcourt",
      title: "ハーフラインを越えた後のバックパス！",
      situation: "攻撃側がフロントコート（相手陣）へボールを運んだ後、厳しいマークを受けてハーフラインの後ろ（自陣）にいる味方へパスを戻し、味方がキャッチした",
      choices: [
        "プレー続行（問題なし）",
        "バックコートバイオレーション（相手ボール）",
        "テクニカルファウル（フリースロー）"
      ],
      correctIndex: 1,
      proofLabel: "ハーフライン逆戻り確認：フロントコート→バックコートへ戻したため反則",
      explanation: "フロントコートへ運んだボールを自チームのコントロール下でバックコートへ戻して触れると「バックコートバイオレーション」で、相手チームのスローインになる"
    },
    {
      id: "sc-volleyball-backattack",
      sportId: "volleyball",
      sceneType: "volleyball-backattack-ok",
      title: "後衛の豪快バックアタック！着地位置に注意",
      situation: "後衛の選手がアタックライン（3m線）の後ろから、踏まずにジャンプしてネットより高い打点でスパイクした。着地はアタックラインより前",
      choices: [
        "有効なプレー（セーフ！）",
        "反則：バックローアタックフォルト",
        "オーバーネット反則"
      ],
      correctIndex: 0,
      proofLabel: "踏み切り地点チェック：3m線の後ろから踏み切っていれば、着地が前でも合法",
      explanation: "バックアタックの判定基準は「踏み切り位置」。アタックラインを踏まずに後ろから跳んでいれば、空中で前に飛んで前衛エリアに着地しても有効"
    },
    {
      id: "sc-volleyball-4touches",
      sportId: "volleyball",
      sceneType: "volleyball-block-ok",
      title: "ブロック→レシーブ→トス→スパイク！何打目？",
      situation: "相手スパイクを前衛がブロックでワンタッチ。その後、自チームが①レシーブ→②トス→③スパイクと3回つないで相手コートへ返した",
      choices: [
        "4ヒット（オーバータイムス）で反則",
        "有効なプレー（ブロックは1打に数えない！）",
        "タッチネット反則"
      ],
      correctIndex: 1,
      proofLabel: "カウント確認：ブロック(0) → レシーブ(1) → トス(2) → スパイク(3)＝セーフ",
      explanation: "ブロックでの接触はチームの3打制限にカウントしない。ブロックした選手自身が続けて1打目をレシーブしてもドリブル反則にならない"
    },
    {
      id: "sc-tennis-hawkeye",
      sportId: "tennis",
      sceneType: "tennis-line-in",
      title: "ホークアイ判定！白線に2mm触れたショット",
      situation: "強烈なクロスショット。ボールの着地痕は95%が外に出ているが、端のわずか2mmがサイドラインの白線にかかっていた",
      choices: [
        "イン！（有効・プレー続行または得点）",
        "アウト！（失点）",
        "レット（ポイントやり直し）"
      ],
      correctIndex: 0,
      proofLabel: "ホークアイ拡大：ボール痕が白線に接触＝イン！",
      explanation: "テニスではラインもコート内（イン）。着地痕の大部分が外に出ていても、1ミリでもラインに触れていれば「イン」"
    },
    {
      id: "sc-tennis-netcord",
      sportId: "tennis",
      sceneType: "tennis-rally-net",
      title: "ラリー中にネット上端へ当たって相手コートへ！",
      situation: "激しいラリーの最中、打ったボールがネットの白帯に当たって軌道が変わり、相手コートのサービスエリアに落ちた",
      choices: [
        "レットでポイントやり直し",
        "そのままインプレー続行（有効！）",
        "打った側の失点"
      ],
      correctIndex: 1,
      proofLabel: "ネットコード判定：ラリー中のネット接触は有効（レットはサーブ時のみ）",
      explanation: "「レット（やり直し）」になるのは、サーブがネットに触れて正しいサービスボックスに入ったときだけ。ラリー中のネットインは有効なショット"
    },
    {
      id: "sc-rugby-forward-pass",
      sportId: "rugby",
      sceneType: "rugby-forward-pass",
      title: "ゴール前のラストパス！手の向きに注目",
      situation: "トライ目前、ボールキャリアが横の味方へパスしたが、手から離れた時点で相手インゴール方向（前方）へ投げていた",
      choices: [
        "反則：スローフォワード（相手ボールのスクラム）",
        "そのままトライ認定",
        "シンビン（10分間退場）"
      ],
      correctIndex: 0,
      proofLabel: "軌道チェック：ボールを手から前方へ投げた＝スローフォワード",
      explanation: "ラグビーでは手でボールを前に投げることが禁止（スローフォワード）。前に進めるには走って運ぶか、足でキックする"
    },
    {
      id: "sc-badminton-serve-odd",
      sportId: "badminton",
      sceneType: "badminton-serve-pos",
      title: "サーバーの得点は「15点」！どちらから打つ？",
      situation: "シングルスの試合中、サーバーのスコアは「15 - 12」。サーバーは左右どちらのサービスコートに立って対角線上に打つのが正しい？",
      choices: [
        "右のサービスコートから打つ",
        "左のサービスコートから打つ",
        "左右どちらから打っても自由"
      ],
      correctIndex: 1,
      proofLabel: "偶奇ルール：15は奇数 → 左サービスコートから対角（相手の左）へ",
      explanation: "バドミントンはサーバーの得点が「偶数（0,2,4...）なら右」「奇数（1,3,5...）なら左」のサービスコートから対角に打つ"
    },
    {
      id: "sc-tabletennis-edge",
      sportId: "tabletennis",
      sceneType: "tabletennis-edge-top",
      title: "卓球のきわどい一球！台の「上面の角」にヒット",
      situation: "スマッシュが相手コート奥の上面角（エッジ）に当たって大きく方向が変わり、相手は触れなかった",
      choices: [
        "エッジボールで有効（得点！）",
        "アウトで相手の得点",
        "レットでやり直し"
      ],
      correctIndex: 0,
      proofLabel: "接触面チェック：上面エッジ＝イン。垂直の側面（サイド）のみアウト",
      explanation: "卓球台の上面の角（エッジ）に当たったボールは「エッジボール」で有効（イン）。台の垂直な側面（サイド）に当たった場合のみアウト"
    },
    {
      id: "sc-amfootball-td-plane",
      sportId: "amfootball",
      sceneType: "amfootball-td-air",
      title: "エンドゾーン際へダイブ！空中でラインを横切った",
      situation: "ランニングバックがボールを持って飛び込み、ボールの先端が空中でゴールライン面を10cm通過した直後に押し戻され、エンドゾーン外の地面に着地した",
      choices: [
        "タッチダウン成立（6点！）",
        "地面に押さえていないのでノーTD",
        "フォルススタートで5ヤード罰退"
      ],
      correctIndex: 0,
      proofLabel: "ゴールラインプレーン判定：ボール先端が空中で通過した瞬間にTD確定",
      explanation: "アメフトはラグビーと違い、ボールを地面に押さえる必要がない。ボールの先端が「空中で」ゴールラインの垂直面（プレーン）をわずかでも横切った瞬間にタッチダウン（6点）成立"
    },
    {
      id: "sc-judo-osaekomi",
      sportId: "judo",
      sceneType: "judo-clock-16s",
      title: "抑え込み16秒で逃げられた！ポイントはどうなる？",
      situation: "白選手が相手を抑え込み「抑え込み！」を宣告。タイマーが16秒になったところで相手が足を絡めて解けた。それまで両者ポイント0",
      choices: [
        "一本で試合終了",
        "白選手に「技あり」が加算されて続行",
        "ポイントなし（20秒未満のため）"
      ],
      correctIndex: 1,
      proofLabel: "計測結果：16秒（10秒以上20秒未満）＝「技あり」獲得",
      explanation: "柔道の抑え込みは「10秒以上20秒未満で技あり」「20秒到達で一本」。すでに白選手が技ありを1つ持っていた場合は、10秒の時点で合わせ技一本"
    },
    {
      id: "sc-curling-score",
      sportId: "curling",
      sceneType: "curling-house-2pts",
      title: "カーリング最終投終了！何対何になる？",
      situation: "全16投が終了。ボタン（中心）からの距離は近い順に「①赤 → ②赤 → ③黄 → ④赤」。このエンドの得点は？",
      choices: [
        "赤に3点・黄に1点",
        "赤に2点・黄に0点",
        "赤に3点・黄に0点"
      ],
      correctIndex: 1,
      proofLabel: "距離リング解析：黄の1番近いストーン(③)より内側にある赤は①と②の2個 → 赤に2点",
      explanation: "カーリングは1エンドに片方のチームしか得点できない。「相手の最も中心に近いストーン（③黄）」より内側にある自チームストーン（①赤・②赤）の個数＝2点が赤に入る"
    },
    {
      id: "sc-golf-pin-putt",
      sportId: "golf",
      sceneType: "golf-pin-hit",
      title: "グリーン上で旗竿を挿したままパット！当たったら？",
      situation: "グリーン上からパットを打ったところ、カップに挿したままの旗竿（ピン）にボールが当たってそのままカップインした。現行ルールでの判定は？",
      choices: [
        "無罰でカップイン有効！",
        "2罰打が加算される",
        "1罰打を加えて打ち直し"
      ],
      correctIndex: 0,
      proofLabel: "現行ゴルフルール：グリーン上から旗竿に当てても無罰で有効",
      explanation: "2019年のルール改定により、グリーン上から旗竿（ピン）を挿したままパットしてボールが当たっても無罰"
    },
    {
      id: "sc-golf-ob-white",
      sportId: "golf",
      sceneType: "golf-ob-white",
      title: "ティーショットが白い杭の外（OB）へ。次は何打目？",
      situation: "第1打（ティーショット）が大きく曲がり、白い杭を越えてOB区域に入った。通常の救済処置でティーイングエリアから打ち直すとき、次は何打目？",
      choices: [
        "2打目（罰打なし）",
        "3打目（1罰打を加えて打ち直し）",
        "4打目（2罰打を加えて打ち直し）"
      ],
      correctIndex: 1,
      proofLabel: "OB処置：第1打(1) ＋ OB罰打(1) ＋ 打ち直し ＝ 第3打",
      explanation: "白い杭のOBは「ストロークと距離の罰」で、1罰打を加えて元の場所から打ち直す。第1打がOBになった次のショットは「3打目」"
    }
  ];

  global.SportRules = global.SportRules || {};
  global.SportRules.SCENARIOS = SCENARIOS;
})(window);
