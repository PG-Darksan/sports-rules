/* ==========================================================================
   4 Interactive Rule Play Labs (Hands-On Sports Rule Sandboxes)
   1. Soccer Offside Line Drag Lab
   2. Curling House Scoring Drag Lab
   3. Tennis Score, Deuce & Tie-Break Simulator
   4. Baseball Infield-Fly & Force-Out Interactive Diamond
   ========================================================================== */
(function (global) {
  "use strict";

  const Labs = {};

  function getSvgPoint(svgEl, clientX, clientY) {
    const rect = svgEl.getBoundingClientRect();
    const vb = svgEl.viewBox.baseVal;
    const x = ((clientX - rect.left) / rect.width) * vb.width;
    const y = ((clientY - rect.top) / rect.height) * vb.height;
    return { x: x, y: y };
  }

  /* ==========================================================================
     LAB 1: ⚽ サッカー・オフサイド実験室 (Draggable Players)
     ========================================================================== */
  Labs.mountSoccerOffsideLab = function (container) {
    const state = {
      passer: { x: 255, y: 192 },
      fw: { x: 392, y: 112 },
      df: { x: 356, y: 158 },
      gk: { x: 468, y: 150 },
      dragging: null
    };

    function evaluate() {
      // Attacking direction: left -> right. Halfway line is x = 260.
      // Second-last opponent is min(df.x, gk.x) when both are defenders (smaller x = further from right goal, larger x = closer to right goal).
      // Wait: closest to right goal (x=490) has largest x!
      // So the 2nd-last opponent (second closest to right goal) is Math.min(df.x, gk.x).
      const secondLastX = Math.min(state.df.x, state.gk.x);
      const offsideLineX = Math.max(260, state.passer.x, secondLastX);

      const inOwnHalf = state.fw.x <= 260;
      const behindBall = state.fw.x <= state.passer.x;
      const behindSecondLast = state.fw.x <= secondLastX;
      const isOffside = !inOwnHalf && !behindBall && !behindSecondLast;

      let reason = "";
      if (inOwnHalf) {
        reason = "FW#9 が自陣（ハーフウェイラインより左）にいるため、相手DFの位置に関係なくオンサイドです！";
      } else if (behindBall) {
        reason = "FW#9 がパスを出すボール（#10）より後ろにいるため、DFより前に出ていてもオンサイドです！";
      } else if (behindSecondLast) {
        reason = "FW#9 が「相手の後ろから2人目（GKとDFのうち後ろから2人目）」より手前にいるためオンサイドです！";
      } else {
        reason = "パス瞬間にFW#9が「相手陣内」「ボールより前」「相手後ろから2人目よりゴール側」の3条件すべてに該当 → オフサイド！";
      }

      return {
        isOffside: isOffside,
        offsideLineX: offsideLineX,
        secondLastX: secondLastX,
        reason: reason
      };
    }

    function render() {
      const res = evaluate();
      const baseSvg = global.SportRules.svg.getCourtBaseSvg("soccer");
      const badgeClass = res.isOffside ? "foul" : "safe";
      const badgeText = res.isOffside ? "🚩 オフサイド！（反則）" : "✅ オンサイド！（プレー続行）";

      container.innerHTML =
        '<div class="lab-layout">' +
          '<div>' +
            '<div class="lab-interactive-svg" id="soccer-lab-svg-wrap">' +
              '<svg id="soccer-lab-svg" viewBox="0 0 520 300" aria-label="ドラッグ可能なサッカーオフサイド実験フィールド">' +
                baseSvg +
                '<rect x="' + res.offsideLineX + '" y="20" width="' + Math.max(0, 490 - res.offsideLineX) + '" height="260" fill="#E45225" fill-opacity="0.22"/>' +
                '<line x1="' + res.offsideLineX + '" y1="20" x2="' + res.offsideLineX + '" y2="280" stroke="#F4C14F" stroke-width="3" stroke-dasharray="6 4"/>' +
                '<text x="' + Math.min(478, res.offsideLineX + 6) + '" y="36" fill="#F4C14F" font-size="10.5" font-weight="800">オフサイドライン</text>' +
                '<line x1="' + state.passer.x + '" y1="' + state.passer.y + '" x2="' + state.fw.x + '" y2="' + state.fw.y + '" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 4" stroke-opacity="0.85"/>' +
                '<text x="140" y="38" text-anchor="middle" fill="#D4F2DF" font-size="11" font-weight="700">自陣（オフサイドなし）</text>' +
                '<text x="380" y="272" text-anchor="middle" fill="#D4F2DF" font-size="11" font-weight="700">攻め方向 →</text>' +
                renderDragToken("gk", state.gk, "GK", "#2B7BB9", "#FFFFFF") +
                renderDragToken("df", state.df, "DF", "#D9453A", "#FFFFFF") +
                renderDragToken("passer", state.passer, "10", "#FAF8F4", "#182420") +
                renderDragToken("fw", state.fw, "9", res.isOffside ? "#E45225" : "#1D7C4D", "#FFFFFF") +
              '</svg>' +
            '</div>' +
            '<p class="section-sub" style="margin-top:10px;">選手アイコン（白#10・緑/赤#9・赤DF・青GK）をドラッグして自由に動かしてみよう！</p>' +
          '</div>' +
          '<div class="lab-status-box">' +
            '<div class="verdict-pill ' + badgeClass + '">' + badgeText + '</div>' +
            '<p style="margin:0 0 14px; font-size:0.92rem; color:var(--ink-primary);">' + res.reason + '</p>' +
            '<p style="margin:0 0 8px; font-size:0.8rem; font-weight:800; color:var(--ink-muted);">よくあるケースをワンクリック再現：</p>' +
            '<div style="display:flex; flex-direction:column; gap:7px;">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-preset="classic">典型的なオフサイド</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-preset="ownhalf">自陣からスタート（セーフ！）</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-preset="behindball">ボールより後ろの横パス（セーフ！）</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-preset="gkout">GKが飛び出したレアケース</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      bindDrag();
    }

    function renderDragToken(key, pos, label, fill, textFill) {
      return (
        '<g class="draggable-token" data-token="' + key + '" transform="translate(' + pos.x + ',' + pos.y + ')">' +
          '<circle r="17" fill="' + fill + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<text y="4.5" text-anchor="middle" fill="' + textFill + '" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800">' + label + '</text>' +
        '</g>'
      );
    }

    function bindDrag() {
      const svg = container.querySelector("#soccer-lab-svg");
      if (!svg) return;

      svg.querySelectorAll(".draggable-token").forEach(function (el) {
        el.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          state.dragging = el.getAttribute("data-token");
          svg.setPointerCapture(e.pointerId);
        });
      });

      svg.addEventListener("pointermove", function (e) {
        if (!state.dragging) return;
        const pt = getSvgPoint(svg, e.clientX, e.clientY);
        state[state.dragging].x = Math.max(44, Math.min(478, pt.x));
        state[state.dragging].y = Math.max(36, Math.min(264, pt.y));
        render();
      });

      svg.addEventListener("pointerup", function () {
        state.dragging = null;
      });

      container.querySelectorAll("[data-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const p = btn.getAttribute("data-preset");
          if (p === "classic") {
            state.passer = { x: 255, y: 192 };
            state.fw = { x: 404, y: 110 };
            state.df = { x: 356, y: 158 };
            state.gk = { x: 468, y: 150 };
          } else if (p === "ownhalf") {
            state.passer = { x: 182, y: 185 };
            state.fw = { x: 238, y: 108 };
            state.df = { x: 224, y: 155 };
            state.gk = { x: 468, y: 150 };
          } else if (p === "behindball") {
            state.passer = { x: 424, y: 200 };
            state.fw = { x: 404, y: 108 };
            state.df = { x: 365, y: 162 };
            state.gk = { x: 468, y: 150 };
          } else if (p === "gkout") {
            state.passer = { x: 325, y: 204 };
            state.fw = { x: 432, y: 112 };
            state.df = { x: 462, y: 162 };
            state.gk = { x: 382, y: 155 };
          }
          if (global.SportRules.sound) global.SportRules.sound.playClick();
          render();
        });
      });
    }

    render();
  };

  /* ==========================================================================
     LAB 2: 🥌 カーリング得点計算ラボ (Draggable Stones on House)
     ========================================================================== */
  Labs.mountCurlingLab = function (container) {
    const CX = 356;
    const CY = 150;
    const HOUSE_R = 88;
    const STONE_R = 11;

    const state = {
      stones: [
        { id: "r1", team: "red", x: 368, y: 138 },
        { id: "r2", team: "red", x: 328, y: 168 },
        { id: "r3", team: "red", x: 300, y: 112 },
        { id: "y1", team: "yellow", x: 398, y: 174 },
        { id: "y2", team: "yellow", x: 358, y: 214 },
        { id: "y3", team: "yellow", x: 220, y: 146 }
      ],
      draggingId: null
    };

    function evaluate() {
      const inHouse = state.stones
        .map(function (s) {
          const dist = Math.hypot(s.x - CX, s.y - CY);
          return {
            stone: s,
            dist: dist,
            touchingHouse: dist <= HOUSE_R + STONE_R
          };
        })
        .filter(function (item) {
          return item.touchingHouse;
        })
        .sort(function (a, b) {
          return a.dist - b.dist;
        });

      if (inHouse.length === 0) {
        return {
          winner: null,
          points: 0,
          opponentCutoff: null,
          scoringIds: new Set(),
          summary: "ハウス内に掛かっているストーンがないため「0-0（ブランクエンド）」です。後攻チームが次のエンドもハンマーを維持します。"
        };
      }

      const winner = inHouse[0].stone.team;
      let points = 0;
      let opponentCutoff = null;
      const scoringIds = new Set();

      for (let i = 0; i < inHouse.length; i++) {
        if (inHouse[i].stone.team === winner) {
          points += 1;
          scoringIds.add(inHouse[i].stone.id);
        } else {
          opponentCutoff = inHouse[i].dist;
          break;
        }
      }

      const teamJa = winner === "red" ? "赤チーム" : "黄チーム";
      const oppJa = winner === "red" ? "黄" : "赤";
      const summary =
        opponentCutoff !== null
          ? "ボタンに最も近いのは" + teamJa + "！" + oppJa + "の最接近ストーン（破線リング）より内側に" + teamJa + "のストーンが" + points + "個あるため、" + teamJa + "に " + points + "点が入ります。"
          : "ハウス内にあるのは" + teamJa + "のストーンのみ！合計 " + points + "点が入ります。";

      return {
        winner: winner,
        points: points,
        opponentCutoff: opponentCutoff,
        scoringIds: scoringIds,
        summary: summary
      };
    }

    function render() {
      const res = evaluate();
      const baseSvg = global.SportRules.svg.getCourtBaseSvg("curling");
      const pillClass = res.winner === "red" ? "foul" : res.winner === "yellow" ? "info" : "safe";
      const pillText =
        res.winner === "red"
          ? "🔴 赤チーム +" + res.points + "点（黄 0点）"
          : res.winner === "yellow"
            ? "🟡 黄チーム +" + res.points + "点（赤 0点）"
            : "⚪ ブランクエンド（0 - 0）";

      const stonesSvg = state.stones
        .map(function (s) {
          const isScoring = res.scoringIds.has(s.id);
          const fill = s.team === "red" ? "#D9382E" : "#F4C14F";
          const stroke = isScoring ? "#182420" : "#FFFFFF";
          return (
            '<g class="draggable-token" data-stone="' + s.id + '" transform="translate(' + s.x + ',' + s.y + ')">' +
              (isScoring ? '<circle r="15.5" fill="none" stroke="#182420" stroke-width="2.5" stroke-dasharray="3 2"/>' : "") +
              '<circle r="' + STONE_R + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.4"/>' +
              '<circle r="4.5" fill="#FFFFFF" fill-opacity="0.7"/>' +
            '</g>'
          );
        })
        .join("");

      container.innerHTML =
        '<div class="lab-layout">' +
          '<div>' +
            '<div class="lab-interactive-svg">' +
              '<svg id="curling-lab-svg" viewBox="0 0 520 300" aria-label="ドラッグ可能なカーリング得点計算シミュレーター">' +
                baseSvg +
                (res.opponentCutoff
                  ? '<circle cx="' + CX + '" cy="' + CY + '" r="' + res.opponentCutoff.toFixed(1) + '" fill="none" stroke="#182420" stroke-width="2.2" stroke-dasharray="6 4"/>'
                  : "") +
                stonesSvg +
              '</svg>' +
            '</div>' +
            '<p class="section-sub" style="margin-top:10px;">赤・黄ストーンを自由にドラッグして、ボタンからの距離と得点の変化を確かめよう！（外の青い縁に1mmでも触れればハウス内判定）</p>' +
          '</div>' +
          '<div class="lab-status-box">' +
            '<div class="verdict-pill ' + pillClass + '">' + pillText + '</div>' +
            '<p style="margin:0 0 14px; font-size:0.92rem;">' + res.summary + '</p>' +
            '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
              '<button type="button" class="btn btn-primary btn-sm" id="curling-random-btn">🎲 ランダム配置</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="curling-blank-btn">0-0 ブランクを見る</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      const svg = container.querySelector("#curling-lab-svg");
      svg.querySelectorAll(".draggable-token").forEach(function (el) {
        el.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          state.draggingId = el.getAttribute("data-stone");
          svg.setPointerCapture(e.pointerId);
        });
      });

      svg.addEventListener("pointermove", function (e) {
        if (!state.draggingId) return;
        const pt = getSvgPoint(svg, e.clientX, e.clientY);
        const target = state.stones.find(function (s) { return s.id === state.draggingId; });
        if (target) {
          target.x = Math.max(40, Math.min(480, pt.x));
          target.y = Math.max(46, Math.min(254, pt.y));
          render();
        }
      });

      svg.addEventListener("pointerup", function () {
        state.draggingId = null;
      });

      container.querySelector("#curling-random-btn").addEventListener("click", function () {
        state.stones.forEach(function (s) {
          const angle = Math.random() * Math.PI * 2;
          const rad = 10 + Math.random() * 105;
          s.x = Math.max(145, Math.min(460, CX + Math.cos(angle) * rad));
          s.y = Math.max(52, Math.min(248, CY + Math.sin(angle) * rad));
        });
        if (global.SportRules.sound) global.SportRules.sound.playClick();
        render();
      });

      container.querySelector("#curling-blank-btn").addEventListener("click", function () {
        state.stones.forEach(function (s, idx) {
          s.x = 175 + (idx % 2) * 36;
          s.y = 74 + Math.floor(idx / 2) * 68;
        });
        if (global.SportRules.sound) global.SportRules.sound.playClick();
        render();
      });
    }

    render();
  };

  /* ==========================================================================
     LAB 3: 🎾 テニス得点・デュース・タイブレーク体験マシン
     ========================================================================== */
  Labs.mountTennisLab = function (container) {
    const POINT_LABELS = ["0", "15", "30", "40"];
    const state = {
      gamesA: 5,
      gamesB: 5,
      ptsA: 0,
      ptsB: 0,
      setsA: 0,
      setsB: 0,
      isTieBreak: false,
      log: "「選手Aがポイント」または「選手Bがポイント」を押して、独特のカウント変化を体験しよう！"
    };

    function formatPoint(a, b, isA) {
      if (state.isTieBreak) return String(isA ? a : b);
      if (a >= 3 && b >= 3) {
        if (a === b) return "40";
        if (isA) return a > b ? "AD" : "40";
        return b > a ? "AD" : "40";
      }
      return POINT_LABELS[isA ? a : b] || "40";
    }

    function addPoint(who) {
      if (global.SportRules.sound) global.SportRules.sound.playClick();
      if (who === "A") state.ptsA += 1;
      else state.ptsB += 1;

      const name = who === "A" ? "選手A" : "選手B";

      if (state.isTieBreak) {
        const diff = Math.abs(state.ptsA - state.ptsB);
        if ((state.ptsA >= 7 || state.ptsB >= 7) && diff >= 2) {
          if (state.ptsA > state.ptsB) state.setsA += 1;
          else state.setsB += 1;
          state.log = "🏆 タイブレーク決着！" + name + "が2点差をつけて7ポイント先取し、このセットを獲得しました！";
          state.gamesA = 0;
          state.gamesB = 0;
          state.ptsA = 0;
          state.ptsB = 0;
          state.isTieBreak = false;
          if (global.SportRules.sound) global.SportRules.sound.playFanfare();
        } else {
          state.log = "タイブレーク進行中（" + state.ptsA + " - " + state.ptsB + "）：2点差をつけて7ポイント先取でセット獲得です！";
        }
        render();
        return;
      }

      // Regular game
      const diff = Math.abs(state.ptsA - state.ptsB);
      if ((state.ptsA >= 4 || state.ptsB >= 4) && diff >= 2) {
        if (state.ptsA > state.ptsB) state.gamesA += 1;
        else state.gamesB += 1;
        state.ptsA = 0;
        state.ptsB = 0;

        // Check set win or tiebreak
        const gDiff = Math.abs(state.gamesA - state.gamesB);
        if ((state.gamesA >= 6 || state.gamesB >= 6) && gDiff >= 2) {
          if (state.gamesA > state.gamesB) state.setsA += 1;
          else state.setsB += 1;
          state.log = "🏆 ゲーム＆セット！" + name + "が2ゲーム差をつけてセットを獲得しました！";
          state.gamesA = 0;
          state.gamesB = 0;
          if (global.SportRules.sound) global.SportRules.sound.playFanfare();
        } else if (state.gamesA === 6 && state.gamesB === 6) {
          state.isTieBreak = true;
          state.log = "🔥 ゲームカウント 6-6！ここから「7ポイント先取のタイブレーク」に突入します！";
          if (global.SportRules.sound) global.SportRules.sound.playWhistle();
        } else {
          state.log = "✅ ゲーム " + name + "！現在のゲームカウントは " + state.gamesA + " - " + state.gamesB + " です。";
        }
      } else if (state.ptsA >= 3 && state.ptsB >= 3) {
        if (state.ptsA === state.ptsB) {
          state.log = "⚡ デュース（Deuce）！ここから2ポイント連続で取った方がゲームを獲得します。";
        } else {
          const leader = state.ptsA > state.ptsB ? "選手A" : "選手B";
          state.log = "🎯 アドバンテージ " + leader + "（AD）！次の1ポイントを取ればゲーム獲得、落とせば再びデュース！";
        }
      } else {
        const callA = state.ptsA === 0 ? "ラブ(0)" : POINT_LABELS[state.ptsA];
        const callB = state.ptsB === 0 ? "ラブ(0)" : POINT_LABELS[state.ptsB];
        state.log = name + "がポイント！コールは「" + callA + " - " + callB + "」（0→15→30→40の順で増えます）。";
      }
      render();
    }

    function render() {
      const modeBadge = state.isTieBreak
        ? "🔥 タイブレーク中（7点先取・2点差）"
        : state.ptsA >= 3 && state.ptsB >= 3
          ? state.ptsA === state.ptsB
            ? "⚡ DEUCE（デュース）"
            : "🎯 ADVANTAGE"
          : "🎾 通常ゲーム進行中";

      container.innerHTML =
        '<div class="lab-layout">' +
          '<div>' +
            '<div class="tennis-board">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">' +
                '<span class="board-title">TENNIS SCOREBOARD LAB</span>' +
                '<span style="font-size:0.78rem; font-weight:800; color:var(--scoreboard-green);">' + modeBadge + '</span>' +
              '</div>' +
              '<table class="tennis-table">' +
                '<thead><tr><th>PLAYER</th><th>SETS</th><th>GAMES</th><th>POINTS</th></tr></thead>' +
                '<tbody>' +
                  '<tr>' +
                    '<td>🎾 選手 A</td>' +
                    '<td>' + state.setsA + '</td>' +
                    '<td>' + state.gamesA + '</td>' +
                    '<td class="tennis-point-cell">' + formatPoint(state.ptsA, state.ptsB, true) + '</td>' +
                  '</tr>' +
                  '<tr>' +
                    '<td>🎾 選手 B</td>' +
                    '<td>' + state.setsB + '</td>' +
                    '<td>' + state.gamesB + '</td>' +
                    '<td class="tennis-point-cell">' + formatPoint(state.ptsA, state.ptsB, false) + '</td>' +
                  '</tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="tennis-controls">' +
              '<button type="button" class="btn btn-primary" id="ten-pt-a">＋ 選手Aがポイント</button>' +
              '<button type="button" class="btn btn-coral" id="ten-pt-b">＋ 選手Bがポイント</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="ten-preset-deuce">40-40 デュースから試す</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="ten-preset-tb">6-6 タイブレークから試す</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" id="ten-reset">リセット</button>' +
            '</div>' +
          '</div>' +
          '<div class="lab-status-box">' +
            '<div class="verdict-pill info">実況＆ルール解説</div>' +
            '<p style="margin:0 0 12px; font-size:0.94rem; font-weight:700;">' + state.log + '</p>' +
            '<p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">豆知識：時計の文字盤（15分・30分・45分・60分）が由来という説があり、45だけ発音が長いので「40」に略されたと言われています。</p>' +
          '</div>' +
        '</div>';

      container.querySelector("#ten-pt-a").addEventListener("click", function () { addPoint("A"); });
      container.querySelector("#ten-pt-b").addEventListener("click", function () { addPoint("B"); });
      container.querySelector("#ten-preset-deuce").addEventListener("click", function () {
        state.isTieBreak = false;
        state.ptsA = 3;
        state.ptsB = 3;
        state.log = "⚡ 40-40 デュースにセット！どちらかが2ポイント連続で取るまで終わりません。";
        render();
      });
      container.querySelector("#ten-preset-tb").addEventListener("click", function () {
        state.isTieBreak = true;
        state.gamesA = 6;
        state.gamesB = 6;
        state.ptsA = 5;
        state.ptsB = 5;
        state.log = "🔥 6-6 タイブレーク（5-5）にセット！2点差をつけて7ポイント先取した側がセット獲得です。";
        render();
      });
      container.querySelector("#ten-reset").addEventListener("click", function () {
        state.setsA = 0; state.setsB = 0;
        state.gamesA = 0; state.gamesB = 0;
        state.ptsA = 0; state.ptsB = 0;
        state.isTieBreak = false;
        state.log = "0-0（ラブオール）からリセットしました！";
        render();
      });
    }

    render();
  };

  /* ==========================================================================
     LAB 4: ⚾ 野球インフィールドフライ・フォースアウト・振り逃げ判定機
     ========================================================================== */
  Labs.mountBaseballLab = function (container) {
    const state = {
      outs: 1,
      b1: true,
      b2: true,
      b3: false
    };

    function evaluate() {
      const infieldFly = state.outs < 2 && state.b1 && state.b2;
      const droppedThirdStrike = state.outs === 2 || !state.b1;

      const forceBases = ["1塁（打者走者）"];
      if (state.b1) forceBases.push("2塁");
      if (state.b1 && state.b2) forceBases.push("3塁");
      if (state.b1 && state.b2 && state.b3) forceBases.push("本塁");

      return {
        infieldFly: infieldFly,
        droppedThirdStrike: droppedThirdStrike,
        forceBases: forceBases
      };
    }

    function render() {
      const res = evaluate();
      const baseSvg = global.SportRules.svg.getCourtBaseSvg("baseball");

      const runnerSvg =
        (state.b1 ? '<circle cx="344" cy="184" r="15" fill="#E45225" stroke="#FFFFFF" stroke-width="2.5"/><text x="344" y="188" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">R1</text>' : "") +
        (state.b2 ? '<circle cx="260" cy="112" r="15" fill="#E45225" stroke="#FFFFFF" stroke-width="2.5"/><text x="260" y="116" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">R2</text>' : "") +
        (state.b3 ? '<circle cx="176" cy="184" r="15" fill="#E45225" stroke="#FFFFFF" stroke-width="2.5"/><text x="176" y="188" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">R3</text>' : "");

      container.innerHTML =
        '<div class="lab-layout">' +
          '<div>' +
            '<div class="lab-interactive-svg">' +
              '<svg viewBox="0 0 520 300" aria-label="野球の走者とアウトカウント状況図">' +
                baseSvg +
                runnerSvg +
                '<rect x="16" y="16" width="120" height="36" rx="8" fill="#182420" fill-opacity="0.9"/>' +
                '<text x="76" y="39" text-anchor="middle" fill="#F4C14F" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">' + state.outs + ' OUT</text>' +
              '</svg>' +
            '</div>' +
            '<div class="base-toggle-row">' +
              '<button type="button" class="base-toggle-btn" data-base="b1" aria-pressed="' + state.b1 + '">1塁走者：' + (state.b1 ? "あり" : "なし") + '</button>' +
              '<button type="button" class="base-toggle-btn" data-base="b2" aria-pressed="' + state.b2 + '">2塁走者：' + (state.b2 ? "あり" : "なし") + '</button>' +
              '<button type="button" class="base-toggle-btn" data-base="b3" aria-pressed="' + state.b3 + '">3塁走者：' + (state.b3 ? "あり" : "なし") + '</button>' +
            '</div>' +
            '<div class="base-toggle-row">' +
              '<button type="button" class="base-toggle-btn" data-outs="0" aria-pressed="' + (state.outs === 0) + '">0アウト</button>' +
              '<button type="button" class="base-toggle-btn" data-outs="1" aria-pressed="' + (state.outs === 1) + '">1アウト</button>' +
              '<button type="button" class="base-toggle-btn" data-outs="2" aria-pressed="' + (state.outs === 2) + '">2アウト</button>' +
            '</div>' +
          '</div>' +
          '<div class="lab-status-box">' +
            '<div style="margin-bottom:14px;">' +
              '<div class="verdict-pill ' + (res.infieldFly ? "foul" : "safe") + '">' +
                (res.infieldFly ? "⚡ インフィールドフライ適用あり！" : "○ インフィールドフライ適用なし") +
              '</div>' +
              '<p style="margin:0; font-size:0.86rem; color:var(--ink-secondary);">' +
                (res.infieldFly
                  ? "2アウト未満かつ1・2塁が埋まっているため、平凡な内野フライで即打者アウトになります。"
                  : "条件（0死または1死＋1・2塁埋まり）を満たしていないため、通常のフライとして処理されます。") +
              '</p>' +
            '</div>' +
            '<div style="margin-bottom:14px; padding-top:12px; border-top:1px solid var(--border-subtle);">' +
              '<strong style="display:block; font-size:0.88rem; margin-bottom:4px;">🏃 フォースアウトになる塁（踏むだけでアウト）</strong>' +
              '<p style="margin:0; font-size:0.9rem; font-weight:700; color:var(--accent-turf);">' + res.forceBases.join("・") + '</p>' +
            '</div>' +
            '<div style="padding-top:12px; border-top:1px solid var(--border-subtle);">' +
              '<strong style="display:block; font-size:0.88rem; margin-bottom:4px;">⚾ 第3ストライク落球時の「振り逃げ」</strong>' +
              '<p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">' +
                (res.droppedThirdStrike
                  ? "✅ 成立します！（" + (state.outs === 2 ? "2アウトのため1塁に走者がいてもOK" : "1塁が空いているためOK") + "）"
                  : "❌ 成立しません（2アウト未満かつ1塁に走者がいるため、落球しても打者アウト）") +
              '</p>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll("[data-base]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const b = btn.getAttribute("data-base");
          state[b] = !state[b];
          if (global.SportRules.sound) global.SportRules.sound.playClick();
          render();
        });
      });

      container.querySelectorAll("[data-outs]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.outs = parseInt(btn.getAttribute("data-outs"), 10);
          if (global.SportRules.sound) global.SportRules.sound.playClick();
          render();
        });
      });
    }

    render();
  };

  global.SportRules = global.SportRules || {};
  global.SportRules.labs = Labs;
})(window);
