/* ==========================================================================
   Custom Crisp SVG Court Diagrams (12 Sports) & Referee Visual Scenarios (18)
   ========================================================================== */
(function (global) {
  "use strict";

  function escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     Base Court SVG Backgrounds (viewBox 0 0 520 300)
     -------------------------------------------------------------------------- */
  function getCourtBaseSvg(sportId) {
    switch (sportId) {
      case "soccer":
        return (
          '<rect width="520" height="300" fill="#1E6B42"/>' +
          '<rect x="30" y="20" width="46" height="260" fill="#23754A"/>' +
          '<rect x="122" y="20" width="46" height="260" fill="#23754A"/>' +
          '<rect x="214" y="20" width="46" height="260" fill="#23754A"/>' +
          '<rect x="306" y="20" width="46" height="260" fill="#23754A"/>' +
          '<rect x="398" y="20" width="46" height="260" fill="#23754A"/>' +
          '<g stroke="#F4F8F5" stroke-width="2" fill="none">' +
            '<rect x="30" y="20" width="460" height="260"/>' +
            '<line x1="260" y1="20" x2="260" y2="280"/>' +
            '<circle cx="260" cy="150" r="38"/>' +
            '<circle cx="260" cy="150" r="3" fill="#F4F8F5"/>' +
            '<rect x="30" y="76" width="76" height="148"/>' +
            '<rect x="30" y="114" width="28" height="72"/>' +
            '<path d="M106 118 A34 34 0 0 1 106 182"/>' +
            '<circle cx="82" cy="150" r="2.5" fill="#F4F8F5"/>' +
            '<rect x="414" y="76" width="76" height="148"/>' +
            '<rect x="462" y="114" width="28" height="72"/>' +
            '<path d="M414 118 A34 34 0 0 0 414 182"/>' +
            '<circle cx="438" cy="150" r="2.5" fill="#F4F8F5"/>' +
            '<rect x="20" y="128" width="10" height="44"/>' +
            '<rect x="490" y="128" width="10" height="44"/>' +
            '<path d="M30 30 A10 10 0 0 0 40 20"/>' +
            '<path d="M480 20 A10 10 0 0 0 490 30"/>' +
            '<path d="M30 270 A10 10 0 0 1 40 280"/>' +
            '<path d="M480 280 A10 10 0 0 1 490 270"/>' +
          '</g>'
        );

      case "baseball":
        return (
          '<rect width="520" height="300" fill="#236E41"/>' +
          '<path d="M260 272 L65 77 A275 275 0 0 1 455 77 Z" fill="#2A7E4B" stroke="#EAF4EC" stroke-width="2"/>' +
          '<path d="M260 272 L152 164 A152 152 0 0 1 368 164 Z" fill="#C4915E"/>' +
          '<polygon points="260,256 344,184 260,112 176,184" fill="#2A7E4B"/>' +
          '<circle cx="260" cy="184" r="14" fill="#C4915E"/>' +
          '<rect x="253" y="182" width="14" height="4" fill="#FFFFFF"/>' +
          '<line x1="260" y1="256" x2="65" y2="77" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<line x1="260" y1="256" x2="455" y2="77" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<circle cx="260" cy="256" r="16" fill="#C4915E"/>' +
          '<polygon points="260,262 254,256 254,250 266,250 266,256" fill="#FFFFFF"/>' +
          '<rect x="339" y="179" width="10" height="10" transform="rotate(45 344 184)" fill="#FFFFFF"/>' +
          '<rect x="255" y="107" width="10" height="10" transform="rotate(45 260 112)" fill="#FFFFFF"/>' +
          '<rect x="171" y="179" width="10" height="10" transform="rotate(45 176 184)" fill="#FFFFFF"/>'
        );

      case "basketball":
        return (
          '<rect width="520" height="300" fill="#B87D44"/>' +
          '<rect x="28" y="24" width="464" height="252" fill="#D59A5B" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<g stroke="#FFFFFF" stroke-width="2" fill="none">' +
            '<line x1="260" y1="24" x2="260" y2="276"/>' +
            '<circle cx="260" cy="150" r="34"/>' +
            '<rect x="28" y="104" width="96" height="92" fill="#1E5F47" fill-opacity="0.88"/>' +
            '<circle cx="124" cy="150" r="32"/>' +
            '<path d="M28 50 H78 A100 100 0 0 1 78 250 H28"/>' +
            '<rect x="396" y="104" width="96" height="92" fill="#1E5F47" fill-opacity="0.88"/>' +
            '<circle cx="396" cy="150" r="32"/>' +
            '<path d="M492 50 H442 A100 100 0 0 0 442 250 H492"/>' +
            '<line x1="48" y1="132" x2="48" y2="168" stroke-width="3"/>' +
            '<circle cx="58" cy="150" r="7" stroke="#E45225" stroke-width="2.5"/>' +
            '<line x1="472" y1="132" x2="472" y2="168" stroke-width="3"/>' +
            '<circle cx="462" cy="150" r="7" stroke="#E45225" stroke-width="2.5"/>' +
          '</g>'
        );

      case "volleyball":
        return (
          '<rect width="520" height="300" fill="#2A6557"/>' +
          '<rect x="52" y="42" width="416" height="216" fill="#E39D59" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<line x1="192" y1="42" x2="192" y2="258" stroke="#FFFFFF" stroke-width="2"/>' +
          '<line x1="328" y1="42" x2="328" y2="258" stroke="#FFFFFF" stroke-width="2"/>' +
          '<line x1="260" y1="28" x2="260" y2="272" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="6 4"/>' +
          '<circle cx="260" cy="36" r="5" fill="#E45225"/>' +
          '<circle cx="260" cy="264" r="5" fill="#E45225"/>' +
          '<g fill="#FFFFFF" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">' +
            '<text x="300" y="88">前衛</text>' +
            '<text x="396" y="88">後衛</text>' +
          '</g>'
        );

      case "tennis":
        return (
          '<rect width="520" height="300" fill="#2B674F"/>' +
          '<rect x="64" y="38" width="392" height="224" fill="#25639B" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<g stroke="#FFFFFF" stroke-width="2" fill="none">' +
            '<line x1="64" y1="68" x2="456" y2="68"/>' +
            '<line x1="64" y1="232" x2="456" y2="232"/>' +
            '<line x1="158" y1="68" x2="158" y2="232"/>' +
            '<line x1="362" y1="68" x2="362" y2="232"/>' +
            '<line x1="158" y1="150" x2="362" y2="150"/>' +
            '<line x1="260" y1="28" x2="260" y2="272" stroke-width="3.5" stroke-dasharray="5 3"/>' +
          '</g>'
        );

      case "rugby":
        return (
          '<rect width="520" height="300" fill="#1E6B40"/>' +
          '<rect x="30" y="26" width="460" height="248" fill="#247A4A" stroke="#FFFFFF" stroke-width="2"/>' +
          '<rect x="30" y="26" width="46" height="248" fill="#1C5F39"/>' +
          '<rect x="444" y="26" width="46" height="248" fill="#1C5F39"/>' +
          '<g stroke="#FFFFFF" stroke-width="1.8" fill="none">' +
            '<line x1="76" y1="26" x2="76" y2="274" stroke-width="2.4"/>' +
            '<line x1="444" y1="26" x2="444" y2="274" stroke-width="2.4"/>' +
            '<line x1="128" y1="26" x2="128" y2="274"/>' +
            '<line x1="392" y1="26" x2="392" y2="274"/>' +
            '<line x1="260" y1="26" x2="260" y2="274" stroke-width="2.2"/>' +
            '<line x1="224" y1="26" x2="224" y2="274" stroke-dasharray="6 6" stroke-opacity="0.7"/>' +
            '<line x1="296" y1="26" x2="296" y2="274" stroke-dasharray="6 6" stroke-opacity="0.7"/>' +
          '</g>' +
          '<g stroke="#F4C14F" stroke-width="3" stroke-linecap="round">' +
            '<line x1="76" y1="132" x2="76" y2="168"/>' +
            '<line x1="444" y1="132" x2="444" y2="168"/>' +
          '</g>' +
          '<g fill="#FFFFFF" fill-opacity="0.78" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" text-anchor="middle">' +
            '<text x="128" y="42">22m</text>' +
            '<text x="260" y="42">50m</text>' +
            '<text x="392" y="42">22m</text>' +
          '</g>'
        );

      case "badminton":
        return (
          '<rect width="520" height="300" fill="#1A5C46"/>' +
          '<rect x="64" y="40" width="392" height="220" fill="#1E7B5B" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<g stroke="#FFFFFF" stroke-width="1.8" fill="none">' +
            '<line x1="64" y1="62" x2="456" y2="62"/>' +
            '<line x1="64" y1="238" x2="456" y2="238"/>' +
            '<line x1="88" y1="40" x2="88" y2="260"/>' +
            '<line x1="432" y1="40" x2="432" y2="260"/>' +
            '<line x1="222" y1="40" x2="222" y2="260"/>' +
            '<line x1="298" y1="40" x2="298" y2="260"/>' +
            '<line x1="64" y1="150" x2="222" y2="150"/>' +
            '<line x1="298" y1="150" x2="456" y2="150"/>' +
            '<line x1="260" y1="30" x2="260" y2="270" stroke-width="3.5" stroke-dasharray="5 3"/>' +
          '</g>'
        );

      case "tabletennis":
        return (
          '<rect width="520" height="300" fill="#1F2D3A"/>' +
          '<rect x="66" y="54" width="388" height="192" rx="4" fill="#1D5B96" stroke="#FFFFFF" stroke-width="3.5"/>' +
          '<line x1="66" y1="150" x2="454" y2="150" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.8"/>' +
          '<line x1="260" y1="40" x2="260" y2="260" stroke="#F4F8F5" stroke-width="4"/>' +
          '<line x1="260" y1="40" x2="260" y2="260" stroke="#182420" stroke-width="1.5" stroke-dasharray="4 4"/>'
        );

      case "amfootball":
        return (
          '<rect width="520" height="300" fill="#1D6439"/>' +
          '<rect x="30" y="34" width="460" height="232" fill="#237644" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<rect x="30" y="34" width="46" height="232" fill="#18496B"/>' +
          '<rect x="444" y="34" width="46" height="232" fill="#B53827"/>' +
          '<g stroke="#FFFFFF" stroke-width="1.4" stroke-opacity="0.88">' +
            '<line x1="76" y1="34" x2="76" y2="266" stroke-width="2.4"/>' +
            '<line x1="113" y1="34" x2="113" y2="266"/>' +
            '<line x1="150" y1="34" x2="150" y2="266"/>' +
            '<line x1="186" y1="34" x2="186" y2="266"/>' +
            '<line x1="223" y1="34" x2="223" y2="266"/>' +
            '<line x1="260" y1="34" x2="260" y2="266" stroke-width="2.2"/>' +
            '<line x1="297" y1="34" x2="297" y2="266"/>' +
            '<line x1="334" y1="34" x2="334" y2="266"/>' +
            '<line x1="370" y1="34" x2="370" y2="266"/>' +
            '<line x1="407" y1="34" x2="407" y2="266"/>' +
            '<line x1="444" y1="34" x2="444" y2="266" stroke-width="2.4"/>' +
          '</g>' +
          '<line x1="325" y1="34" x2="325" y2="266" stroke="#F4C14F" stroke-width="3"/>' +
          '<line x1="250" y1="34" x2="250" y2="266" stroke="#53B7FF" stroke-width="2.5"/>' +
          '<g fill="#FFFFFF" fill-opacity="0.85" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" text-anchor="middle">' +
            '<text x="150" y="255">20</text>' +
            '<text x="260" y="255">50</text>' +
            '<text x="370" y="255">20</text>' +
          '</g>'
        );

      case "judo":
        return (
          '<rect width="520" height="300" fill="#A9382E"/>' +
          '<rect x="92" y="34" width="336" height="232" fill="#E3C76B" stroke="#C5A94E" stroke-width="2"/>' +
          '<g stroke="#CBB15A" stroke-width="1" opacity="0.65">' +
            '<line x1="176" y1="34" x2="176" y2="266"/>' +
            '<line x1="260" y1="34" x2="260" y2="266"/>' +
            '<line x1="344" y1="34" x2="344" y2="266"/>' +
            '<line x1="92" y1="112" x2="428" y2="112"/>' +
            '<line x1="92" y1="188" x2="428" y2="188"/>' +
          '</g>' +
          '<rect x="206" y="146" width="20" height="8" fill="#FFFFFF" stroke="#222" stroke-width="1"/>' +
          '<rect x="294" y="146" width="20" height="8" fill="#1E5FB4"/>'
        );

      case "curling":
        return (
          '<rect width="520" height="300" fill="#DDEAF2"/>' +
          '<rect x="24" y="32" width="472" height="236" rx="8" fill="#F2F8FC" stroke="#9EB9CA" stroke-width="2"/>' +
          '<rect x="132" y="32" width="136" height="236" fill="#E5F1F8"/>' +
          '<circle cx="356" cy="150" r="88" fill="#2A6FB4"/>' +
          '<circle cx="356" cy="150" r="60" fill="#F2F8FC"/>' +
          '<circle cx="356" cy="150" r="34" fill="#D43A2F"/>' +
          '<circle cx="356" cy="150" r="12" fill="#F2F8FC"/>' +
          '<line x1="24" y1="150" x2="496" y2="150" stroke="#7A96A8" stroke-width="1.2"/>' +
          '<line x1="356" y1="32" x2="356" y2="268" stroke="#7A96A8" stroke-width="1.2"/>' +
          '<line x1="132" y1="32" x2="132" y2="268" stroke="#C83D32" stroke-width="3.5"/>' +
          '<line x1="452" y1="32" x2="452" y2="268" stroke="#7A96A8" stroke-width="1.8"/>'
        );

      case "golf":
        return (
          '<rect width="520" height="300" fill="#1D5C36"/>' +
          '<path d="M56 150 C115 95, 225 88, 355 104 C430 112, 476 122, 476 150 C476 184, 425 204, 345 196 C230 184, 120 198, 56 150 Z" fill="#328F51"/>' +
          '<rect x="52" y="132" width="44" height="36" rx="6" fill="#43A662" stroke="#FFFFFF" stroke-width="1.5"/>' +
          '<ellipse cx="248" cy="218" rx="62" ry="30" fill="#2B7BB9" stroke="#D9453A" stroke-width="2" stroke-dasharray="6 4"/>' +
          '<ellipse cx="344" cy="92" rx="36" ry="20" fill="#EAD7A4" stroke="#D1B773" stroke-width="1.5"/>' +
          '<ellipse cx="436" cy="150" rx="44" ry="34" fill="#4DB86B" stroke="#9EE0AF" stroke-width="1.5"/>' +
          '<circle cx="446" cy="150" r="4.5" fill="#182420"/>' +
          '<line x1="446" y1="150" x2="446" y2="112" stroke="#FFFFFF" stroke-width="2"/>' +
          '<polygon points="446,112 468,120 446,128" fill="#E45225"/>'
        );

      default:
        return '<rect width="520" height="300" fill="#1D6B44"/>';
    }
  }

  /* --------------------------------------------------------------------------
     Render Interactive Court with Clickable Hotspots
     -------------------------------------------------------------------------- */
  function renderSportCourt(sport, activeHotspotId) {
    const base = getCourtBaseSvg(sport.id);
    const hotspotsSvg = (sport.hotspots || [])
      .map(function (hs, idx) {
        const isActive = hs.id === activeHotspotId;
        const fill = isActive ? "#E45225" : "#182420";
        const r = isActive ? 16 : 13;
        return (
          '<g class="svg-hotspot ' + (isActive ? "is-active" : "") + '" ' +
            'data-hotspot-id="' + escapeXml(hs.id) + '" ' +
            'role="button" tabindex="0" aria-label="' + escapeXml(hs.label) + '">' +
            (isActive
              ? '<circle cx="' + hs.x + '" cy="' + hs.y + '" r="24" fill="#E45225" fill-opacity="0.28"/>'
              : "") +
            '<circle class="hotspot-ring" cx="' + hs.x + '" cy="' + hs.y + '" r="' + r + '" fill="' + fill + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
            '<text x="' + hs.x + '" y="' + (hs.y + 4.5) + '" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">' + (idx + 1) + '</text>' +
          '</g>'
        );
      })
      .join("");

    return (
      '<svg viewBox="0 0 520 300" role="img" aria-label="' + escapeXml(sport.name) + 'のコート図解">' +
        base +
        hotspotsSvg +
      '</svg>'
    );
  }

  /* --------------------------------------------------------------------------
     Helper: Player Token & Ball for Referee Scenarios
     -------------------------------------------------------------------------- */
  function playerSvg(x, y, label, fill, textFill) {
    return (
      '<g>' +
        '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + fill + '" stroke="#FFFFFF" stroke-width="2.2"/>' +
        '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" fill="' + (textFill || "#FFFFFF") + '" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">' + escapeXml(label) + '</text>' +
      '</g>'
    );
  }

  function proofBanner(text, color) {
    return (
      '<g>' +
        '<rect x="14" y="264" width="492" height="26" rx="6" fill="' + (color || "#182420") + '" fill-opacity="0.93"/>' +
        '<text x="260" y="281" text-anchor="middle" fill="#F4C14F" font-family="Zen Kaku Gothic New, sans-serif" font-size="11.5" font-weight="700">' + escapeXml(text) + '</text>' +
      '</g>'
    );
  }

  /* --------------------------------------------------------------------------
     Render Referee Judge Visual Scene (+ Optional VAR / Proof Overlay)
     -------------------------------------------------------------------------- */
  function renderRefereeScene(scenario, showProof) {
    let body = "";

    switch (scenario.sceneType) {
      case "soccer-offside-out":
        body =
          getCourtBaseSvg("soccer") +
          '<line x1="278" y1="184" x2="412" y2="112" stroke="#F4C14F" stroke-width="2.5" stroke-dasharray="6 4"/>' +
          playerSvg(274, 188, "10", "#FAF8F4", "#182420") +
          playerSvg(412, 112, "9", "#FAF8F4", "#182420") +
          playerSvg(362, 154, "DF", "#D9453A", "#FFFFFF") +
          playerSvg(466, 150, "GK", "#2B7BB9", "#FFFFFF") +
          '<circle class="anim-ball" style="--dx:22px;--dy:-12px" cx="294" cy="177" r="6.5" fill="#FFFFFF" stroke="#182420" stroke-width="1.8"/>' +
          (showProof
            ? '<line x1="362" y1="20" x2="362" y2="280" stroke="#F4C14F" stroke-width="3" stroke-dasharray="6 4"/>' +
              '<rect x="362" y="20" width="128" height="260" fill="#E45225" fill-opacity="0.22"/>' +
              '<text x="368" y="38" fill="#F4C14F" font-size="11" font-weight="800">最終DFライン</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "soccer-throwin-safe":
        body =
          getCourtBaseSvg("soccer") +
          '<line x1="340" y1="16" x2="432" y2="96" stroke="#F4C14F" stroke-width="2.5" stroke-dasharray="6 4"/>' +
          playerSvg(340, 14, "TH", "#FAF8F4", "#182420") +
          playerSvg(432, 96, "9", "#FAF8F4", "#182420") +
          playerSvg(372, 148, "DF", "#D9453A", "#FFFFFF") +
          playerSvg(468, 150, "GK", "#2B7BB9", "#FFFFFF") +
          '<circle class="anim-ball" style="--dx:20px;--dy:18px" cx="352" cy="28" r="6.5" fill="#FFFFFF" stroke="#182420" stroke-width="1.8"/>' +
          (showProof
            ? '<line x1="372" y1="20" x2="372" y2="280" stroke="#7AE5A6" stroke-width="2.5" stroke-dasharray="6 4"/>' +
              '<text x="278" y="42" fill="#7AE5A6" font-size="12" font-weight="800">スローイン＝オフサイド免除！</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "soccer-line-in":
        body =
          '<rect width="520" height="300" fill="#1E6B42"/>' +
          '<rect x="272" y="0" width="248" height="300" fill="#175232"/>' +
          '<rect x="242" y="0" width="32" height="300" fill="#FFFFFF"/>' +
          '<text x="125" y="44" text-anchor="middle" fill="#D5F3E0" font-size="14" font-weight="800">ピッチ内 (IN PLAY)</text>' +
          '<text x="396" y="44" text-anchor="middle" fill="#D5F3E0" font-size="14" font-weight="800">ライン外 (OUT)</text>' +
          '<circle cx="318" cy="150" r="54" fill="#FFFFFF" stroke="#182420" stroke-width="3.5"/>' +
          '<polygon points="318,124 338,138 330,162 306,162 298,138" fill="#182420"/>' +
          (showProof
            ? '<line x1="274" y1="0" x2="274" y2="300" stroke="#F4C14F" stroke-width="3" stroke-dasharray="6 4"/>' +
              '<line x1="264" y1="0" x2="264" y2="300" stroke="#7AE5A6" stroke-width="3"/>' +
              '<rect x="264" y="96" width="10" height="108" fill="#7AE5A6" fill-opacity="0.45"/>' +
              '<text x="206" y="154" text-anchor="end" fill="#F4C14F" font-size="13" font-weight="900">重なりあり →</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "baseball-if-valid":
      case "baseball-if-2out":
        var isTwoOut = scenario.sceneType === "baseball-if-2out";
        body =
          getCourtBaseSvg("baseball") +
          '<rect x="18" y="16" width="136" height="44" rx="8" fill="#182420" fill-opacity="0.92"/>' +
          '<text x="86" y="34" text-anchor="middle" fill="#F4C14F" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">' + (isTwoOut ? "2 OUT / 満塁" : "1 OUT / 満塁") + '</text>' +
          '<text x="86" y="51" text-anchor="middle" fill="#FFFFFF" font-size="10.5">内野フライ打ち上げ</text>' +
          playerSvg(344, 184, "R1", "#E45225", "#FFFFFF") +
          playerSvg(260, 112, "R2", "#E45225", "#FFFFFF") +
          playerSvg(176, 184, "R3", "#E45225", "#FFFFFF") +
          playerSvg(216, 134, "SS", "#2B7BB9", "#FFFFFF") +
          '<path d="M260 250 Q232 108 216 134" fill="none" stroke="#F4C14F" stroke-width="2.5" stroke-dasharray="5 4"/>' +
          '<circle class="anim-ball" style="--dx:-10px;--dy:-18px" cx="232" cy="146" r="7" fill="#FFFFFF" stroke="#D9453A" stroke-width="2"/>' +
          (showProof ? proofBanner(scenario.proofLabel) : "");
        break;

      case "baseball-tagup-early":
        body =
          getCourtBaseSvg("baseball") +
          playerSvg(114, 72, "LF", "#2B7BB9", "#FFFFFF") +
          '<path d="M260 250 Q168 95 118 76" fill="none" stroke="#F4C14F" stroke-width="2.2" stroke-dasharray="5 4"/>' +
          '<circle class="anim-ball" style="--dx:-12px;--dy:-8px" cx="144" cy="96" r="7" fill="#FFFFFF" stroke="#D9453A" stroke-width="2"/>' +
          '<line x1="176" y1="184" x2="214" y2="218" stroke="#E45225" stroke-width="3" stroke-dasharray="4 3"/>' +
          playerSvg(214, 218, "R3", "#E45225", "#FFFFFF") +
          '<rect x="330" y="18" width="174" height="44" rx="8" fill="#182420" fill-opacity="0.92"/>' +
          '<text x="417" y="36" text-anchor="middle" fill="#F4C14F" font-size="11.5" font-weight="800">捕球前：まだ空中！</text>' +
          '<text x="417" y="53" text-anchor="middle" fill="#FFFFFF" font-size="10.5">3塁走者が先にスタート</text>' +
          (showProof ? proofBanner(scenario.proofLabel) : "");
        break;

      case "basketball-3pt-toe":
        body =
          '<rect width="520" height="300" fill="#D59A5B"/>' +
          '<path d="M210 -20 A240 240 0 0 1 210 320" fill="none" stroke="#FFFFFF" stroke-width="18"/>' +
          '<text x="108" y="48" text-anchor="middle" fill="#182420" font-size="16" font-weight="900">2P エリア</text>' +
          '<text x="398" y="48" text-anchor="middle" fill="#182420" font-size="16" font-weight="900">3P エリア</text>' +
          '<ellipse cx="305" cy="156" rx="46" ry="22" transform="rotate(-10 305 156)" fill="#182420" stroke="#F4C14F" stroke-width="3"/>' +
          '<text x="305" y="161" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">シューズ</text>' +
          (showProof
            ? '<circle cx="262" cy="154" r="24" fill="none" stroke="#E45225" stroke-width="4"/>' +
              '<text x="262" y="118" text-anchor="middle" fill="#B82419" font-size="13" font-weight="900">爪先がライン上！</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "basketball-backcourt":
        body =
          getCourtBaseSvg("basketball") +
          '<path d="M312 126 Q260 112 204 150" fill="none" stroke="#E45225" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          playerSvg(318, 126, "PG", "#182420", "#FFFFFF") +
          playerSvg(202, 152, "SG", "#182420", "#FFFFFF") +
          '<circle class="anim-ball" style="--dx:-24px;--dy:8px" cx="272" cy="128" r="8" fill="#E45225" stroke="#FFFFFF" stroke-width="1.8"/>' +
          '<text x="135" y="46" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">← 自陣 (バックコート)</text>' +
          '<text x="385" y="46" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">相手陣 (フロントコート) →</text>' +
          (showProof
            ? '<line x1="260" y1="24" x2="260" y2="276" stroke="#F4C14F" stroke-width="4"/>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "volleyball-backattack-ok":
        body =
          getCourtBaseSvg("volleyball") +
          '<path d="M354 176 Q326 95 292 146" fill="none" stroke="#F4C14F" stroke-width="3" stroke-dasharray="6 4"/>' +
          '<circle cx="354" cy="176" r="9" fill="#1D7C4D" stroke="#FFFFFF" stroke-width="2"/>' +
          '<text x="394" y="202" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">踏み切り(3m線後方)</text>' +
          playerSvg(292, 146, "着地", "#E45225", "#FFFFFF") +
          '<circle class="anim-ball" style="--dx:-36px;--dy:6px" cx="298" cy="116" r="8" fill="#F4C14F" stroke="#182420" stroke-width="1.8"/>' +
          (showProof
            ? '<line x1="328" y1="42" x2="328" y2="258" stroke="#7AE5A6" stroke-width="4"/>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "volleyball-block-ok":
        body =
          getCourtBaseSvg("volleyball") +
          '<polyline points="274,116 364,184 306,154 274,202 148,148" fill="none" stroke="#F4C14F" stroke-width="2.6" stroke-dasharray="5 4"/>' +
          playerSvg(274, 116, "B", "#2B7BB9", "#FFFFFF") +
          playerSvg(364, 184, "1", "#1D7C4D", "#FFFFFF") +
          playerSvg(306, 154, "2", "#1D7C4D", "#FFFFFF") +
          playerSvg(274, 202, "3", "#E45225", "#FFFFFF") +
          '<text x="274" y="96" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">ブロック</text>' +
          (showProof ? proofBanner(scenario.proofLabel) : "");
        break;

      case "tennis-line-in":
        body =
          '<rect width="520" height="300" fill="#2B674F"/>' +
          '<rect x="0" y="0" width="236" height="300" fill="#25639B"/>' +
          '<rect x="236" y="0" width="32" height="300" fill="#FFFFFF"/>' +
          '<text x="115" y="42" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">コート内 (IN)</text>' +
          '<text x="394" y="42" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">コート外 (OUT)</text>' +
          '<ellipse cx="304" cy="150" rx="40" ry="30" fill="#DDF048" stroke="#182420" stroke-width="3"/>' +
          '<text x="304" y="155" text-anchor="middle" fill="#182420" font-size="12" font-weight="900">着地痕</text>' +
          (showProof
            ? '<rect x="263" y="114" width="6" height="72" fill="#E45225"/>' +
              '<text x="232" y="154" text-anchor="end" fill="#F4C14F" font-size="13" font-weight="900">2mm接触 →</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "tennis-rally-net":
        body =
          getCourtBaseSvg("tennis") +
          '<path d="M126 168 Q210 106 260 144 Q282 132 308 158" fill="none" stroke="#DDF048" stroke-width="3.2" stroke-dasharray="6 4"/>' +
          '<circle cx="260" cy="144" r="12" fill="none" stroke="#E45225" stroke-width="3"/>' +
          '<circle class="anim-ball" style="--dx:22px;--dy:8px" cx="272" cy="146" r="7.5" fill="#DDF048" stroke="#182420" stroke-width="1.8"/>' +
          '<rect x="18" y="14" width="166" height="34" rx="7" fill="#182420" fill-opacity="0.9"/>' +
          '<text x="101" y="36" text-anchor="middle" fill="#F4C14F" font-size="12" font-weight="800">ラリー中（サーブではない）</text>' +
          (showProof ? proofBanner(scenario.proofLabel) : "");
        break;

      case "rugby-forward-pass":
        body =
          getCourtBaseSvg("rugby") +
          '<line x1="330" y1="186" x2="394" y2="118" stroke="#E45225" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          playerSvg(330, 186, "10", "#FAF8F4", "#182420") +
          playerSvg(394, 118, "11", "#FAF8F4", "#182420") +
          '<ellipse class="anim-ball" style="--dx:18px;--dy:-18px" cx="358" cy="156" rx="9" ry="5.5" transform="rotate(-40 358 156)" fill="#F4C14F" stroke="#182420" stroke-width="1.8"/>' +
          '<text x="466" y="70" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">攻め方向 →</text>' +
          (showProof
            ? '<line x1="330" y1="26" x2="330" y2="274" stroke="#F4C14F" stroke-width="3" stroke-dasharray="5 4"/>' +
              '<text x="336" y="54" fill="#F4C14F" font-size="12" font-weight="900">パスした位置より前へ！ →</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "badminton-serve-pos":
        body =
          getCourtBaseSvg("badminton") +
          '<rect x="88" y="62" width="134" height="88" fill="#F4C14F" fill-opacity="0.22"/>' +
          '<rect x="88" y="150" width="134" height="88" fill="#53B7FF" fill-opacity="0.22"/>' +
          '<text x="155" y="112" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">左コート</text>' +
          '<text x="155" y="198" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">右コート</text>' +
          '<rect x="190" y="10" width="140" height="32" rx="7" fill="#182420"/>' +
          '<text x="260" y="31" text-anchor="middle" fill="#F4C14F" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">SCORE 15 - 12</text>' +
          (showProof
            ? '<line x1="155" y1="106" x2="365" y2="194" stroke="#F4C14F" stroke-width="3.5" stroke-dasharray="6 4"/>' +
              playerSvg(155, 106, "S", "#E45225", "#FFFFFF") +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "tabletennis-edge-top":
        body =
          '<rect width="520" height="300" fill="#1F2D3A"/>' +
          '<rect x="60" y="120" width="290" height="18" fill="#1D5B96" stroke="#FFFFFF" stroke-width="3"/>' +
          '<rect x="60" y="138" width="290" height="58" fill="#133C64"/>' +
          '<text x="196" y="110" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">天板（上面）</text>' +
          '<text x="364" y="172" fill="#9BB5CB" font-size="12" font-weight="700">垂直な側面 (サイド)</text>' +
          '<path d="M180 54 L348 120 L446 72" fill="none" stroke="#F4C14F" stroke-width="3" stroke-dasharray="6 4"/>' +
          '<circle cx="348" cy="116" r="10" fill="#FFFFFF" stroke="#E45225" stroke-width="2.5"/>' +
          (showProof
            ? '<circle cx="348" cy="120" r="20" fill="none" stroke="#7AE5A6" stroke-width="3.5"/>' +
              '<text x="348" y="92" text-anchor="middle" fill="#7AE5A6" font-size="13" font-weight="900">上面エッジ＝有効！</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "amfootball-td-air":
        body =
          getCourtBaseSvg("amfootball") +
          '<line x1="444" y1="34" x2="444" y2="266" stroke="#F4C14F" stroke-width="4"/>' +
          playerSvg(426, 150, "RB", "#FAF8F4", "#182420") +
          '<ellipse cx="452" cy="146" rx="11" ry="6.5" fill="#9E5624" stroke="#FFFFFF" stroke-width="2"/>' +
          '<text x="466" y="54" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="900">END ZONE</text>' +
          (showProof
            ? '<circle cx="452" cy="146" r="20" fill="none" stroke="#7AE5A6" stroke-width="3"/>' +
              '<text x="394" y="114" text-anchor="end" fill="#7AE5A6" font-size="12" font-weight="900">空中でライン通過 →</text>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "judo-clock-16s":
        body =
          getCourtBaseSvg("judo") +
          '<rect x="148" y="88" width="224" height="124" rx="14" fill="#182420" stroke="#F4C14F" stroke-width="3"/>' +
          '<text x="260" y="118" text-anchor="middle" fill="#9FB6AA" font-size="12" font-weight="700">OSAEKOMI（抑え込み）</text>' +
          '<text x="260" y="176" text-anchor="middle" fill="#F4C14F" font-family="JetBrains Mono, monospace" font-size="52" font-weight="900">16.0s</text>' +
          '<text x="260" y="198" text-anchor="middle" fill="#FFFFFF" font-size="11">ここで「解けた！」宣告</text>' +
          (showProof ? proofBanner(scenario.proofLabel) : "");
        break;

      case "curling-house-2pts":
        body =
          getCourtBaseSvg("curling") +
          // ① Red closest (r~16), ② Red second (r~34), ③ Yellow third (r~50), ④ Red fourth (r~68)
          '<circle cx="366" cy="140" r="10" fill="#D9382E" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<text x="366" y="144" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800">1</text>' +
          '<circle cx="328" cy="166" r="10" fill="#D9382E" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<text x="328" y="170" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800">2</text>' +
          '<circle cx="398" cy="176" r="10" fill="#F4C14F" stroke="#182420" stroke-width="2.2"/>' +
          '<text x="398" y="180" text-anchor="middle" fill="#182420" font-size="10" font-weight="800">3</text>' +
          '<circle cx="302" cy="106" r="10" fill="#D9382E" stroke="#FFFFFF" stroke-width="2.2"/>' +
          '<text x="302" y="110" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="800">4</text>' +
          (showProof
            ? '<circle cx="356" cy="150" r="49" fill="none" stroke="#182420" stroke-width="2.5" stroke-dasharray="5 4"/>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "golf-pin-hit":
        body =
          '<rect width="520" height="300" fill="#2E864B"/>' +
          '<ellipse cx="260" cy="165" rx="220" ry="118" fill="#46AD64" stroke="#8EE0A6" stroke-width="2"/>' +
          '<ellipse cx="348" cy="175" rx="18" ry="10" fill="#182420"/>' +
          '<line x1="348" y1="175" x2="348" y2="54" stroke="#FFFFFF" stroke-width="4.5"/>' +
          '<polygon points="348,54 406,72 348,90" fill="#E45225"/>' +
          '<path d="M134 198 Q250 186 344 174" fill="none" stroke="#F4C14F" stroke-width="3" stroke-dasharray="6 4"/>' +
          '<circle class="anim-ball" style="--dx:24px;--dy:-3px" cx="294" cy="180" r="9" fill="#FFFFFF" stroke="#182420" stroke-width="2"/>' +
          '<text x="150" y="102" fill="#FFFFFF" font-size="13" font-weight="800">グリーン上からパット → 旗竿に接触！</text>' +
          (showProof
            ? '<circle cx="348" cy="174" r="24" fill="none" stroke="#F4C14F" stroke-width="3.5"/>' +
              proofBanner(scenario.proofLabel)
            : "");
        break;

      case "golf-ob-white":
        body =
          getCourtBaseSvg("golf") +
          '<line x1="160" y1="42" x2="430" y2="42" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="6 6"/>' +
          '<rect x="198" y="32" width="8" height="20" fill="#FFFFFF" stroke="#182420" stroke-width="1"/>' +
          '<rect x="292" y="32" width="8" height="20" fill="#FFFFFF" stroke="#182420" stroke-width="1"/>' +
          '<rect x="382" y="32" width="8" height="20" fill="#FFFFFF" stroke="#182420" stroke-width="1"/>' +
          '<text x="315" y="24" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="900">OB 区域（白杭の外）</text>' +
          '<path d="M74 150 Q168 62 252 24" fill="none" stroke="#E45225" stroke-width="3" stroke-dasharray="6 4"/>' +
          '<circle cx="252" cy="24" r="7" fill="#FFFFFF" stroke="#E45225" stroke-width="2.5"/>' +
          (showProof ? proofBanner(scenario.proofLabel) : "");
        break;

      default:
        body = getCourtBaseSvg(scenario.sportId);
    }

    return (
      '<svg viewBox="0 0 520 300" role="img" aria-label="' + escapeXml(scenario.title) + '">' +
        body +
      '</svg>'
    );
  }

  global.SportRules = global.SportRules || {};
  global.SportRules.svg = {
    getCourtBaseSvg: getCourtBaseSvg,
    renderSportCourt: renderSportCourt,
    renderRefereeScene: renderRefereeScene
  };
})(window);
