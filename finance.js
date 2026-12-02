/**
 * Motor de Cálculo Financiero
 * Presupuesto de Capital: Inversión Neta, Depreciación, Estado de Resultados, Flujo Terminal,
 * Flujos Netos de Efectivo, VAN/VPN, TIR (exacta e interpolación), Índice de Rentabilidad y Método de Pago.
 */
(function (global) {
  'use strict';

  function num(v, fallback) {
    var n = Number(v);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  /**
   * Calcula el ingreso neto por venta de un activo considerando ISR sobre ganancia/pérdida.
   * Si hay pérdida (precio < valor en libros), ISR es negativo (ahorro fiscal) y aumenta el ingreso neto.
   */
  function calcAssetSale(salePrice, bookValue, taxRateDec) {
    var price = num(salePrice);
    var book = num(bookValue);
    var rate = num(taxRateDec);
    if (price === 0 && book === 0) {
      return {
        salePrice: 0,
        bookValue: 0,
        gainLoss: 0,
        taxAmount: 0,
        cashTaxEffect: 0,
        netProceeds: 0
      };
    }
    var gainLoss = price - book;
    var taxAmount = gainLoss * rate; // positivo = impuesto; negativo = ahorro fiscal
    var cashTaxEffect = -taxAmount;  // positivo = entrada efectivo; negativo = salida
    var netProceeds = price - taxAmount;
    return {
      salePrice: price,
      bookValue: book,
      gainLoss: gainLoss,
      taxAmount: taxAmount,
      cashTaxEffect: cashTaxEffect,
      netProceeds: netProceeds
    };
  }

  /**
   * Resuelve los datos del equipo anterior (valor en libros actual, depreciación anual anterior,
   * valor residual anterior y precio de venta efectivo ya sea monto fijo o % del valor en libros).
   */
  function resolveOldAsset(params) {
    var hasReplacement = params.hasReplacement !== false;
    if (!hasReplacement) {
      return {
        hasReplacement: false,
        mode: 'direct',
        origCost: 0,
        origLife: 0,
        origSalvage: 0,
        yearsUsed: 0,
        remainingLife: 0,
        oldAnnualDep: 0,
        accumDep: 0,
        bookValue: 0,
        saleMode: 'amount',
        salePrice: 0,
        salePctOfBook: 0
      };
    }

    var mode = params.oldAssetMode || 'direct'; // 'direct' | 'history'
    var origCost = num(params.oldOrigCost);
    var origLife = Math.max(1, num(params.oldOrigLife, 10));
    var origSalvage = num(params.oldOrigSalvage);
    var yearsUsed = Math.max(0, num(params.oldYearsUsed));
    var oldAnnualDep = 0;
    var accumDep = 0;
    var bookValue = 0;
    var remainingLife = 0;

    if (mode === 'history') {
      oldAnnualDep = (origCost - origSalvage) / origLife;
      var effectiveUsed = Math.min(yearsUsed, origLife);
      accumDep = oldAnnualDep * effectiveUsed;
      bookValue = origCost - accumDep;
      remainingLife = Math.max(0, origLife - yearsUsed);
    } else {
      bookValue = num(params.oldBookValue);
      oldAnnualDep = num(params.oldAnnualDep, 0);
      origSalvage = num(params.oldOrigSalvage, 0);
      remainingLife = num(params.years, 5);
    }

    var saleMode = params.oldSaleMode || 'amount'; // 'amount' | 'pctBook'
    var salePctOfBook = num(params.oldSalePctOfBook, 100);
    var salePrice = saleMode === 'pctBook'
      ? bookValue * (salePctOfBook / 100)
      : num(params.oldSalePrice);

    return {
      hasReplacement: true,
      mode: mode,
      origCost: origCost,
      origLife: origLife,
      origSalvage: origSalvage,
      yearsUsed: yearsUsed,
      remainingLife: remainingLife,
      oldAnnualDep: oldAnnualDep,
      accumDep: accumDep,
      bookValue: bookValue,
      saleMode: saleMode,
      salePrice: salePrice,
      salePctOfBook: salePctOfBook
    };
  }

  /**
   * Calcula la Inversión Neta (Año 0).
   */
  function calcNetInvestment(params) {
    var equipmentCost = num(params.equipmentCost);
    var installationCost = num(params.installationCost);
    var totalAssetCost = equipmentCost + installationCost;
    var workingCapital = num(params.workingCapital);
    var taxRateDec = num(params.taxRate) / 100;

    var oldInfo = resolveOldAsset(params);
    var oldAssetSale = oldInfo.hasReplacement
      ? calcAssetSale(oldInfo.salePrice, oldInfo.bookValue, taxRateDec)
      : calcAssetSale(0, 0, taxRateDec);

    var netInvestment = totalAssetCost + workingCapital - oldAssetSale.netProceeds;

    return {
      equipmentCost: equipmentCost,
      installationCost: installationCost,
      totalAssetCost: totalAssetCost,
      workingCapital: workingCapital,
      hasReplacement: oldInfo.hasReplacement,
      oldInfo: oldInfo,
      oldAssetSale: oldAssetSale,
      netInvestment: netInvestment
    };
  }

  /**
   * Calcula el VAN para una serie de flujos [CF_0, CF_1, ..., CF_N].
   */
  function calcNPV(rateDec, cashFlows) {
    if (!cashFlows || cashFlows.length === 0) return 0;
    var npv = 0;
    for (var t = 0; t < cashFlows.length; t++) {
      var denom = Math.pow(1 + rateDec, t);
      if (!Number.isFinite(denom) || denom === 0) return NaN;
      npv += cashFlows[t] / denom;
    }
    return npv;
  }

  /**
   * Construye una tabla detallada de descuento a una tasa específica (para VAN e interpolación TIR).
   */
  function buildDiscountTable(cashFlows, ratePct) {
    var r = num(ratePct) / 100;
    var rows = [];
    var sumPVFuture = 0;
    var totalPV = 0;
    for (var t = 0; t < cashFlows.length; t++) {
      var factor = t === 0 ? 1 : 1 / Math.pow(1 + r, t);
      var pv = cashFlows[t] * factor;
      if (t >= 1) sumPVFuture += pv;
      totalPV += pv;
      rows.push({
        year: t,
        flow: cashFlows[t],
        factor: factor,
        pv: pv
      });
    }
    return {
      ratePct: num(ratePct),
      rateDec: r,
      rows: rows,
      sumPVFuture: sumPVFuture,
      npv: totalPV
    };
  }

  /**
   * Calcula la TIR exacta por barrido + bisección.
   */
  function calcIRR(cashFlows, referenceRateDec) {
    if (!cashFlows || cashFlows.length < 2) {
      return { irr: null, multipleRoots: false, note: 'Se requieren al menos 2 periodos.' };
    }

    var hasPos = false;
    var hasNeg = false;
    var signChanges = 0;
    var lastSign = 0;

    for (var i = 0; i < cashFlows.length; i++) {
      var cf = cashFlows[i];
      if (cf > 1e-9) {
        hasPos = true;
        if (lastSign === -1) signChanges++;
        lastSign = 1;
      } else if (cf < -1e-9) {
        hasNeg = true;
        if (lastSign === 1) signChanges++;
        lastSign = -1;
      }
    }

    if (!hasPos || !hasNeg) {
      return { irr: null, multipleRoots: false, note: 'Sin cambio de signo en flujos.' };
    }

    var grid = [];
    var r;
    for (r = -0.99; r < -0.5; r += 0.01) grid.push(r);
    for (r = -0.5; r < 1.0; r += 0.005) grid.push(r);
    for (r = 1.0; r < 5.0; r += 0.02) grid.push(r);
    for (r = 5.0; r <= 15.0; r += 0.1) grid.push(r);

    var roots = [];
    var prevR = grid[0];
    var prevV = calcNPV(prevR, cashFlows);

    for (var g = 1; g < grid.length; g++) {
      var currR = grid[g];
      var currV = calcNPV(currR, cashFlows);
      if (!Number.isFinite(prevV) || !Number.isFinite(currV)) {
        prevR = currR;
        prevV = currV;
        continue;
      }
      if (Math.abs(currV) < 1e-7) {
        roots.push(currR);
      } else if ((prevV > 0 && currV < 0) || (prevV < 0 && currV > 0)) {
        var lo = prevR;
        var hi = currR;
        var vLo = prevV;
        for (var iter = 0; iter < 100; iter++) {
          var mid = (lo + hi) / 2;
          var vMid = calcNPV(mid, cashFlows);
          if (Math.abs(vMid) < 1e-9 || Math.abs(hi - lo) < 1e-11) {
            lo = mid;
            hi = mid;
            break;
          }
          if ((vLo > 0 && vMid > 0) || (vLo < 0 && vMid < 0)) {
            lo = mid;
            vLo = vMid;
          } else {
            hi = mid;
          }
        }
        var root = (lo + hi) / 2;
        var isDup = roots.some(function (existing) { return Math.abs(existing - root) < 1e-5; });
        if (!isDup) roots.push(root);
      }
      prevR = currR;
      prevV = currV;
    }

    if (roots.length === 0) {
      return { irr: null, multipleRoots: false, note: 'No converge en el rango (-99% a 1500%).' };
    }

    var ref = Number.isFinite(referenceRateDec) ? referenceRateDec : 0.12;
    roots.sort(function (a, b) {
      return Math.abs(a - ref) - Math.abs(b - ref);
    });

    return {
      irr: roots[0],
      multipleRoots: roots.length > 1 || signChanges > 1,
      allRoots: roots,
      note: roots.length > 1 ? 'Flujos no convencionales: existen múltiples TIR.' : ''
    };
  }

  /**
   * Calcula el análisis de interpolación lineal de TIR con dos tasas de referencia
   * y/o la tasa de costo de capital (soporta casos como Equipos Selectos 12%/27% y Máquinas del Bajío 11%/20% con k=14%).
   */
  function calcIRRInterpolation(cashFlows, discountRatePct, refRate1Pct, refRate2Pct, mode) {
    var k = num(discountRatePct);
    var r1 = refRate1Pct !== '' && refRate1Pct !== null && refRate1Pct !== undefined ? num(refRate1Pct) : null;
    var r2 = refRate2Pct !== '' && refRate2Pct !== null && refRate2Pct !== undefined ? num(refRate2Pct) : null;
    var interpMode = mode || 'both'; // 'both' | 'smartSingle'

    var tK = buildDiscountTable(cashFlows, k);
    var t1 = r1 !== null ? buildDiscountTable(cashFlows, r1) : null;
    var t2 = r2 !== null ? buildDiscountTable(cashFlows, r2) : null;

    var pairLow = null;
    var pairHigh = null;
    var selectedRef = null;
    var explanation = '';
    var tablesToShow = [];

    if (interpMode === 'smartSingle' && t1 && t2) {
      // Ya tenemos VAN(k); elegimos entre r1 y r2 la tasa que tenga signo contrario a VAN(k)
      var wantNegative = tK.npv > 0;
      var t1Opposite = wantNegative ? (t1.npv < 0) : (t1.npv > 0);
      var t2Opposite = wantNegative ? (t2.npv < 0) : (t2.npv > 0);

      if (t2Opposite && !t1Opposite) {
        selectedRef = t2;
        explanation = 'Con el costo de capital (' + k.toFixed(1) + '%) el VAN ya es ' + (tK.npv >= 0 ? 'positivo' : 'negativo') +
          '. Entre ' + r1.toFixed(1) + '% y ' + r2.toFixed(1) + '%, se elige ' + r2.toFixed(1) + '% porque cambia el signo del VAN y permite interpolar con ' + k.toFixed(1) + '%.';
      } else if (t1Opposite && !t2Opposite) {
        selectedRef = t1;
        explanation = 'Con el costo de capital (' + k.toFixed(1) + '%) el VAN ya es ' + (tK.npv >= 0 ? 'positivo' : 'negativo') +
          '. Entre ' + r1.toFixed(1) + '% y ' + r2.toFixed(1) + '%, se elige ' + r1.toFixed(1) + '% porque cambia el signo del VAN y permite interpolar con ' + k.toFixed(1) + '%.';
      } else if (t1Opposite && t2Opposite) {
        selectedRef = Math.abs(t1.npv) <= Math.abs(t2.npv) ? t1 : t2;
        explanation = 'Ambas tasas cambian el signo respecto al costo de capital (' + k.toFixed(1) + '%); se selecciona ' + selectedRef.ratePct.toFixed(1) + '% por ser la más cercana a VAN = 0.';
      } else {
        selectedRef = Math.abs(t1.npv) <= Math.abs(t2.npv) ? t1 : t2;
        explanation = 'Ninguna de las dos tasas cambia el signo respecto al costo de capital (' + k.toFixed(1) + '%); se muestra la más cercana a cero.';
      }
      tablesToShow = [selectedRef];
      if (tK.ratePct <= selectedRef.ratePct) {
        pairLow = tK;
        pairHigh = selectedRef;
      } else {
        pairLow = selectedRef;
        pairHigh = tK;
      }
    } else {
      // Modo 'both': mostrar ambas tablas de referencia e interpolar entre r1 y r2
      if (t1) tablesToShow.push(t1);
      if (t2) tablesToShow.push(t2);
      if (t1 && t2) {
        pairLow = t1.ratePct <= t2.ratePct ? t1 : t2;
        pairHigh = t1.ratePct <= t2.ratePct ? t2 : t1;
        var brackets = (pairLow.npv > 0 && pairHigh.npv < 0) || (pairLow.npv < 0 && pairHigh.npv > 0);
        explanation = brackets
          ? 'Las tasas ' + pairLow.ratePct.toFixed(1) + '% (VAN positivo) y ' + pairHigh.ratePct.toFixed(1) + '% (VAN negativo) encierran el punto VAN = 0.'
          : 'Las dos tasas tienen el mismo signo de VAN; ajuste el rango para encerrar VAN = 0.';
      }
    }

    var interpolatedIRR = null;
    if (pairLow && pairHigh && Math.abs(pairLow.npv - pairHigh.npv) > 1e-9) {
      interpolatedIRR = pairLow.ratePct + (pairHigh.ratePct - pairLow.ratePct) * (pairLow.npv / (pairLow.npv - pairHigh.npv));
    }

    return {
      mode: interpMode,
      kTable: tK,
      ref1Table: t1,
      ref2Table: t2,
      selectedRef: selectedRef,
      tablesToShow: tablesToShow,
      pairLow: pairLow,
      pairHigh: pairHigh,
      interpolatedIRR: interpolatedIRR,
      explanation: explanation
    };
  }

  /**
   * Calcula Periodo de Recuperación (Payback / Método de Pago).
   */
  function calcPayback(values) {
    if (!values || values.length < 2) return null;
    var cum = values[0];
    if (cum >= 0) return 0;

    for (var t = 1; t < values.length; t++) {
      var prevCum = cum;
      cum += values[t];
      if (cum >= 0 && values[t] > 0) {
        return (t - 1) + Math.abs(prevCum) / values[t];
      }
    }
    return null;
  }

  /**
   * Evalúa un vector de flujos completo [CF_0, CF_1, ..., CF_N].
   */
  function evaluateCashFlows(cashFlows, discountRatePct, minPartnerRatePct) {
    var r = num(discountRatePct) / 100;
    var minRate = minPartnerRatePct !== null && minPartnerRatePct !== undefined && minPartnerRatePct !== ''
      ? num(minPartnerRatePct) / 100
      : null;

    var years = cashFlows.length - 1;
    var initialOutflow = -cashFlows[0];
    var discountFactors = [];
    var presentValues = [];
    var cumulativeFlows = [];
    var cumulativePVs = [];

    var sumPVFuture = 0;
    var cumFlow = 0;
    var cumPV = 0;

    for (var t = 0; t <= years; t++) {
      var factor = t === 0 ? 1 : 1 / Math.pow(1 + r, t);
      var pv = cashFlows[t] * factor;
      discountFactors.push(factor);
      presentValues.push(pv);
      if (t >= 1) sumPVFuture += pv;
      cumFlow += cashFlows[t];
      cumPV += pv;
      cumulativeFlows.push(cumFlow);
      cumulativePVs.push(cumPV);
    }

    var npv = cashFlows[0] + sumPVFuture;
    var pi = initialOutflow > 0 ? sumPVFuture / initialOutflow : null;
    var irrResult = calcIRR(cashFlows, r);
    var irr = irrResult.irr;
    var paybackSimple = calcPayback(cashFlows);
    var paybackDiscounted = calcPayback(presentValues);

    var hurdleRate = minRate !== null ? Math.max(r, minRate) : r;
    var meetsNPV = npv > 0;
    var meetsIRR = irr !== null ? irr > r : false;
    var meetsPartnerMin = minRate === null ? true : (irr !== null && irr >= minRate);
    var accepted = meetsNPV && meetsPartnerMin;

    return {
      discountRateDec: r,
      discountRatePct: num(discountRatePct),
      minPartnerRatePct: minRate !== null ? num(minPartnerRatePct) : null,
      hurdleRateDec: hurdleRate,
      netInvestment: initialOutflow,
      cashFlows: cashFlows,
      discountFactors: discountFactors,
      presentValues: presentValues,
      cumulativeFlows: cumulativeFlows,
      cumulativePVs: cumulativePVs,
      sumPVFuture: sumPVFuture,
      npv: npv,
      pi: pi,
      irr: irr,
      irrPct: irr !== null ? irr * 100 : null,
      irrMultipleRoots: irrResult.multipleRoots,
      irrNote: irrResult.note,
      paybackSimple: paybackSimple,
      paybackDiscounted: paybackDiscounted,
      meetsNPV: meetsNPV,
      meetsIRR: meetsIRR,
      meetsPartnerMin: meetsPartnerMin,
      accepted: accepted
    };
  }

  /**
   * Evalúa un conjunto personalizable de tasas para la Tabla 7 (Perfil del VAN).
   */
  function evaluateNPVProfileRates(cashFlows, ratesPctArray) {
    var list = Array.isArray(ratesPctArray) && ratesPctArray.length > 0
      ? ratesPctArray
      : [8, 10, 12, 14, 16, 18];
    return list.map(function (rPct) {
      var rate = num(rPct);
      return {
        ratePct: rate,
        npv: calcNPV(rate / 100, cashFlows)
      };
    });
  }

  /**
   * Evaluación completa de un Proyecto Individual.
   * Soporta:
   * - Equipo anterior por valor en libros directo O calculado desde historial (costo, vida, residual, años uso)
   * - Precio de venta anterior en monto ($) O % del valor en libros
   * - Valor residual / recuperación final en monto ($) O % del costo total del activo
   * - Depreciación nueva O incremental (Dep. nueva − Dep. anterior)
   * - Descuento opcional del valor residual perdido del equipo anterior en Flujo Terminal
   * - 4 modos operativos: 'growth', 'savings' (Ventas + M.O. + M.P.), 'beforeAfter' (Actual vs Nuevo), 'direct'
   * - Tablas de interpolación de TIR con tasas de referencia
   */
  function evaluateSingleProject(config) {
    var years = Math.max(1, Math.min(20, Math.round(num(config.years, 5))));
    var taxRatePct = num(config.taxRate, 30);
    var taxRateDec = taxRatePct / 100;
    var discountRatePct = num(config.discountRate, 12);
    var minPartnerRatePct = config.minPartnerRate !== '' && config.minPartnerRate !== null && config.minPartnerRate !== undefined
      ? num(config.minPartnerRate)
      : null;
    var allowTaxShieldOnLoss = config.allowTaxShieldOnLoss !== false;

    // 1. Inversión Neta (Año 0)
    var inv = calcNetInvestment({
      equipmentCost: config.equipmentCost,
      installationCost: config.installationCost,
      workingCapital: config.workingCapital,
      taxRate: taxRatePct,
      hasReplacement: config.hasReplacement,
      oldAssetMode: config.oldAssetMode,
      oldOrigCost: config.oldOrigCost,
      oldOrigLife: config.oldOrigLife,
      oldOrigSalvage: config.oldOrigSalvage,
      oldYearsUsed: config.oldYearsUsed,
      oldBookValue: config.oldBookValue,
      oldAnnualDep: config.oldAnnualDep,
      oldSaleMode: config.oldSaleMode,
      oldSalePrice: config.oldSalePrice,
      oldSalePctOfBook: config.oldSalePctOfBook,
      years: years
    });

    // 2. Depreciación anual y valor residual / en libros al Año N
    var residualMode = config.residualMode || 'amount'; // 'amount' | 'pctCost'
    var salvageSalePrice = residualMode === 'pctCost'
      ? inv.totalAssetCost * (num(config.residualPctOfCost, 0) / 100)
      : num(config.salvageSalePrice, 0);

    var sameBookAsSalvage = config.sameBookAsSalvage === true;
    var finalBookValue = sameBookAsSalvage
      ? salvageSalePrice
      : num(config.finalBookValue, 0);

    var depBaseNew = inv.totalAssetCost - finalBookValue;
    var newAnnualDepreciation = depBaseNew / years;
    var useIncrementalDep = config.useIncrementalDep === true && inv.hasReplacement && inv.oldInfo.oldAnnualDep > 0;
    var oldAnnualDepUsed = useIncrementalDep ? inv.oldInfo.oldAnnualDep : 0;
    var effectiveAnnualDep = newAnnualDepreciation - oldAnnualDepUsed;

    // 3. Operación (Años 1 a N)
    var opMode = config.opMode || 'growth'; // 'growth' | 'savings' | 'beforeAfter' | 'direct'
    var rows = [];

    var revY1 = num(config.revenueYear1);
    var revGrowth = num(config.revenueGrowth) / 100;
    var varCostPct = num(config.variableCostPct) / 100;
    var fixedY1 = num(config.fixedCostsYear1);
    var fixedGrowth = num(config.fixedCostsGrowth) / 100;

    var savingsRows = Array.isArray(config.savingsRows) ? config.savingsRows : [];
    var directFlows = Array.isArray(config.directFlows) ? config.directFlows : [];

    var salesOld = num(config.salesCurrent);
    var salesNew = num(config.salesProposed);
    var costOld = num(config.costsCurrent);
    var costNew = num(config.costsProposed);

    for (var t = 1; t <= years; t++) {
      var revenue = 0;
      var variableCosts = 0;
      var fixedCosts = 0;
      var salesInc = 0;
      var laborSav = 0;
      var matSav = 0;
      var opBenefit = 0;
      var dep = effectiveAnnualDep;
      var ebit = 0;
      var isr = 0;
      var netIncome = 0;
      var operatingCF = 0;

      if (opMode === 'growth') {
        revenue = revY1 * Math.pow(1 + revGrowth, t - 1);
        variableCosts = revenue * varCostPct;
        fixedCosts = fixedY1 * Math.pow(1 + fixedGrowth, t - 1);
        ebit = revenue - variableCosts - fixedCosts - dep;
        isr = (ebit >= 0 || allowTaxShieldOnLoss) ? ebit * taxRateDec : 0;
        netIncome = ebit - isr;
        operatingCF = netIncome + dep;
      } else if (opMode === 'savings') {
        var sr = savingsRows[t - 1] || {};
        salesInc = num(sr.salesInc);
        laborSav = num(sr.laborSav);
        matSav = num(sr.matSav);
        opBenefit = salesInc + laborSav + matSav;
        ebit = opBenefit - dep;
        isr = (ebit >= 0 || allowTaxShieldOnLoss) ? ebit * taxRateDec : 0;
        netIncome = ebit - isr;
        operatingCF = netIncome + dep;
      } else if (opMode === 'beforeAfter') {
        salesInc = salesNew - salesOld;
        laborSav = costOld - costNew; // ahorro conjunto M.P. + M.O.
        matSav = 0;
        opBenefit = salesInc + laborSav;
        ebit = opBenefit - dep;
        isr = (ebit >= 0 || allowTaxShieldOnLoss) ? ebit * taxRateDec : 0;
        netIncome = ebit - isr;
        operatingCF = netIncome + dep;
      } else {
        // 'direct'
        dep = 0;
        operatingCF = num(directFlows[t - 1]);
      }

      rows.push({
        year: t,
        revenue: revenue,
        variableCosts: variableCosts,
        fixedCosts: fixedCosts,
        salesInc: salesInc,
        laborSav: laborSav,
        matSav: matSav,
        opBenefit: opBenefit,
        depreciation: dep,
        ebit: ebit,
        isr: isr,
        netIncome: netIncome,
        operatingCF: operatingCF,
        terminalCF: 0,
        projectCF: operatingCF
      });
    }

    // 4. Flujo Terminal (Año N)
    var wcRecoveryPct = config.wcRecoveryPct !== undefined ? num(config.wcRecoveryPct, 100) : 100;
    var wcRecovered = inv.workingCapital * (wcRecoveryPct / 100);
    var terminalSale = calcAssetSale(salvageSalePrice, finalBookValue, taxRateDec);
    var deductOldSalvage = config.deductOldSalvage === true && inv.hasReplacement && inv.oldInfo.origSalvage > 0;
    var oldSalvageForgone = deductOldSalvage ? inv.oldInfo.origSalvage : 0;
    var terminalCF = wcRecovered + terminalSale.netProceeds - oldSalvageForgone;

    if (rows.length > 0) {
      rows[rows.length - 1].terminalCF = terminalCF;
      rows[rows.length - 1].projectCF = rows[rows.length - 1].operatingCF + terminalCF;
    }

    // 5. Línea de tiempo de Flujos Netos de Efectivo
    var cashFlows = [-inv.netInvestment];
    for (var i = 0; i < rows.length; i++) {
      cashFlows.push(rows[i].projectCF);
    }

    // 6. Métricas (VAN, TIR, PI, Payback, Decisión)
    var metrics = evaluateCashFlows(cashFlows, discountRatePct, minPartnerRatePct);

    // 7. Perfil del VAN (tasas editables)
    var profileRates = Array.isArray(config.profileRates) && config.profileRates.length > 0
      ? config.profileRates
      : [8, 10, 12, 14, 16, 18];
    var npvProfile = evaluateNPVProfileRates(cashFlows, profileRates);

    // 8. Interpolación de TIR (si se activan tasas de referencia)
    var interpolation = calcIRRInterpolation(
      cashFlows,
      discountRatePct,
      config.interpRate1,
      config.interpRate2,
      config.interpMode
    );

    for (var j = 0; j < rows.length; j++) {
      rows[j].discountFactor = metrics.discountFactors[j + 1];
      rows[j].presentValue = metrics.presentValues[j + 1];
      rows[j].cumulativeFlow = metrics.cumulativeFlows[j + 1];
      rows[j].cumulativePV = metrics.cumulativePVs[j + 1];
    }

    return {
      config: config,
      projectType: config.projectType || (inv.hasReplacement ? 'Reemplazo / Sustitución' : 'Expansión / Nuevo'),
      years: years,
      opMode: opMode,
      taxRatePct: taxRatePct,
      investment: inv,
      depreciation: {
        depBaseNew: depBaseNew,
        finalBookValue: finalBookValue,
        salvageSalePrice: salvageSalePrice,
        residualMode: residualMode,
        newAnnualDep: newAnnualDepreciation,
        useIncrementalDep: useIncrementalDep,
        oldAnnualDep: oldAnnualDepUsed,
        effectiveAnnualDep: effectiveAnnualDep
      },
      terminal: {
        wcRecoveryPct: wcRecoveryPct,
        wcRecovered: wcRecovered,
        sale: terminalSale,
        deductOldSalvage: deductOldSalvage,
        oldSalvageForgone: oldSalvageForgone,
        totalTerminalCF: terminalCF
      },
      rows: rows,
      metrics: metrics,
      npvProfile: npvProfile,
      interpolation: interpolation
    };
  }

  /**
   * Evaluación Comparativa de dos alternativas (A vs B).
   * Soporta modo 'full' (dos proyectos completos evaluados con evaluateSingleProject, p. ej. ALFA SA de CV)
   * y modo 'direct' (inversión neta + flujos incrementales anuales, p. ej. Pelusa vs Dieguito).
   */
  function evaluateComparison(compConfig) {
    var compMode = compConfig.compMode || 'full'; // 'full' | 'direct'
    var years = Math.max(1, Math.min(20, Math.round(num(compConfig.years, 5))));
    var taxRatePct = num(compConfig.taxRate, 48);
    var discountRatePct = num(compConfig.discountRate, 14);
    var minPartnerRatePct = compConfig.minPartnerRate !== '' && compConfig.minPartnerRate !== null && compConfig.minPartnerRate !== undefined
      ? num(compConfig.minPartnerRate)
      : null;

    var evalA, evalB;

    if (compMode === 'full') {
      var cfgA = Object.assign({}, compConfig.optionA, {
        years: years,
        taxRate: taxRatePct,
        discountRate: discountRatePct,
        minPartnerRate: minPartnerRatePct,
        hasReplacement: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.hasReplacement : compConfig.optionA.hasReplacement,
        oldAssetMode: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldAssetMode : compConfig.optionA.oldAssetMode,
        oldOrigCost: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldOrigCost : compConfig.optionA.oldOrigCost,
        oldOrigLife: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldOrigLife : compConfig.optionA.oldOrigLife,
        oldOrigSalvage: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldOrigSalvage : compConfig.optionA.oldOrigSalvage,
        oldYearsUsed: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldYearsUsed : compConfig.optionA.oldYearsUsed,
        oldBookValue: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldBookValue : compConfig.optionA.oldBookValue,
        useIncrementalDep: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.useIncrementalDep : compConfig.optionA.useIncrementalDep,
        deductOldSalvage: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.deductOldSalvage : compConfig.optionA.deductOldSalvage
      });
      var cfgB = Object.assign({}, compConfig.optionB, {
        years: years,
        taxRate: taxRatePct,
        discountRate: discountRatePct,
        minPartnerRate: minPartnerRatePct,
        hasReplacement: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.hasReplacement : compConfig.optionB.hasReplacement,
        oldAssetMode: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldAssetMode : compConfig.optionB.oldAssetMode,
        oldOrigCost: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldOrigCost : compConfig.optionB.oldOrigCost,
        oldOrigLife: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldOrigLife : compConfig.optionB.oldOrigLife,
        oldOrigSalvage: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldOrigSalvage : compConfig.optionB.oldOrigSalvage,
        oldYearsUsed: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldYearsUsed : compConfig.optionB.oldYearsUsed,
        oldBookValue: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.oldBookValue : compConfig.optionB.oldBookValue,
        useIncrementalDep: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.useIncrementalDep : compConfig.optionB.useIncrementalDep,
        deductOldSalvage: compConfig.sharedOldAsset ? compConfig.sharedOldAsset.deductOldSalvage : compConfig.optionB.deductOldSalvage
      });
      evalA = evaluateSingleProject(cfgA);
      evalB = evaluateSingleProject(cfgB);
    } else {
      // Modo directo (Pelusa vs Dieguito)
      function buildDirectOpt(opt) {
        var directFlows = [];
        for (var t = 0; t < years; t++) {
          directFlows.push(num(opt.flows && opt.flows[t] ? opt.flows[t].flow : 0));
        }
        return evaluateSingleProject({
          name: opt.name,
          years: years,
          taxRate: taxRatePct,
          discountRate: discountRatePct,
          minPartnerRate: minPartnerRatePct,
          equipmentCost: opt.equipmentCost,
          installationCost: opt.installationCost || 0,
          workingCapital: opt.workingCapital || 0,
          hasReplacement: true,
          oldAssetMode: 'direct',
          oldSaleMode: 'amount',
          oldSalePrice: opt.oldSalePrice || 0,
          oldBookValue: opt.oldBookValue || 0,
          residualMode: 'amount',
          sameBookAsSalvage: true,
          salvageSalePrice: opt.extraTerminal || 0,
          opMode: 'direct',
          directFlows: directFlows,
          interpRate1: opt.interpRate1,
          interpRate2: opt.interpRate2,
          interpMode: opt.interpMode || 'both'
        });
      }
      evalA = buildDirectOpt(compConfig.optionA);
      evalB = buildDirectOpt(compConfig.optionB);
    }

    var nameA = compConfig.optionA.name || 'Alternativa A';
    var nameB = compConfig.optionB.name || 'Alternativa B';

    // Análisis Incremental (Mayor inversión − Menor inversión)
    var highIsB = evalB.investment.netInvestment >= evalA.investment.netInvestment;
    var highEval = highIsB ? evalB : evalA;
    var lowEval = highIsB ? evalA : evalB;
    var highName = highIsB ? nameB : nameA;
    var lowName = highIsB ? nameA : nameB;

    var incFlows = [];
    for (var t = 0; t <= years; t++) {
      incFlows.push(highEval.metrics.cashFlows[t] - lowEval.metrics.cashFlows[t]);
    }
    var incMetrics = evaluateCashFlows(incFlows, discountRatePct, minPartnerRatePct);

    // Recomendaciones por método (VAN, Método de Pago, TIR)
    var vanWinner = 'NONE';
    if (evalA.metrics.accepted && evalB.metrics.accepted) {
      vanWinner = evalA.metrics.npv >= evalB.metrics.npv ? 'A' : 'B';
    } else if (evalA.metrics.accepted) {
      vanWinner = 'A';
    } else if (evalB.metrics.accepted) {
      vanWinner = 'B';
    }

    var paybackWinner = 'NONE';
    var pbA = evalA.metrics.paybackSimple;
    var pbB = evalB.metrics.paybackSimple;
    if (pbA !== null && pbB !== null) {
      paybackWinner = pbA <= pbB ? 'A' : 'B';
    } else if (pbA !== null) {
      paybackWinner = 'A';
    } else if (pbB !== null) {
      paybackWinner = 'B';
    }

    var recTitle = '';
    var recDetail = '';
    if (vanWinner === 'NONE') {
      recTitle = 'RECHAZAR AMBAS ALTERNATIVAS';
      recDetail = 'Ninguna propuesta genera VAN positivo y cumple el rendimiento mínimo exigido.';
    } else {
      var wEval = vanWinner === 'A' ? evalA : evalB;
      var rEval = vanWinner === 'A' ? evalB : evalA;
      var wName = vanWinner === 'A' ? nameA : nameB;
      var rName = vanWinner === 'A' ? nameB : nameA;
      var diffNpv = wEval.metrics.npv - rEval.metrics.npv;
      recTitle = 'ELEGIR ' + wName.toUpperCase();
      recDetail = 'Por criterio VAN (generación de valor), ' + wName + ' aporta $' + Math.round(diffNpv).toLocaleString('en-US') +
        ' más de VAN que ' + rName + ' (VAN = $' + Math.round(wEval.metrics.npv).toLocaleString('en-US') + ', TIR = ' +
        (wEval.metrics.irrPct !== null ? wEval.metrics.irrPct.toFixed(2) + '%' : 'N/A') + ').';
      if (pbA !== null && pbB !== null) {
        var pbWName = paybackWinner === 'A' ? nameA : nameB;
        var pbWVal = paybackWinner === 'A' ? pbA : pbB;
        recDetail += ' Por método de pago (recuperación), conviene ' + pbWName + ' (' + pbWVal.toFixed(2) + ' años).';
      }
      if (rEval.metrics.accepted && rEval.investment.netInvestment < wEval.investment.netInvestment) {
        recDetail += ' Ambas propuestas se aceptan; si hay restricción de liquidez, considerar ' + rName +
          ' (requiere $' + Math.round(wEval.investment.netInvestment - rEval.investment.netInvestment).toLocaleString('en-US') + ' menos de inversión).';
      }
    }

    return {
      compMode: compMode,
      studyName: compConfig.studyName || 'Estudio Comparativo',
      years: years,
      taxRatePct: taxRatePct,
      discountRatePct: discountRatePct,
      minPartnerRatePct: minPartnerRatePct,
      nameA: nameA,
      nameB: nameB,
      evalA: evalA,
      evalB: evalB,
      incremental: {
        label: highName + ' − ' + lowName,
        highName: highName,
        lowName: lowName,
        flows: incFlows,
        metrics: incMetrics
      },
      recommendation: {
        vanWinner: vanWinner,
        paybackWinner: paybackWinner,
        title: recTitle,
        detail: recDetail
      }
    };
  }

  var api = {
    calcAssetSale: calcAssetSale,
    resolveOldAsset: resolveOldAsset,
    calcNetInvestment: calcNetInvestment,
    calcNPV: calcNPV,
    buildDiscountTable: buildDiscountTable,
    calcIRR: calcIRR,
    calcIRRInterpolation: calcIRRInterpolation,
    calcPayback: calcPayback,
    evaluateCashFlows: evaluateCashFlows,
    evaluateNPVProfileRates: evaluateNPVProfileRates,
    evaluateSingleProject: evaluateSingleProject,
    evaluateComparison: evaluateComparison
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.FinanceEngine = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
