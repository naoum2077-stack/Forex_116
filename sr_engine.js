/**
 * =============================================================================
 * QUANTUM TITAN AI v8.0 — GITHUB EDITION PURE S&R, ZONES & TRENDLINES ENGINE
 * 1:1 Client-Side Port of chart_vision.py + knowledge_base.py + chart_annotator.py
 * =============================================================================
 */

const SR_TRENDLINE_RULES = {
  near_support_bounce: {
    book: "Walter Peters & Alex Nekritin — Naked Forex (Near S&R Zones)",
    author: "Walter Peters / Naked Forex",
    pattern_ar: "ارتداد صاعد من منطقة دعم قريب (Near Support Bounce)",
    rule_summary: "السعر يلامس مستوى دعم قريب متكون من قيعان متكررة حديثة مع توقف الهبوط وظهور رفض شرائي نحو الأعلى.",
    entry_rule: "دخول شراء/صعود مباشرة مع ارتداد السعر من الدعم القريب."
  },
  near_resistance_rejection: {
    book: "Walter Peters & Alex Nekritin — Naked Forex (Near S&R Zones)",
    author: "Walter Peters / Naked Forex",
    pattern_ar: "رفض هبوطي من منطقة مقاومة قريبة (Near Resistance Rejection)",
    rule_summary: "السعر يصطدم بمستوى مقاومة قريب متكون من قمم حديثة مع فشل الاختراق وبدء ضغط البائعين.",
    entry_rule: "دخول بيع/هبوط مباشرة مع رفض السعر من المقاومة القريبة."
  },
  major_support_zone: {
    book: "Edwards & Magee — Technical Analysis of Stock Trends",
    author: "Edwards & Magee",
    pattern_ar: "ارتداد من منطقة دعم رئيسية بعيدة (Major Far Support Zone)",
    rule_summary: "وصول السعر إلى أرضية دعم تاريخية رئيسية تكرر الارتداد منها عبر الشارت، مما يفعّل طلبات شراء مؤسسية قوية.",
    entry_rule: "دخول شراء/صعود قوي مستهدفاً أقرب مقاومة علوية."
  },
  major_resistance_zone: {
    book: "Edwards & Magee — Technical Analysis of Stock Trends",
    author: "Edwards & Magee",
    pattern_ar: "رفض من منطقة مقاومة رئيسية بعيدة (Major Far Resistance Zone)",
    rule_summary: "وصول السعر إلى سقف مقاومة تاريخي رئيسي، حيث تتجمع أوامر البيع وجني الأرباح للهبوط.",
    entry_rule: "دخول بيع/هبوط قوي مستهدفاً أقرب دعم سفلي."
  },
  polarity_flip_support: {
    book: "John J. Murphy & The Truth About Support and Resistance",
    author: "John J. Murphy",
    pattern_ar: "تبادل أدوار: مقاومة مكسورة تحولت لدعم (Polarity Flip Support)",
    rule_summary: "اخترق السعر مقاومة سابقة ثم عاد لاختبارها كدعم جديد ثابت (S/R Flip)، وهي من أقوى نقاط الصعود في التحليل الكلاسيكي.",
    entry_rule: "دخول شراء/صعود مع ثبات الإغلاق فوق المقاومة المتحولة لدعم."
  },
  polarity_flip_resistance: {
    book: "John J. Murphy & The Truth About Support and Resistance",
    author: "John J. Murphy",
    pattern_ar: "تبادل أدوار: دعم مكسور تحول لمقاومة (Polarity Flip Resistance)",
    rule_summary: "كسر السعر دعماً سابقاً للأسفل ثم عاد لإعادة اختباره كمقاومة جديدة ترفض الصعود.",
    entry_rule: "دخول بيع/هبوط مع الرفض من الدعم المتحول لمقاومة."
  },
  ascending_trendline_bounce: {
    book: "Martin J. Pring — Technical Analysis Explained (Trendlines)",
    author: "Martin J. Pring",
    pattern_ar: "ارتداد صاعد من خط الاتجاه الصاعد (Ascending Trendline Bounce)",
    rule_summary: "السعر يحترم خط الاتجاه الصاعد المرسوم على القيعان المتصاعدة ويرتد منه صعوداً مع استمرار الاتجاه.",
    entry_rule: "دخول شراء/صعود فور ملامسة خط الاتجاه الصاعد والارتداد منه."
  },
  descending_trendline_rejection: {
    book: "Martin J. Pring — Technical Analysis Explained (Trendlines)",
    author: "Martin J. Pring",
    pattern_ar: "رفض بيعي من خط الاتجاه الهابط (Descending Trendline Rejection)",
    rule_summary: "السعر يحترم خط الاتجاه الهابط المرسوم على القمم المتناقصة ويرتد منه هبوطاً مع سيطرة البائعين.",
    entry_rule: "دخول بيع/هبوط فور ملامسة خط الاتجاه الهابط والارتداد منه."
  },
  trendline_breakout_bull: {
    book: "Edwards & Magee & Thomas Bulkowski — Chart Patterns & Breakouts",
    author: "Edwards & Magee / Bulkowski",
    pattern_ar: "اختراق صاعد لخط الاتجاه الهابط أو المقاومة (Bullish Breakout)",
    rule_summary: "نجح السعر في اختراق سقف المقاومة القريبة أو خط الاتجاه الهابط بإغلاق واضح، مما يفتح موجة صعود نحو المقاومة البعيدة.",
    entry_rule: "دخول شراء/صعود مع زخم الاختراق نحو الهدف العلوي التالي."
  },
  trendline_breakout_bear: {
    book: "Edwards & Magee & Thomas Bulkowski — Chart Patterns & Breakouts",
    author: "Edwards & Magee / Bulkowski",
    pattern_ar: "كسر هابط لخط الاتجاه الصاعد أو الدعم (Bearish Breakdown)",
    rule_summary: "كسر السعر أرضية الدعم القريب أو خط الاتجاه الصاعد بإغلاق واضح، مما يطلق موجة هبوط نحو الدعم البعيد.",
    entry_rule: "دخول بيع/هبوط مع زخم الكسر نحو الدعم السفلي التالي."
  },
  late_entry_wait: {
    book: "Bob Volman (Price Action) & Sam Seiden (Supply/Demand) & Mark Douglas",
    author: "Bob Volman / Sam Seiden",
    pattern_ar: "حظر الدخول المتأخر — السعر استنفد المسافة (Late Entry Guard)",
    rule_summary: "العقل الاحترافي يرفض ملاحقة السعر بعد تحركه بعيداً عن الدعم/المقاومة أو بعد 4+ شموع متتالية.",
    entry_rule: "انتظار (WAIT): لا تطارد السعر متأخراً؛ انتظر تصحيحاً لمنطقة قريبة أو كسراً واضحاً."
  },
  fakeout_reversal_up: {
    book: "Lance Beggs (YTC) & Al Brooks (Reversals) & Wyckoff Spring",
    author: "Lance Beggs / Al Brooks",
    pattern_ar: "كسر كاذب للدعم وارتداد صاعد (Fakeout Trap Reversal CALL)",
    rule_summary: "كسر السعر الدعم بشكل وهمي مع ذيل رفض سفلي أو استنزاف بيعي ثم ارتد، وهي مصيدة سيولة تدعم الصعود.",
    entry_rule: "دخول صعود/شراء (CALL/BUY) عكس الكسر الكاذب."
  },
  fakeout_reversal_down: {
    book: "Lance Beggs (YTC) & Al Brooks (Reversals) & Wyckoff UTAD",
    author: "Lance Beggs / Al Brooks",
    pattern_ar: "اختراق كاذب للمقاومة وارتداد هابط (Fakeout Trap Reversal PUT)",
    rule_summary: "اخترق السعر المقاومة بشكل وهمي مع ذيل رفض علوي أو استنزاف شرائي ثم عاد، وهي مصيدة تدعم الهبوط.",
    entry_rule: "دخول هبوط/بيع (PUT/SELL) عكس الاختراق الكاذب."
  }
};

function rgbToHsvOpenCV(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : (d / max) * 255;
  const v = max * 255;
  return [h / 2, s, v];
}

function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const idx = Math.min(s.length - 1, Math.max(0, Math.floor((p / 100) * (s.length - 1))));
  return s[idx];
}

function analyzePixelBufferSR(rgbaData, w, h, mode = "binary") {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();

  if (w < 100 || h < 80) {
    return { is_valid_chart: false, signal: "WAIT", confidence: 0, reason: "أبعاد الصورة صغيرة جداً." };
  }

  // 1. Segment vivid green & red candle pixels per column and extract bounding strips
  const maxCw = Math.max(12, Math.floor(w * 0.06));
  const rawFragments = [];
  // Build binary masks per pixel for body/wick row-width inspection
  const maskGreen = new Uint8Array(w * h);
  const maskRed = new Uint8Array(w * h);

  // Connected-run scanning per column (fast O(W*H))
  for (let x = 0; x < w; x++) {
    let gRunStart = -1, rRunStart = -1;
    for (let y = 0; y <= h; y++) {
      let isG = false, isR = false;
      if (y < h) {
        const idx = (y * w + x) * 4;
        const [hv, sv, vv] = rgbToHsvOpenCV(rgbaData[idx], rgbaData[idx + 1], rgbaData[idx + 2]);
        if (sv >= 70 && vv >= 60) {
          if (hv >= 35 && hv <= 85) { isG = true; maskGreen[y * w + x] = 1; }
          else if (hv <= 14 || hv >= 166) { isR = true; maskRed[y * w + x] = 1; }
        }
      }
      if (isG && gRunStart === -1) gRunStart = y;
      else if (!isG && gRunStart !== -1) {
        const ch = y - gRunStart;
        if (ch >= 6 && ch <= h * 0.80) rawFragments.push({ type: "GREEN", x, y: gRunStart, cw: 1, ch });
        gRunStart = -1;
      }
      if (isR && rRunStart === -1) rRunStart = y;
      else if (!isR && rRunStart !== -1) {
        const ch = y - rRunStart;
        if (ch >= 6 && ch <= h * 0.80) rawFragments.push({ type: "RED", x, y: rRunStart, cw: 1, ch });
        rRunStart = -1;
      }
    }
  }

  if (rawFragments.length < 15) {
    return { is_valid_chart: false, signal: "WAIT", confidence: 0, reason: "الصورة لا تحتوي على عدد كافٍ من الشموع اليابانية لرسم الدعوم والمقاومات." };
  }

  // Merge adjacent x-columns into candlestick boxes (matching Python merge_tol)
  rawFragments.sort((a, b) => a.x - b.x);
  const mergeTol = 5;
  const merged = [];
  for (const f of rawFragments) {
    const last = merged[merged.length - 1];
    if (last && Math.abs((f.x + f.cw / 2) - (last.x + last.cw / 2)) <= mergeTol) {
      const minY = Math.min(f.y, last.y);
      const maxY = Math.max(f.y + f.ch, last.y + last.ch);
      const minX = Math.min(f.x, last.x);
      const maxX = Math.max(f.x + f.cw, last.x + last.cw);
      if ((maxX - minX) <= maxCw) {
        last.x = minX; last.y = minY; last.cw = maxX - minX; last.ch = maxY - minY;
        if (f.type === "GREEN") last.gScore += f.ch; else last.rScore += f.ch;
        last.type = last.gScore >= last.rScore ? "GREEN" : "RED";
        continue;
      }
    }
    merged.push({ type: f.type, x: f.x, y: f.y, cw: f.cw, ch: f.ch, gScore: f.type === "GREEN" ? f.ch : 0, rScore: f.type === "RED" ? f.ch : 0 });
  }

  // Filter out 1px noise fragments and isolate true candle anatomy (body vs wicks)
  const candlesAll = [];
  for (const box of merged) {
    if (box.cw < 2 || box.ch < 6) continue;
    const mask = box.type === "GREEN" ? maskGreen : maskRed;
    const rowCounts = new Array(box.ch).fill(0);
    let maxRowW = 0;
    for (let ry = 0; ry < box.ch; ry++) {
      let cnt = 0;
      const py = box.y + ry;
      for (let rx = 0; rx < box.cw; rx++) {
        if (mask[py * w + (box.x + rx)]) cnt++;
      }
      rowCounts[ry] = cnt;
      if (cnt > maxRowW) maxRowW = cnt;
    }
    const thresh = Math.max(2, Math.floor(maxRowW * 0.55));
    let bTopRel = -1, bBotRel = -1;
    for (let ry = 0; ry < box.ch; ry++) {
      if (rowCounts[ry] >= thresh) {
        if (bTopRel === -1) bTopRel = ry;
        bBotRel = ry;
      }
    }
    if (bTopRel === -1) { bTopRel = Math.floor(box.ch * 0.25); bBotRel = Math.floor(box.ch * 0.75); }
    const highY = box.y, lowY = box.y + box.ch;
    const bodyTopY = box.y + bTopRel, bodyBotY = box.y + bBotRel;
    candlesAll.push({
      type: box.type,
      x: box.x,
      centerX: box.x + Math.floor(box.cw / 2),
      width: box.cw,
      highY,
      lowY,
      openY: box.type === "GREEN" ? bodyBotY : bodyTopY,
      closeY: box.type === "GREEN" ? bodyTopY : bodyBotY,
      bodyTopY,
      bodyBotY,
      bodyH: Math.max(1, bodyBotY - bodyTopY),
      upperWick: Math.max(0, bodyTopY - highY),
      lowerWick: Math.max(0, lowY - bodyBotY),
      totalH: Math.max(1, box.ch)
    });
  }

  if (candlesAll.length < 10) {
    return { is_valid_chart: false, signal: "WAIT", confidence: 0, reason: "الصورة لا تحتوي على شموع يابانية واضحة." };
  }

  // Isolate longest contiguous candle chain
  const maxGap = Math.max(35, Math.floor(w * 0.055));
  const chains = [];
  let curr = [candlesAll[0]];
  for (let i = 1; i < candlesAll.length; i++) {
    if ((candlesAll[i].centerX - candlesAll[i - 1].centerX) <= maxGap) curr.push(candlesAll[i]);
    else { chains.push(curr); curr = [candlesAll[i]]; }
  }
  chains.push(curr);
  const candles = chains.reduce((a, b) => (b.length > a.length ? b : a), []);
  const numCandles = candles.length;
  if (numCandles < 10) return { is_valid_chart: false, signal: "WAIT", confidence: 0, reason: "التكوينات اللونية لا تشكل سلسلة شموع متصلة." };

  const greens = candles.filter(c => c.type === "GREEN").length;
  const reds = candles.filter(c => c.type === "RED").length;
  if (greens < 2 || reds < 2) return { is_valid_chart: false, signal: "WAIT", confidence: 0, reason: "الصورة لا تحتوي على توازن طبيعي للشموع الصاعدة والهابطة." };

  const spanRatio = (candles[numCandles - 1].centerX - candles[0].centerX) / w;
  if (spanRatio < 0.24) return { is_valid_chart: false, signal: "WAIT", confidence: 0, reason: "العناصر متجمعة في مساحة ضيقة ولا تشكل شارت تداول." };

  const atrPx = Math.max(8.0, median(candles.map(c => c.totalH)));

  // 2. Swing Pivots + Major & Near S&R
  const cLast = candles[numCandles - 1];
  const cPrev = candles[numCandles - 2];
  const currY = cLast.closeY;
  const prior = candles.slice(0, -1);

  const pivHighs = [], pivLows = [];
  const k = prior.length >= 16 ? 2 : 1;
  for (let i = k; i < prior.length - k; i++) {
    let isH = true, isL = true;
    for (let j = 1; j <= k; j++) {
      if (prior[i].highY > prior[i - j].highY || prior[i].highY > prior[i + j].highY) isH = false;
      if (prior[i].lowY < prior[i - j].lowY || prior[i].lowY < prior[i + j].lowY) isL = false;
    }
    if (isH) pivHighs.push({ i, x: prior[i].centerX, y: prior[i].highY });
    if (isL) pivLows.push({ i, x: prior[i].centerX, y: prior[i].lowY });
  }
  if (!pivHighs.length) {
    let bestI = 0; for (let i = 1; i < prior.length; i++) if (prior[i].highY < prior[bestI].highY) bestI = i;
    pivHighs.push({ i: bestI, x: prior[bestI].centerX, y: prior[bestI].highY });
  }
  if (!pivLows.length) {
    let bestI = 0; for (let i = 1; i < prior.length; i++) if (prior[i].lowY > prior[bestI].lowY) bestI = i;
    pivLows.push({ i: bestI, x: prior[bestI].centerX, y: prior[bestI].lowY });
  }

  const histSlice = numCandles > 14 ? candles.slice(0, -4) : prior;
  const majorResY = Math.round(percentile(histSlice.map(c => c.highY), 4));
  const majorSupY = Math.round(percentile(histSlice.map(c => c.lowY), 96));

  const recentStart = Math.max(0, numCandles - Math.max(18, Math.floor(numCandles / 2)));
  const recentCandles = candles.slice(recentStart, -1);
  const recPh = pivHighs.filter(p => p.i >= recentStart).map(p => p.y);
  const recPl = pivLows.filter(p => p.i >= recentStart).map(p => p.y);
  if (!recPh.length && recentCandles.length) recPh.push(Math.min(...recentCandles.map(c => c.highY)));
  if (!recPl.length && recentCandles.length) recPl.push(Math.max(...recentCandles.map(c => c.lowY)));

  const allResCand = [...new Set([...pivHighs.map(p => p.y), ...recPh, majorResY])];
  const allSupCand = [...new Set([...pivLows.map(p => p.y), ...recPl, majorSupY])];

  const resAbove = allResCand.filter(ry => ry <= currY + atrPx * 0.35);
  const supBelow = allSupCand.filter(sy => sy >= currY - atrPx * 0.35);
  let nearResY = resAbove.length ? Math.max(...resAbove) : Math.min(majorResY, cLast.highY);
  let nearSupY = supBelow.length ? Math.min(...supBelow) : Math.max(majorSupY, cLast.lowY);

  if (Math.abs(nearResY - nearSupY) < atrPx * 0.6) {
    nearResY = Math.min(nearResY, Math.round(currY - atrPx * 0.8));
    nearSupY = Math.max(nearSupY, Math.round(currY + atrPx * 0.8));
  }

  // 3. Fit Objective Trendlines
  function fitTL(pivots, isAsc) {
    if (pivots.length < 2) return null;
    const xNow = cLast.centerX;
    const tol = Math.max(6.0, atrPx * 0.45);
    let best = null, bestSc = -1e9;
    for (let a = 0; a < pivots.length; a++) {
      for (let b = a + 1; b < pivots.length; b++) {
        if (pivots[b].x - pivots[a].x < 35) continue;
        const slope = (pivots[b].y - pivots[a].y) / (pivots[b].x - pivots[a].x);
        if (isAsc && slope >= -0.02) continue;
        if (!isAsc && slope <= 0.02) continue;
        let touches = 0, viol = 0;
        for (let m = pivots[a].i; m < numCandles; m++) {
          const yl = pivots[a].y + slope * (candles[m].centerX - pivots[a].x);
          if (isAsc) {
            if (Math.abs(candles[m].lowY - yl) <= tol) touches++;
            if (candles[m].bodyBotY > yl + tol * 1.2) viol++;
          } else {
            if (Math.abs(candles[m].highY - yl) <= tol) touches++;
            if (candles[m].bodyTopY < yl - tol * 1.2) viol++;
          }
        }
        const yNow = pivots[a].y + slope * (xNow - pivots[a].x);
        if (yNow < 5 || yNow > cLast.lowY + 150) continue;
        const sc = touches * 12.0 + (pivots[b].i / numCandles) * 6.0 - viol * 5.0;
        if (sc > bestSc && touches >= 2) {
          bestSc = sc;
          best = { x1: pivots[a].x, y1: Math.round(pivots[a].y), x2: xNow, y2: Math.round(yNow), yNow: Math.round(yNow), touches, slope };
        }
      }
    }
    return best;
  }

  const ascTL = fitTL(pivLows, true);
  const descTL = fitTL(pivHighs, false);

  // 4. v9.0 Pro Trader Mind: Consecutive Exhaustion + Fakeout Trap Detector + S&R Scoring
  let consecGreen = 0, consecRed = 0;
  for (let i = numCandles - 1; i >= 0; i--) {
    if (candles[i].type === "GREEN") { if (consecRed > 0) break; consecGreen++; }
    else { if (consecGreen > 0) break; consecRed++; }
  }

  let bull = 0, bear = 0, setupKey = null;
  const distNearSup = (nearSupY - currY) / atrPx;
  const distNearRes = (currY - nearResY) / atrPx;

  const isStrongBear = (cLast.type === "RED" && cLast.bodyH >= atrPx * 0.35) || (cLast.upperWick >= Math.max(5, cLast.bodyH * 1.3));
  const isStrongBull = (cLast.type === "GREEN" && cLast.bodyH >= atrPx * 0.35) || (cLast.lowerWick >= Math.max(5, cLast.bodyH * 1.3));

  const pokedAboveRes = cLast.highY < majorResY - 2;
  const pokedBelowSup = cLast.lowY > majorSupY + 2;

  if (pokedAboveRes && (cLast.upperWick >= cLast.bodyH * 0.85 || cLast.type === "RED" || consecGreen >= 4)) {
    // False breakout above resistance (UTAD / Fakeout) -> Reversal PUT!
    bear += 48; setupKey = "fakeout_reversal_down";
  } else if (pokedBelowSup && (cLast.lowerWick >= cLast.bodyH * 0.85 || cLast.type === "GREEN" || consecRed >= 4)) {
    // False breakdown below support (Spring / Fakeout) -> Reversal CALL!
    bull += 48; setupKey = "fakeout_reversal_up";
  } else if (cLast.closeY < majorResY - atrPx * 0.30 && cLast.type === "GREEN" && cLast.upperWick < cLast.bodyH * 0.65 && consecGreen <= 3) {
    // Clean, fresh, strong close breakout above resistance
    bull += 46; setupKey = "trendline_breakout_bull";
  } else if (cLast.closeY > majorSupY + atrPx * 0.30 && cLast.type === "RED" && cLast.lowerWick < cLast.bodyH * 0.65 && consecRed <= 3) {
    // Clean, fresh, strong close breakdown below support
    bear += 46; setupKey = "trendline_breakout_bear";
  } else {
    if (cLast.lowY >= majorSupY - atrPx * 0.75 && cLast.closeY <= majorSupY + atrPx * 0.25 && isStrongBull) {
      bull += 42; setupKey = "major_support_zone";
    }
    if (cLast.highY <= majorResY + atrPx * 0.75 && cLast.closeY >= majorResY - atrPx * 0.25 && isStrongBear) {
      bear += 42; setupKey = "major_resistance_zone";
    }
  }

  if (Math.abs(distNearSup) <= 0.9 && cLast.closeY <= nearSupY + atrPx * 0.25 && isStrongBull) {
    bull += 34; if (!setupKey) setupKey = "near_support_bounce";
  }
  if (Math.abs(distNearRes) <= 0.9 && cLast.closeY >= nearResY - atrPx * 0.25 && isStrongBear) {
    bear += 34; if (!setupKey) setupKey = "near_resistance_rejection";
  }

  const brokenResFlips = allResCand.filter(ry => ry > currY && Math.abs(ry - currY) <= atrPx * 1.4);
  const brokenSupFlips = allSupCand.filter(sy => sy < currY && Math.abs(currY - sy) <= atrPx * 1.4);
  if (brokenResFlips.length && cLast.type === "GREEN" && cLast.closeY < cPrev.closeY) {
    bull += 30; if (!setupKey) setupKey = "polarity_flip_support";
  }
  if (brokenSupFlips.length && cLast.type === "RED" && cLast.closeY > cPrev.closeY) {
    bear += 30; if (!setupKey) setupKey = "polarity_flip_resistance";
  }

  if (ascTL) {
    const tly = ascTL.yNow;
    if (cLast.closeY <= tly + atrPx * 0.4 && Math.abs(cLast.lowY - tly) <= atrPx * 1.1) {
      bull += 36; if (!setupKey) setupKey = "ascending_trendline_bounce";
    } else if (cLast.closeY > tly + atrPx * 0.6 && cLast.type === "RED") {
      bear += 34; if (!setupKey) setupKey = "trendline_breakout_bear";
    } else if (ascTL.slope < -0.04 && cLast.closeY < tly) {
      bull += 26;
    }
  }
  if (descTL) {
    const tly = descTL.yNow;
    if (cLast.closeY >= tly - atrPx * 0.4 && Math.abs(cLast.highY - tly) <= atrPx * 1.1) {
      bear += 36; if (!setupKey) setupKey = "descending_trendline_rejection";
    } else if (cLast.closeY < tly - atrPx * 0.6 && cLast.type === "GREEN") {
      bull += 34; if (!setupKey) setupKey = "trendline_breakout_bull";
    } else if (descTL.slope > 0.04 && cLast.closeY > tly) {
      bear += 26;
    }
  }

  if (cLast.type === "GREEN" && cLast.closeY < cPrev.closeY - 1) {
    bull += 20;
    if (cLast.closeY <= majorResY + atrPx * 0.25) { bull += 14; if (!setupKey) setupKey = "trendline_breakout_bull"; }
  } else if (cLast.type === "RED" && cLast.closeY > cPrev.closeY + 1) {
    bear += 20;
    if (cLast.closeY >= majorSupY - atrPx * 0.25) { bear += 14; if (!setupKey) setupKey = "trendline_breakout_bear"; }
  }

  const recent6 = candles.slice(-Math.min(6, numCandles));
  const net6 = recent6[0].openY - cLast.closeY;
  if (net6 > atrPx * 0.35) bull += 14;
  else if (net6 < -atrPx * 0.35) bear += 14;

  const margin = Math.abs(bull - bear);
  let signal = "WAIT", confidence = 62, reason = "";

  // Pro Human Trader Brain: Anti-Late-Entry & Room-to-Move Filter (Bob Volman / Sam Seiden)
  const roomUp = (currY - nearResY) / atrPx;     // positive = space below near resistance
  const roomDown = (nearSupY - currY) / atrPx;   // positive = space above near support
  const isBreakoutUp = cLast.closeY < majorResY - atrPx * 0.30;
  const isBreakdownDown = cLast.closeY > majorSupY + atrPx * 0.30;
  const isExhaustedSpike = cLast.totalH > atrPx * 2.6;

  if (margin < 10.0) {
    signal = "WAIT";
    confidence = 62;
    setupKey = "late_entry_wait";
    reason = "السعر في منتصف المسافة بين الدعم والمقاومة القريبة مع تساوي القوى؛ يُفضل انتظار ملامسة أحد الخطين.";
  } else if (bull >= bear) {
    if (consecGreen >= 4 && setupKey !== "fakeout_reversal_up" && setupKey !== "major_support_zone") {
      signal = "WAIT";
      confidence = 64;
      setupKey = "late_entry_wait";
      reason = `دخول شراء متأخر: ظهرت ${consecGreen} شموع صاعدة متتالية مما يزيد احتمال التصحيح. انتظر ارتداداً من دعم قريب.`;
    } else if (!isBreakoutUp && ((roomUp >= 0 && roomUp < 0.42 && !isStrongBull) || (isExhaustedSpike && roomUp < 0.6))) {
      signal = "WAIT";
      confidence = 64;
      setupKey = "late_entry_wait";
      reason = "دخول شراء متأخر: السعر استنفد حركته واقترب جداً من سقف المقاومة القريبة دون اختراق. انتظر تصحيحاً أو اختراقاً.";
    } else {
      signal = mode === "forex" ? "BUY" : "CALL";
      confidence = Math.min(96, Math.max(78, 76 + Math.round(margin * 0.40)));
      if (!setupKey) setupKey = "near_support_bounce";
      reason = `رصدت المنظومة ${numCandles} شمعة وحددت الدعم القريب (${nearSupY}px) والدعم البعيد (${majorSupY}px)${ascTL ? " مع دعم خط الاتجاه الصاعد" : ""}. التوقيت مناسب نحو المقاومة التالية.`;
    }
  } else {
    if (consecRed >= 4 && setupKey !== "fakeout_reversal_down" && setupKey !== "major_resistance_zone") {
      signal = "WAIT";
      confidence = 64;
      setupKey = "late_entry_wait";
      reason = `دخول بيع متأخر: ظهرت ${consecRed} شموع هابطة متتالية مما يزيد احتمال الارتداد. انتظر اختبار مقاومة قريبة.`;
    } else if (!isBreakdownDown && ((roomDown >= 0 && roomDown < 0.42 && !isStrongBear) || (isExhaustedSpike && roomDown < 0.6))) {
      signal = "WAIT";
      confidence = 64;
      setupKey = "late_entry_wait";
      reason = "دخول بيع متأخر: السعر استنفد هبوطه واقترب جداً من أرضية الدعم القريب دون كسر. انتظر ارتداداً أو كسراً.";
    } else {
      signal = mode === "forex" ? "SELL" : "PUT";
      confidence = Math.min(96, Math.max(78, 76 + Math.round(margin * 0.40)));
      if (!setupKey) setupKey = "near_resistance_rejection";
      reason = `رصدت المنظومة ${numCandles} شمعة وحددت المقاومة القريبة (${nearResY}px) والمقاومة البعيدة (${majorResY}px)${descTL ? " مع ضغط خط الاتجاه الهابط" : ""}. التوقيت مناسب نحو الدعم التالي.`;
    }
  }

  const rule = SR_TRENDLINE_RULES[setupKey] || SR_TRENDLINE_RULES.near_support_bounce;
  const slPx = Math.max(atrPx * 1.1, Math.abs((signal === "CALL" || signal === "BUY" ? nearSupY : nearResY) - currY) + atrPx * 0.5);
  const slMult = Math.min(2.5, Math.max(1.1, slPx / atrPx));
  const slPips = Number(Math.min(36.0, Math.max(10.0, (atrPx / Math.max(100, h)) * 420.0 * slMult)).toFixed(1));

  const elapsed = Number((((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0) / 1000).toFixed(3));

  return {
    is_valid_chart: true,
    mode,
    signal,
    confidence,
    candles_count: numCandles,
    pattern_detected: rule.pattern_ar,
    book_citation: rule.book,
    book_rule: rule.rule_summary,
    entry_rule: rule.entry_rule,
    reason,
    sl_pips: slPips,
    execution_time_sec: elapsed,
    levels: { w, h, majorResY, majorSupY, nearResY, nearSupY, ascTL, descTL, cLast, atrPx }
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { analyzePixelBufferSR };
}
