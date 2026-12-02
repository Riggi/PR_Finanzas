/**
 * Controlador de interfaz — Hoja de Presupuesto de Capital (Workbench Split-Pane)
 */
(function () {
  'use strict';

  var F = window.FinanceEngine;

  // =========================================================================
  // Casos Precargados (Presets)
  // =========================================================================
  var PRESET_BAJIO = {
    name: 'Empresa A: Manufacturas del Bajío',
    projectType: 'Reemplazo / Sustitución',
    years: 5,
    discountRate: 12,
    minPartnerRate: '',
    taxRate: 30,
    allowTaxShieldOnLoss: true,
    equipmentCost: 1200000,
    installationCost: 80000,
    workingCapital: 150000,
    hasReplacement: true,
    oldAssetMode: 'direct',
    oldBookValue: 100000,
    oldOrigCost: 0,
    oldOrigLife: 10,
    oldOrigSalvage: 0,
    oldYearsUsed: 0,
    oldSaleMode: 'amount',
    oldSalePrice: 150000,
    oldSalePctOfBook: 100,
    residualMode: 'amount',
    salvageSalePrice: 250000,
    residualPctOfCost: 0,
    sameBookAsSalvage: false,
    finalBookValue: 180000,
    wcRecoveryPct: 100,
    useIncrementalDep: false,
    deductOldSalvage: false,
    opMode: 'growth',
    revenueYear1: 1200000,
    revenueGrowth: 6,
    variableCostPct: 50,
    fixedCostsYear1: 280000,
    fixedCostsGrowth: 3,
    savingsRows: [
      { salesInc: 0, laborSav: 0, matSav: 0 },
      { salesInc: 0, laborSav: 0, matSav: 0 },
      { salesInc: 0, laborSav: 0, matSav: 0 },
      { salesInc: 0, laborSav: 0, matSav: 0 },
      { salesInc: 0, laborSav: 0, matSav: 0 }
    ],
    salesCurrent: 0, salesProposed: 0, costsCurrent: 0, costsProposed: 0,
    directFlows: [290000, 309320, 329976, 352052, 375641],
    profileRates: [8, 10, 12, 14, 16, 18],
    interpRate1: 12,
    interpRate2: 16,
    interpMode: 'both'
  };

  var PRESET_ALFA_SELECTOS = {
    name: 'ALFA SA de CV · Equipos Selectos SA de CV',
    projectType: 'Reemplazo / Sustitución',
    years: 5,
    discountRate: 14,
    minPartnerRate: '',
    taxRate: 48,
    allowTaxShieldOnLoss: true,
    equipmentCost: 4000000,
    installationCost: 500000,
    workingCapital: 0,
    hasReplacement: true,
    oldAssetMode: 'history',
    oldBookValue: 1675000,
    oldOrigCost: 3100000,
    oldOrigLife: 10,
    oldOrigSalvage: 250000,
    oldYearsUsed: 5,
    oldSaleMode: 'pctBook',
    oldSalePrice: 1340000,
    oldSalePctOfBook: 80,
    residualMode: 'amount',
    salvageSalePrice: 900000,
    residualPctOfCost: 20,
    sameBookAsSalvage: true,
    finalBookValue: 900000,
    wcRecoveryPct: 100,
    useIncrementalDep: true,
    deductOldSalvage: true,
    opMode: 'savings',
    revenueYear1: 0, revenueGrowth: 0, variableCostPct: 0, fixedCostsYear1: 0, fixedCostsGrowth: 0,
    savingsRows: [
      { salesInc: 1000000, laborSav: 350000, matSav: 200000 },
      { salesInc: 1000000, laborSav: 400000, matSav: 250000 },
      { salesInc: 1000000, laborSav: 400000, matSav: 250000 },
      { salesInc: 1000000, laborSav: 400000, matSav: 250000 },
      { salesInc: 1000000, laborSav: 400000, matSav: 250000 }
    ],
    salesCurrent: 7500000, salesProposed: 8600000, costsCurrent: 2500000, costsProposed: 1600000,
    directFlows: [0, 0, 0, 0, 0],
    profileRates: [12, 14, 18, 22, 25, 27, 30],
    interpRate1: 12,
    interpRate2: 27,
    interpMode: 'both'
  };

  var PRESET_ALFA_MAQUINAS = {
    name: 'ALFA SA de CV · Máquinas del Bajío SA',
    projectType: 'Reemplazo / Sustitución',
    years: 5,
    discountRate: 14,
    minPartnerRate: '',
    taxRate: 48,
    allowTaxShieldOnLoss: true,
    equipmentCost: 6200000,
    installationCost: 0,
    workingCapital: 0,
    hasReplacement: true,
    oldAssetMode: 'history',
    oldBookValue: 1675000,
    oldOrigCost: 3100000,
    oldOrigLife: 10,
    oldOrigSalvage: 250000,
    oldYearsUsed: 5,
    oldSaleMode: 'amount',
    oldSalePrice: 1500000,
    oldSalePctOfBook: 80,
    residualMode: 'pctCost',
    salvageSalePrice: 1240000,
    residualPctOfCost: 20,
    sameBookAsSalvage: true,
    finalBookValue: 1240000,
    wcRecoveryPct: 100,
    useIncrementalDep: true,
    deductOldSalvage: true,
    opMode: 'beforeAfter',
    revenueYear1: 0, revenueGrowth: 0, variableCostPct: 0, fixedCostsYear1: 0, fixedCostsGrowth: 0,
    savingsRows: [
      { salesInc: 1100000, laborSav: 900000, matSav: 0 },
      { salesInc: 1100000, laborSav: 900000, matSav: 0 },
      { salesInc: 1100000, laborSav: 900000, matSav: 0 },
      { salesInc: 1100000, laborSav: 900000, matSav: 0 },
      { salesInc: 1100000, laborSav: 900000, matSav: 0 }
    ],
    salesCurrent: 7500000, salesProposed: 8600000, costsCurrent: 2500000, costsProposed: 1600000,
    directFlows: [0, 0, 0, 0, 0],
    profileRates: [11, 14, 16, 18, 20, 22],
    interpRate1: 11,
    interpRate2: 20,
    interpMode: 'smartSingle'
  };

  var PRESET_ALFA_COMP = {
    compMode: 'full',
    studyName: 'ALFA SA de CV · Equipos Selectos vs Máquinas del Bajío',
    years: 5,
    discountRate: 14,
    minPartnerRate: '',
    taxRate: 48,
    sharedOldAsset: {
      hasReplacement: true,
      oldAssetMode: 'history',
      oldOrigCost: 3100000,
      oldOrigLife: 10,
      oldOrigSalvage: 250000,
      oldYearsUsed: 5,
      useIncrementalDep: true,
      deductOldSalvage: true
    },
    optionA: {
      name: 'Equipos Selectos SA de CV',
      equipmentCost: 4000000, installationCost: 500000, workingCapital: 0,
      oldSaleMode: 'pctBook', oldSalePctOfBook: 80, oldSalePrice: 1340000, oldBookValue: 1675000,
      residualMode: 'amount', salvageSalePrice: 900000, residualPctOfCost: 20, sameBookAsSalvage: true,
      extraTerminal: 0, opMode: 'savings',
      savingsRows: [
        { salesInc: 1000000, laborSav: 350000, matSav: 200000 },
        { salesInc: 1000000, laborSav: 400000, matSav: 250000 },
        { salesInc: 1000000, laborSav: 400000, matSav: 250000 },
        { salesInc: 1000000, laborSav: 400000, matSav: 250000 },
        { salesInc: 1000000, laborSav: 400000, matSav: 250000 }
      ],
      salesCurrent: 0, salesProposed: 0, costsCurrent: 0, costsProposed: 0,
      flows: [{ flow: 0 }, { flow: 0 }, { flow: 0 }, { flow: 0 }, { flow: 0 }],
      interpRate1: 12, interpRate2: 27, interpMode: 'both'
    },
    optionB: {
      name: 'Máquinas del Bajío SA',
      equipmentCost: 6200000, installationCost: 0, workingCapital: 0,
      oldSaleMode: 'amount', oldSalePctOfBook: 100, oldSalePrice: 1500000, oldBookValue: 1675000,
      residualMode: 'pctCost', salvageSalePrice: 1240000, residualPctOfCost: 20, sameBookAsSalvage: true,
      extraTerminal: 0, opMode: 'beforeAfter',
      savingsRows: [
        { salesInc: 1100000, laborSav: 900000, matSav: 0 },
        { salesInc: 1100000, laborSav: 900000, matSav: 0 },
        { salesInc: 1100000, laborSav: 900000, matSav: 0 },
        { salesInc: 1100000, laborSav: 900000, matSav: 0 },
        { salesInc: 1100000, laborSav: 900000, matSav: 0 }
      ],
      salesCurrent: 7500000, salesProposed: 8600000, costsCurrent: 2500000, costsProposed: 1600000,
      flows: [{ flow: 0 }, { flow: 0 }, { flow: 0 }, { flow: 0 }, { flow: 0 }],
      interpRate1: 11, interpRate2: 20, interpMode: 'smartSingle'
    }
  };

  var PRESET_PELUSA = {
    compMode: 'direct',
    studyName: 'LA MANO DE DIOS, S.A. · PELUSA o DIEGUITO?',
    years: 7,
    discountRate: 18,
    minPartnerRate: 28,
    taxRate: 30,
    sharedOldAsset: {
      hasReplacement: true, oldAssetMode: 'direct',
      oldOrigCost: 0, oldOrigLife: 10, oldOrigSalvage: 0, oldYearsUsed: 0,
      useIncrementalDep: false, deductOldSalvage: false
    },
    optionA: {
      name: 'Pelusa',
      equipmentCost: 9500000, installationCost: 0, workingCapital: 0,
      oldSaleMode: 'amount', oldSalePrice: 3500000, oldBookValue: 3800000, oldSalePctOfBook: 100,
      residualMode: 'amount', salvageSalePrice: 100000, residualPctOfCost: 0, sameBookAsSalvage: true,
      extraTerminal: 100000, opMode: 'direct', savingsRows: [],
      salesCurrent: 0, salesProposed: 0, costsCurrent: 0, costsProposed: 0,
      flows: [
        { flow: 1892000 }, { flow: 1880800 }, { flow: 2222400 },
        { flow: 2219600 }, { flow: 2216800 }, { flow: 2025000 }, { flow: 2018000 }
      ],
      interpRate1: 25, interpRate2: 30, interpMode: 'both'
    },
    optionB: {
      name: 'Dieguito',
      equipmentCost: 12200000, installationCost: 0, workingCapital: 0,
      oldSaleMode: 'amount', oldSalePrice: 4000000, oldBookValue: 3800000, oldSalePctOfBook: 100,
      residualMode: 'amount', salvageSalePrice: 0, residualPctOfCost: 0, sameBookAsSalvage: true,
      extraTerminal: 0, opMode: 'direct', savingsRows: [],
      salesCurrent: 0, salesProposed: 0, costsCurrent: 0, costsProposed: 0,
      flows: [
        { flow: 2642000 }, { flow: 2651800 }, { flow: 2661600 },
        { flow: 3213200 }, { flow: 3235600 }, { flow: 3258000 }, { flow: 3280400 }
      ],
      interpRate1: 25, interpRate2: 30, interpMode: 'both'
    }
  };

  var state = {
    mode: 'single',
    editSide: 'A',
    single: clone(PRESET_BAJIO),
    compare: clone(PRESET_ALFA_COMP),
    lastSingle: null,
    lastCompare: null
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function el(id) { return document.getElementById(id); }

  // =========================================================================
  // Formateadores
  // =========================================================================
  function fmtAcct(val, zeroAsDash) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    var r = Math.round(val);
    if (r === 0) return zeroAsDash ? '-' : '$0';
    var absStr = Math.abs(r).toLocaleString('en-US');
    return r < 0 ? '($' + absStr + ')' : '$' + absStr;
  }

  function fmtCompact(val) {
    if (!Number.isFinite(val)) return '';
    var sign = val < 0 ? '-' : '';
    var a = Math.abs(val);
    if (a >= 1e6) return sign + '$' + (a / 1e6).toFixed(1) + 'M';
    if (a >= 1e3) return sign + '$' + Math.round(a / 1e3) + 'k';
    return sign + '$' + Math.round(a);
  }

  function fmtPct(val, dec) {
    if (val === null || val === undefined || !Number.isFinite(val)) return 'N/A';
    return val.toFixed(dec !== undefined ? dec : 2) + '%';
  }

  function fmtDec(val, dec) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    return val.toFixed(dec !== undefined ? dec : 2);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // Sincronización de arreglos por años
  // =========================================================================
  function ensureSingleArrays() {
    var n = Math.max(1, Math.min(20, Math.round(Number(state.single.years) || 5)));
    state.single.years = n;
    if (!Array.isArray(state.single.savingsRows)) state.single.savingsRows = [];
    while (state.single.savingsRows.length < n) {
      var last = state.single.savingsRows[state.single.savingsRows.length - 1] || { salesInc: 0, laborSav: 0, matSav: 0 };
      state.single.savingsRows.push({ salesInc: last.salesInc, laborSav: last.laborSav, matSav: last.matSav });
    }
    state.single.savingsRows.length = n;

    if (!Array.isArray(state.single.directFlows)) state.single.directFlows = [];
    while (state.single.directFlows.length < n) {
      var lf = state.single.directFlows[state.single.directFlows.length - 1] || 0;
      state.single.directFlows.push(lf);
    }
    state.single.directFlows.length = n;

    if (!Array.isArray(state.single.profileRates) || state.single.profileRates.length === 0) {
      state.single.profileRates = [8, 10, 12, 14, 16, 18];
    }
  }

  function ensureCompareArrays() {
    var n = Math.max(1, Math.min(20, Math.round(Number(state.compare.years) || 5)));
    state.compare.years = n;
    ['optionA', 'optionB'].forEach(function (k) {
      var opt = state.compare[k];
      if (!Array.isArray(opt.savingsRows)) opt.savingsRows = [];
      while (opt.savingsRows.length < n) {
        var l = opt.savingsRows[opt.savingsRows.length - 1] || { salesInc: 0, laborSav: 0, matSav: 0 };
        opt.savingsRows.push({ salesInc: l.salesInc, laborSav: l.laborSav, matSav: l.matSav });
      }
      opt.savingsRows.length = n;

      if (!Array.isArray(opt.flows)) opt.flows = [];
      while (opt.flows.length < n) {
        var lf = opt.flows[opt.flows.length - 1] || { flow: 0 };
        opt.flows.push({ flow: lf.flow });
      }
      opt.flows.length = n;
    });
  }

  // =========================================================================
  // Poblar formularios (Modo 1: Individual)
  // =========================================================================
  function populateSingleForm() {
    var s = state.single;
    ensureSingleArrays();

    el('sName').value = s.name;
    el('sProjectType').value = s.projectType || 'Reemplazo / Sustitución';
    el('sYears').value = s.years;
    el('sDiscountRate').value = s.discountRate;
    el('sMinPartnerRate').value = s.minPartnerRate === '' || s.minPartnerRate === null ? '' : s.minPartnerRate;
    el('sTaxRate').value = s.taxRate;
    el('sAllowLossTaxShield').checked = s.allowTaxShieldOnLoss !== false;

    el('sEquipCost').value = s.equipmentCost;
    el('sInstallCost').value = s.installationCost;
    el('sWorkingCap').value = s.workingCapital;
    el('sHasReplacement').checked = s.hasReplacement !== false;

    el('sOldAssetMode').value = s.oldAssetMode || 'direct';
    el('sOldBookValue').value = s.oldBookValue || 0;
    el('sOldOrigCost').value = s.oldOrigCost || 0;
    el('sOldOrigSalvage').value = s.oldOrigSalvage || 0;
    el('sOldOrigLife').value = s.oldOrigLife || 10;
    el('sOldYearsUsed').value = s.oldYearsUsed || 0;

    el('sOldSaleMode').value = s.oldSaleMode || 'amount';
    el('sOldSalePrice').value = s.oldSalePrice || 0;
    el('sOldSalePctOfBook').value = s.oldSalePctOfBook || 100;

    el('sResidualMode').value = s.residualMode || 'amount';
    el('sSalvageSalePrice').value = s.salvageSalePrice || 0;
    el('sResidualPctOfCost').value = s.residualPctOfCost || 0;
    el('sSameBookAsSalvage').checked = s.sameBookAsSalvage === true;
    el('sFinalBookValue').value = s.finalBookValue || 0;
    el('sWcRecoveryPct').value = s.wcRecoveryPct !== undefined ? s.wcRecoveryPct : 100;
    el('sUseIncrementalDep').checked = s.useIncrementalDep === true;
    el('sDeductOldSalvage').checked = s.deductOldSalvage === true;

    el('sRevY1').value = s.revenueYear1 || 0;
    el('sRevGrowth').value = s.revenueGrowth || 0;
    el('sVarCostPct').value = s.variableCostPct || 0;
    el('sFixedY1').value = s.fixedCostsYear1 || 0;
    el('sFixedGrowth').value = s.fixedCostsGrowth || 0;

    el('sSalesCurrent').value = s.salesCurrent || 0;
    el('sSalesProposed').value = s.salesProposed || 0;
    el('sCostsCurrent').value = s.costsCurrent || 0;
    el('sCostsProposed').value = s.costsProposed || 0;

    el('sInterpRate1').value = s.interpRate1 !== undefined && s.interpRate1 !== null ? s.interpRate1 : '';
    el('sInterpRate2').value = s.interpRate2 !== undefined && s.interpRate2 !== null ? s.interpRate2 : '';
    el('sInterpMode').value = s.interpMode || 'both';

    syncSingleVisibility();
    setOpModeUI(s.opMode || 'growth');
    renderSingleDynamicInputs();
    renderProfileInputs();
  }

  function syncSingleVisibility() {
    var s = state.single;
    el('replacementFields').classList.toggle('is-disabled', !s.hasReplacement);
    el('oldAssetDirectPane').classList.toggle('is-hidden', s.oldAssetMode === 'history');
    el('oldAssetHistoryPane').classList.toggle('is-hidden', s.oldAssetMode !== 'history');
    el('oldSaleAmountPane').classList.toggle('is-hidden', s.oldSaleMode === 'pctBook');
    el('oldSalePctPane').classList.toggle('is-hidden', s.oldSaleMode !== 'pctBook');
    el('resAmountPane').classList.toggle('is-hidden', s.residualMode === 'pctCost');
    el('resPctPane').classList.toggle('is-hidden', s.residualMode !== 'pctCost');
    el('finalBookPane').classList.toggle('is-hidden', s.sameBookAsSalvage === true);
  }

  function setOpModeUI(opMode) {
    state.single.opMode = opMode;
    document.querySelectorAll('.sb-subtab[data-op-mode]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-op-mode') === opMode);
    });
    el('opPaneGrowth').classList.toggle('is-active', opMode === 'growth');
    el('opPaneSavings').classList.toggle('is-active', opMode === 'savings');
    el('opPaneBeforeAfter').classList.toggle('is-active', opMode === 'beforeAfter');
    el('opPaneDirect').classList.toggle('is-active', opMode === 'direct');
  }

  function renderSingleDynamicInputs() {
    ensureSingleArrays();
    var n = state.single.years;

    var sHtml = '';
    for (var i = 0; i < n; i++) {
      var r = state.single.savingsRows[i];
      sHtml += '<tr>' +
        '<td class="ctr"><strong>' + (i + 1) + '</strong></td>' +
        '<td><input type="number" class="in-cell js-sav-in" data-idx="' + i + '" data-field="salesInc" step="10000" value="' + r.salesInc + '"></td>' +
        '<td><input type="number" class="in-cell js-sav-in" data-idx="' + i + '" data-field="laborSav" step="10000" value="' + r.laborSav + '"></td>' +
        '<td><input type="number" class="in-cell js-sav-in" data-idx="' + i + '" data-field="matSav" step="10000" value="' + r.matSav + '"></td>' +
        '</tr>';
    }
    el('savingsInputBody').innerHTML = sHtml;

    var dHtml = '';
    for (var j = 0; j < n; j++) {
      dHtml += '<tr>' +
        '<td class="ctr"><strong>' + (j + 1) + '</strong></td>' +
        '<td><input type="number" class="in-cell js-dir-in" data-idx="' + j + '" step="1000" value="' + state.single.directFlows[j] + '"></td>' +
        '</tr>';
    }
    el('directFlowsBody').innerHTML = dHtml;
  }

  function renderProfileInputs() {
    var rates = state.single.profileRates;
    var html = '';
    for (var i = 0; i < rates.length; i++) {
      html += '<tr id="profRow_' + i + '">' +
        '<td class="num"><input type="number" class="in-cell js-prof-rate" data-idx="' + i + '" step="0.5" value="' + rates[i] + '" style="width:74px;display:inline-block;"> %</td>' +
        '<td class="num" id="profVan_' + i + '">$0</td>' +
        '<td class="ctr no-print"><button type="button" class="btn btn-xs js-prof-del" data-idx="' + i + '" title="Quitar tasa">×</button></td>' +
        '</tr>';
    }
    el('solTable7Body').innerHTML = html;
  }

  // =========================================================================
  // Recálculo y Render: MODO 1 (INDIVIDUAL)
  // =========================================================================
  function recalcSingle() {
    var res = F.evaluateSingleProject(state.single);
    state.lastSingle = res;

    var inv = res.investment;
    var old = inv.oldInfo;
    var oldS = inv.oldAssetSale;
    var dep = res.depreciation;
    var term = res.terminal;
    var m = res.metrics;
    var n = res.years;

    // Insignias en vivo del panel lateral
    el('badgeS1').textContent = n + 'a · ' + fmtPct(m.discountRatePct, 1);
    el('badgeS2').textContent = fmtCompact(inv.netInvestment);
    el('badgeS3').textContent = fmtCompact(dep.effectiveAnnualDep) + '/a';
    var opLabels = { growth: 'Tasas', savings: 'Ahorros', beforeAfter: 'Actual/Nva', direct: 'Directos' };
    el('badgeS4').textContent = opLabels[res.opMode] || 'Operación';
    var r1v = state.single.interpRate1, r2v = state.single.interpRate2;
    el('badgeS5').textContent = (r1v !== '' && r2v !== '') ? (r1v + '% / ' + r2v + '%') : 'Opcional';

    // Resúmenes en sidebar
    el('oldHistorySummary').textContent = 'Dep. ant: ' + fmtAcct(old.oldAnnualDep) + ' · V. libros: ' + fmtAcct(old.bookValue);
    var sInc = (Number(state.single.salesProposed) || 0) - (Number(state.single.salesCurrent) || 0);
    var cSav = (Number(state.single.costsCurrent) || 0) - (Number(state.single.costsProposed) || 0);
    el('beforeAfterSummary').textContent = '+Ventas: ' + fmtAcct(sInc) + ' · +Ahorro: ' + fmtAcct(cSav) + ' · Total: ' + fmtAcct(sInc + cSav);

    // Cabecera de hoja
    el('solTitle').textContent = state.single.name || 'Proyecto de Inversión';
    el('solMeta').textContent = res.projectType + ' · ' + n + ' años · Costo de capital ' + fmtPct(m.discountRatePct, 1) + ' · ISR ' + fmtPct(res.taxRatePct, 1);

    // Tira tabular de resumen en una fila
    el('sumNetInv').textContent = fmtAcct(inv.netInvestment);
    el('sumVP').textContent = fmtAcct(m.sumPVFuture);
    el('sumNpvHead').textContent = 'VAN (' + fmtPct(m.discountRatePct, 1) + ')';
    var sNpv = el('sumNpv');
    sNpv.textContent = fmtAcct(m.npv);
    sNpv.className = m.npv > 0 ? 'val-pos' : (m.npv < 0 ? 'val-neg' : '');
    el('sumNpvSub').textContent = m.npv > 0 ? 'Genera valor' : 'No genera valor';
    var sIrr = el('sumIrr');
    sIrr.textContent = m.irrPct !== null ? fmtPct(m.irrPct, 2) : 'N/A';
    sIrr.className = m.irrPct !== null ? (m.irrPct >= m.hurdleRateDec * 100 ? 'val-pos' : 'val-neg') : '';
    el('sumIrrSub').textContent = m.irrPct !== null
      ? ('Margen: ' + ((m.irrPct - m.discountRatePct) >= 0 ? '+' : '') + (m.irrPct - m.discountRatePct).toFixed(2) + ' pp')
      : 'Sin raíz';
    el('sumPi').textContent = m.pi !== null ? fmtDec(m.pi, 2) : 'N/A';
    el('sumPayback').textContent = m.paybackSimple !== null ? fmtDec(m.paybackSimple, 2) + ' años' : 'No recup.';
    el('sumPaybackSub').textContent = m.paybackDiscounted !== null ? ('Desc: ' + fmtDec(m.paybackDiscounted, 2) + ' años') : 'Simple';
    var sVer = el('sumVerdict');
    sVer.textContent = m.accepted ? 'ACEPTAR' : 'RECHAZAR';
    sVer.className = m.accepted ? 'is-accept' : 'is-reject';

    // [01] INVERSIÓN NETA (Año 0)
    el('tagType').textContent = res.projectType;
    var t1 = [
      { l: 'Costo del equipo nuevo', v: inv.equipmentCost, src: true },
      { l: '(+) Flete, instalación y puesta en marcha', v: inv.installationCost, src: true },
      { l: '(=) Costo total del activo (base de depreciación)', v: inv.totalAssetCost, cls: 'g-sub' },
      { l: '(+) Capital de trabajo inicial', v: inv.workingCapital, src: true }
    ];
    if (inv.hasReplacement) {
      if (old.mode === 'history') {
        t1.push({ l: 'Cálculo equipo anterior: ' + fmtAcct(old.origCost) + ' − (' + old.yearsUsed + ' años × ' + fmtAcct(old.oldAnnualDep) + ')', v: old.bookValue, cls: 'g-muted' });
      }
      t1.push({
        l: old.saleMode === 'pctBook' ? ('Precio de venta equipo anterior (' + old.salePctOfBook + '% del valor en libros)') : 'Precio de venta del equipo anterior',
        v: oldS.salePrice,
        src: true
      });
      t1.push({ l: '(−) Valor en libros del equipo anterior', v: oldS.bookValue, src: old.mode !== 'history' });
      t1.push({ l: '(=) Utilidad o pérdida en la venta del equipo anterior', v: oldS.gainLoss });
      t1.push({ l: '(−) ISR sobre utilidad en venta (negativo = ahorro fiscal)', v: oldS.taxAmount });
      t1.push({ l: '(=) Ingreso neto por venta del equipo anterior (después de ISR)', v: oldS.netProceeds });
    }
    t1.push({ l: 'INVERSIÓN NETA = Costo total + Capital de trabajo − Ingreso neto por venta', v: inv.netInvestment, cls: 'g-total' });
    el('solTable1Body').innerHTML = t1.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td><td class="num ' + (r.src ? 'val-src' : '') + '">' + fmtAcct(r.v) + '</td></tr>';
    }).join('');

    // [02] DEPRECIACIÓN ANUAL
    var t2 = [
      { l: 'Base a depreciar = Costo total (' + fmtAcct(inv.totalAssetCost) + ') − Valor en libros Año ' + n + ' (' + fmtAcct(dep.finalBookValue) + ')', v: fmtAcct(dep.depBaseNew) },
      { l: 'Vida útil (años)', v: String(n), src: true },
      { l: 'DEPRECIACIÓN ANUAL (equipo nuevo) = Base ÷ Vida útil', v: fmtAcct(dep.newAnnualDep), cls: dep.useIncrementalDep ? 'g-sub' : 'g-total' }
    ];
    if (dep.useIncrementalDep) {
      t2.push({ l: '(−) Depreciación anual del equipo anterior', v: fmtAcct(dep.oldAnnualDep), src: true });
      t2.push({ l: 'DEPRECIACIÓN INCREMENTAL ANUAL = Dep. nueva − Dep. anterior', v: fmtAcct(dep.effectiveAnnualDep), cls: 'g-total' });
    }
    el('solTable2Body').innerHTML = t2.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td><td class="num ' + (r.src ? 'val-src' : '') + '">' + esc(r.v) + '</td></tr>';
    }).join('');

    // [03] ESTADO DE RESULTADOS PROYECTADO Y FLUJO DE EFECTIVO OPERATIVO
    var t3Head = '<tr><th>Concepto</th>';
    for (var t = 1; t <= n; t++) t3Head += '<th class="num">Año ' + t + '</th>';
    t3Head += '</tr>';
    el('solTable3Head').innerHTML = t3Head;

    var rows = res.rows;
    function row3(label, vals, cls, srcMode) {
      var h = '<tr class="' + (cls || '') + '"><td>' + esc(label) + '</td>';
      for (var i = 0; i < vals.length; i++) {
        var c = (srcMode === true && i === 0) || srcMode === 'all' ? ' val-src' : '';
        h += '<td class="num' + c + '">' + fmtAcct(vals[i]) + '</td>';
      }
      return h + '</tr>';
    }

    var t3Body = '';
    if (res.opMode === 'growth') {
      t3Body += row3('Ingresos por ventas', rows.map(function (x) { return x.revenue; }), '', true);
      t3Body += row3('(−) Costos variables (' + state.single.variableCostPct + '%)', rows.map(function (x) { return x.variableCosts; }));
      t3Body += row3('(−) Gastos fijos de operación', rows.map(function (x) { return x.fixedCosts; }), '', true);
      t3Body += row3('(−) Depreciación' + (dep.useIncrementalDep ? ' incremental' : ''), rows.map(function (x) { return x.depreciation; }));
      t3Body += row3('(=) Utilidad antes de impuestos (UAII)', rows.map(function (x) { return x.ebit; }), 'g-sub');
      t3Body += row3('(−) ISR (' + fmtPct(res.taxRatePct, 1) + ')', rows.map(function (x) { return x.isr; }));
      t3Body += row3('(=) Utilidad neta', rows.map(function (x) { return x.netIncome; }), 'g-sub');
      t3Body += row3('(+) Depreciación (no implica salida de efectivo)', rows.map(function (x) { return x.depreciation; }));
      t3Body += row3('(=) FLUJO NETO DE EFECTIVO OPERATIVO', rows.map(function (x) { return x.operatingCF; }), 'g-total');
    } else if (res.opMode === 'savings') {
      t3Body += row3('(+) Aumento en ventas', rows.map(function (x) { return x.salesInc; }), '', 'all');
      t3Body += row3('(+) Disminución en Mano de Obra (M.O.)', rows.map(function (x) { return x.laborSav; }), '', 'all');
      t3Body += row3('(+) Ahorro en Materia Prima (M.P.)', rows.map(function (x) { return x.matSav; }), '', 'all');
      t3Body += row3('(=) Beneficio operativo antes de depreciación', rows.map(function (x) { return x.opBenefit; }), 'g-sub');
      t3Body += row3('(−) Depreciación' + (dep.useIncrementalDep ? ' incremental' : ''), rows.map(function (x) { return x.depreciation; }));
      t3Body += row3('(=) Utilidad antes de impuestos (UAII)', rows.map(function (x) { return x.ebit; }), 'g-sub');
      t3Body += row3('(−) ISR (' + fmtPct(res.taxRatePct, 1) + ')', rows.map(function (x) { return x.isr; }));
      t3Body += row3('(=) Utilidad neta', rows.map(function (x) { return x.netIncome; }), 'g-sub');
      t3Body += row3('(+) Depreciación (no implica salida de efectivo)', rows.map(function (x) { return x.depreciation; }));
      t3Body += row3('(=) FLUJO NETO DE EFECTIVO OPERATIVO', rows.map(function (x) { return x.operatingCF; }), 'g-total');
    } else if (res.opMode === 'beforeAfter') {
      t3Body += row3('(+) Incremento en ventas (' + fmtAcct(state.single.salesProposed) + ' − ' + fmtAcct(state.single.salesCurrent) + ')', rows.map(function (x) { return x.salesInc; }), '', 'all');
      t3Body += row3('(+) Ahorro en costos M.P. y M.O. (' + fmtAcct(state.single.costsCurrent) + ' − ' + fmtAcct(state.single.costsProposed) + ')', rows.map(function (x) { return x.laborSav; }), '', 'all');
      t3Body += row3('(=) Beneficio operativo antes de depreciación', rows.map(function (x) { return x.opBenefit; }), 'g-sub');
      t3Body += row3('(−) Depreciación' + (dep.useIncrementalDep ? ' incremental' : ''), rows.map(function (x) { return x.depreciation; }));
      t3Body += row3('(=) Utilidad antes de impuestos (UAII)', rows.map(function (x) { return x.ebit; }), 'g-sub');
      t3Body += row3('(−) ISR (' + fmtPct(res.taxRatePct, 1) + ')', rows.map(function (x) { return x.isr; }));
      t3Body += row3('(=) Utilidad neta', rows.map(function (x) { return x.netIncome; }), 'g-sub');
      t3Body += row3('(+) Depreciación (no implica salida de efectivo)', rows.map(function (x) { return x.depreciation; }));
      t3Body += row3('(=) FLUJO NETO DE EFECTIVO OPERATIVO', rows.map(function (x) { return x.operatingCF; }), 'g-total');
    } else {
      t3Body += row3('(=) FLUJO NETO DE EFECTIVO OPERATIVO (directo)', rows.map(function (x) { return x.operatingCF; }), 'g-total', 'all');
    }
    el('solTable3Body').innerHTML = t3Body;

    // [04] FLUJO TERMINAL
    el('solBar4Title').textContent = '4. Flujo Terminal (Año ' + n + ')';
    var ts = term.sale;
    var t4 = [
      { l: 'Recuperación del capital de trabajo', v: term.wcRecovered },
      {
        l: dep.residualMode === 'pctCost'
          ? ('Precio de venta / recuperación Año ' + n + ' (' + state.single.residualPctOfCost + '% del costo total)')
          : ('Precio de venta / recuperación del equipo nuevo en el Año ' + n),
        v: ts.salePrice,
        src: true
      },
      { l: '(−) Valor en libros del equipo al Año ' + n, v: ts.bookValue, src: true },
      { l: '(=) Utilidad o pérdida en la venta del equipo', v: ts.gainLoss },
      { l: '(−) ISR sobre utilidad en venta (negativo = ahorro fiscal)', v: ts.taxAmount },
      { l: '(=) Ingreso neto por la venta del equipo (después de impuestos)', v: ts.netProceeds }
    ];
    if (term.deductOldSalvage) {
      t4.push({ l: '(−) Valor residual del equipo anterior que se deja de percibir', v: -term.oldSalvageForgone });
    }
    t4.push({
      l: 'FLUJO TERMINAL = Capital de trabajo recuperado + Ingreso neto venta' + (term.deductOldSalvage ? ' − Residual anterior' : ''),
      v: term.totalTerminalCF,
      cls: 'g-total'
    });
    el('solTable4Body').innerHTML = t4.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td><td class="num ' + (r.src ? 'val-src' : '') + '">' + fmtAcct(r.v) + '</td></tr>';
    }).join('');

    // [05] FLUJOS NETOS DE EFECTIVO DEL PROYECTO
    var t5Head = '<tr><th>Concepto</th><th class="num">Año 0</th>';
    for (var t5 = 1; t5 <= n; t5++) t5Head += '<th class="num">Año ' + t5 + '</th>';
    t5Head += '</tr>';
    el('solTable5Head').innerHTML = t5Head;

    function row5(label, y0, arr, cls, fmt) {
      var fn = fmt || function (v) { return fmtAcct(v, true); };
      var h = '<tr class="' + (cls || '') + '"><td>' + esc(label) + '</td><td class="num">' + fn(y0) + '</td>';
      for (var i = 0; i < arr.length; i++) h += '<td class="num">' + fn(arr[i]) + '</td>';
      return h + '</tr>';
    }
    var t5Body = '';
    t5Body += row5('Inversión neta', -inv.netInvestment, rows.map(function () { return 0; }));
    t5Body += row5('Flujo neto de efectivo operativo', 0, rows.map(function (x) { return x.operatingCF; }));
    t5Body += row5('Flujo terminal', 0, rows.map(function (x) { return x.terminalCF; }));
    t5Body += row5('FLUJO NETO DE EFECTIVO DEL PROYECTO', -inv.netInvestment, rows.map(function (x) { return x.projectCF; }), 'g-total', function (v) { return fmtAcct(v, false); });
    t5Body += row5('Factor de descuento = 1 ÷ (1 + i)^n', 1, rows.map(function (x) { return x.discountFactor; }), '', function (v) { return fmtDec(v, 4); });
    t5Body += row5('Valor presente del flujo = Flujo × Factor', -inv.netInvestment, rows.map(function (x) { return x.presentValue; }), 'g-sub', function (v) { return fmtAcct(v, false); });
    t5Body += row5('Flujo acumulado (Método de pago / Payback)', m.cumulativeFlows[0], rows.map(function (x) { return x.cumulativeFlow; }), 'g-muted', function (v) { return fmtAcct(v, false); });
    el('solTable5Body').innerHTML = t5Body;

    // [06] RESULTADOS: VAN, TIR, MÉTODO DE PAGO Y DECISIÓN
    var decText = m.accepted
      ? ('ACEPTAR: VAN positivo (' + fmtAcct(m.npv) + ') y TIR (' + fmtPct(m.irrPct, 2) + ') > tasa de descuento (' + fmtPct(m.discountRatePct, 1) + ').')
      : ('RECHAZAR: ' + (m.npv <= 0 ? ('VAN no positivo (' + fmtAcct(m.npv) + ')') : ('TIR (' + fmtPct(m.irrPct, 2) + ') por debajo de la tasa requerida')) + '.');

    var t6 = [
      { l: 'Tipo de proyecto', v: res.projectType },
      { l: 'Inversión neta requerida (Año 0)', v: fmtAcct(inv.netInvestment) },
      { l: 'Tasa de descuento (i)', v: fmtPct(m.discountRatePct, 1), src: true },
      { l: 'VAN = Flujo Año 0 + VNA(i; Flujos Año 1 a ' + n + ')', v: fmtAcct(m.npv), cls: 'g-sub', valCls: m.npv > 0 ? 'val-pos' : 'val-neg' },
      { l: 'Comprobación: suma de valores presentes (Año 0 a ' + n + ')', v: fmtAcct(m.npv) },
      { l: 'TIR = TIR(Flujos Año 0 a ' + n + ')', v: fmtPct(m.irrPct, 2), cls: 'g-sub' },
      { l: 'Índice de rentabilidad = VP(Año 1 a ' + n + ') ÷ Inversión neta', v: m.pi !== null ? fmtDec(m.pi, 2) : 'N/A' },
      { l: 'Método de pago (Recuperación simple)', v: m.paybackSimple !== null ? fmtDec(m.paybackSimple, 2) + ' años' : 'No recupera en ' + n + ' años' },
      { l: 'Periodo de recuperación descontado', v: m.paybackDiscounted !== null ? fmtDec(m.paybackDiscounted, 2) + ' años' : 'No recupera en ' + n + ' años' }
    ];
    var t6Html = t6.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td><td class="num ' + (r.src ? 'val-src ' : '') + (r.valCls || '') + '">' + esc(r.v) + '</td></tr>';
    }).join('');
    t6Html += '<tr><td><strong>DECISIÓN</strong></td><td class="verdict-cell ' + (m.accepted ? 'is-accept' : 'is-reject') + '">' + esc(decText) + '</td></tr>';
    el('solTable6Body').innerHTML = t6Html;

    // [07] PERFIL DEL VAN
    for (var p = 0; p < res.npvProfile.length; p++) {
      var pt = res.npvProfile[p];
      var cEl = el('profVan_' + p);
      var rEl = el('profRow_' + p);
      if (cEl) {
        cEl.textContent = fmtAcct(pt.npv);
        cEl.className = 'num ' + (pt.npv < 0 ? 'val-neg' : '');
      }
      if (rEl) {
        rEl.className = Math.abs(pt.ratePct - m.discountRatePct) < 0.05 ? 'g-hl' : '';
      }
    }
    renderSingleNpvChart(res);

    // [08] INTERPOLACIÓN TIR
    el('singleInterpOutput').innerHTML = buildInterpolationHtml(res.interpolation, m.irrPct, state.single.name);
  }

  function buildInterpolationHtml(interp, exactIrrPct, titlePrefix) {
    if (!interp || interp.tablesToShow.length === 0) {
      return '<div class="interp-summary">Configure Tasa ref. 1 y Tasa ref. 2 en el panel izquierdo para elaborar las tablas de interpolación de TIR.</div>';
    }

    var html = '<div class="interp-grid">';
    interp.tablesToShow.forEach(function (tbl) {
      html += '<div>';
      html += '<div class="interp-subhead">' + (titlePrefix ? esc(titlePrefix) + ' · ' : '') + 'TASA ' + fmtPct(tbl.ratePct, 1) + '</div>';
      html += '<table class="raw-grid"><thead><tr>' +
        '<th class="ctr">Año</th>' +
        '<th class="num">Flujo Neto</th>' +
        '<th class="num">Factor</th>' +
        '<th class="num">Valor Presente</th>' +
        '</tr></thead><tbody>';
      tbl.rows.forEach(function (r) {
        html += '<tr>' +
          '<td class="ctr">' + r.year + '</td>' +
          '<td class="num">' + fmtAcct(r.flow) + '</td>' +
          '<td class="num">' + fmtDec(r.factor, 4) + '</td>' +
          '<td class="num">' + fmtAcct(r.pv) + '</td>' +
          '</tr>';
      });
      html += '<tr class="g-total"><td colspan="3">VAN A TASA ' + fmtPct(tbl.ratePct, 1) + '</td><td class="num">' + fmtAcct(tbl.npv) + '</td></tr>';
      html += '</tbody></table></div>';
    });
    html += '</div>';

    html += '<div class="interp-summary">';
    html += '<div><strong>Criterio:</strong> ' + esc(interp.explanation) + '</div>';
    if (interp.pairLow && interp.pairHigh && interp.interpolatedIRR !== null) {
      var i1 = interp.pairLow.ratePct, i2 = interp.pairHigh.ratePct;
      var v1 = interp.pairLow.npv, v2 = interp.pairHigh.npv;
      html += '<div class="interp-eq">TIR (interpolada ' + fmtPct(i1, 1) + '–' + fmtPct(i2, 1) + ') = ' +
        i1.toFixed(1) + '% + (' + i2.toFixed(1) + '% − ' + i1.toFixed(1) + '%) × [' + fmtAcct(v1) + ' ÷ (' + fmtAcct(v1) + ' − ' + fmtAcct(v2) + ')] = ' +
        fmtPct(interp.interpolatedIRR, 2) +
        (exactIrrPct !== null ? ('  |  TIR exacta = ' + fmtPct(exactIrrPct, 2)) : '') +
        '</div>';
    }
    html += '</div>';
    return html;
  }

  // =========================================================================
  // Poblar y Recalcular MODO 2 (COMPARATIVA A vs B)
  // =========================================================================
  function populateCompareForm() {
    var c = state.compare;
    ensureCompareArrays();

    el('cStudyName').value = c.studyName;
    el('cNameA').value = c.optionA.name;
    el('cNameB').value = c.optionB.name;
    el('cYears').value = c.years;
    el('cDiscountRate').value = c.discountRate;
    el('cTaxRate').value = c.taxRate;
    el('cMinPartnerRate').value = c.minPartnerRate === '' || c.minPartnerRate === null ? '' : c.minPartnerRate;

    var sh = c.sharedOldAsset;
    el('cSharedHasRep').checked = sh.hasReplacement !== false;
    el('cSharedIncDep').checked = sh.useIncrementalDep === true;
    el('cSharedDedSalv').checked = sh.deductOldSalvage === true;
    el('cOldOrigCost').value = sh.oldOrigCost || 0;
    el('cOldOrigSalvage').value = sh.oldOrigSalvage || 0;
    el('cOldOrigLife').value = sh.oldOrigLife || 10;
    el('cOldYearsUsed').value = sh.oldYearsUsed || 0;
    el('cSharedOldFields').classList.toggle('is-disabled', !sh.hasReplacement);

    ['A', 'B'].forEach(function (side) {
      var opt = side === 'A' ? c.optionA : c.optionB;
      el('cFullEquip' + side).value = opt.equipmentCost || 0;
      el('cFullInstall' + side).value = opt.installationCost || 0;
      el('cFullWc' + side).value = opt.workingCapital || 0;
      el('cFullOldSaleMode' + side).value = opt.oldSaleMode || 'amount';
      el('cFullOldSaleVal' + side).value = opt.oldSaleMode === 'pctBook' ? (opt.oldSalePctOfBook || 0) : (opt.oldSalePrice || 0);
      el('cFullResMode' + side).value = opt.residualMode || 'amount';
      el('cFullResVal' + side).value = opt.residualMode === 'pctCost' ? (opt.residualPctOfCost || 0) : (opt.salvageSalePrice || 0);
      el('cFullOpMode' + side).value = opt.opMode === 'beforeAfter' ? 'beforeAfter' : 'savings';
      el('cSalesOld' + side).value = opt.salesCurrent || 0;
      el('cSalesNew' + side).value = opt.salesProposed || 0;
      el('cCostsOld' + side).value = opt.costsCurrent || 0;
      el('cCostsNew' + side).value = opt.costsProposed || 0;
      el('cInterp1' + side).value = opt.interpRate1 !== undefined ? opt.interpRate1 : '';
      el('cInterp2' + side).value = opt.interpRate2 !== undefined ? opt.interpRate2 : '';
      el('cInterpMode' + side).value = opt.interpMode || 'both';

      el('cDirEquip' + side).value = opt.equipmentCost || 0;
      el('cDirInstall' + side).value = opt.installationCost || 0;
      el('cDirWc' + side).value = opt.workingCapital || 0;
      el('cDirOldSale' + side).value = opt.oldSalePrice || 0;
      el('cDirOldBook' + side).value = opt.oldBookValue || 0;
      el('cDirTerm' + side).value = opt.extraTerminal || 0;
    });

    syncCompareModeUI();
    renderCompareDynamicInputs();
  }

  function syncCompareModeUI() {
    var c = state.compare;
    var isFull = c.compMode !== 'direct';
    document.querySelectorAll('.sb-subtab[data-comp-mode]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-comp-mode') === c.compMode);
    });
    el('compSbFull').classList.toggle('is-hidden', !isFull);
    el('compSbDirect').classList.toggle('is-hidden', isFull);
    el('csec2').classList.toggle('is-hidden', !isFull);

    el('tabEditSideA').classList.toggle('is-active', state.editSide === 'A');
    el('tabEditSideB').classList.toggle('is-active', state.editSide === 'B');
    el('compSidePaneA').classList.toggle('is-hidden', state.editSide !== 'A');
    el('compSidePaneB').classList.toggle('is-hidden', state.editSide !== 'B');

    ['A', 'B'].forEach(function (side) {
      var opt = side === 'A' ? c.optionA : c.optionB;
      el('cLblOldSale' + side).textContent = opt.oldSaleMode === 'pctBook' ? '% valor libros' : 'Precio venta ($)';
      el('cLblRes' + side).textContent = opt.residualMode === 'pctCost' ? '% costo total' : 'Residual ($)';
      var isBA = opt.opMode === 'beforeAfter';
      el('cFullOpSavings' + side).classList.toggle('is-hidden', isBA);
      el('cFullOpBeforeAfter' + side).classList.toggle('is-hidden', !isBA);
    });
  }

  function renderCompareDynamicInputs() {
    ensureCompareArrays();
    var c = state.compare;
    ['A', 'B'].forEach(function (side) {
      var opt = side === 'A' ? c.optionA : c.optionB;
      var html = '';
      for (var i = 0; i < c.years; i++) {
        var r = opt.savingsRows[i];
        html += '<tr>' +
          '<td class="ctr"><strong>' + (i + 1) + '</strong></td>' +
          '<td><input type="number" class="in-cell js-csav" data-side="' + side + '" data-idx="' + i + '" data-field="salesInc" step="10000" value="' + r.salesInc + '"></td>' +
          '<td><input type="number" class="in-cell js-csav" data-side="' + side + '" data-idx="' + i + '" data-field="laborSav" step="10000" value="' + r.laborSav + '"></td>' +
          '<td><input type="number" class="in-cell js-csav" data-side="' + side + '" data-idx="' + i + '" data-field="matSav" step="10000" value="' + r.matSav + '"></td>' +
          '</tr>';
      }
      el('cFullSavBody' + side).innerHTML = html;
    });

    var dHtml = '';
    for (var j = 0; j < c.years; j++) {
      dHtml += '<tr>' +
        '<td class="ctr"><strong>' + (j + 1) + '</strong></td>' +
        '<td><input type="number" class="in-cell js-cdir" data-side="A" data-idx="' + j + '" step="1000" value="' + (c.optionA.flows[j].flow || 0) + '"></td>' +
        '<td><input type="number" class="in-cell js-cdir" data-side="B" data-idx="' + j + '" step="1000" value="' + (c.optionB.flows[j].flow || 0) + '"></td>' +
        '</tr>';
    }
    el('compDirectFlowsBody').innerHTML = dHtml;
  }

  function recalcCompare() {
    var res = F.evaluateComparison(state.compare);
    state.lastCompare = res;

    var A = res.evalA, B = res.evalB, inc = res.incremental, n = res.years;

    el('tabEditSideA').textContent = 'A: ' + (res.nameA.length > 14 ? res.nameA.slice(0, 14) + '…' : res.nameA);
    el('tabEditSideB').textContent = 'B: ' + (res.nameB.length > 14 ? res.nameB.slice(0, 14) + '…' : res.nameB);
    el('thDirInvA').textContent = res.nameA;
    el('thDirInvB').textContent = res.nameB;
    el('thDirFlA').textContent = res.nameA;
    el('thDirFlB').textContent = res.nameB;

    el('compSolTitle').textContent = res.studyName;
    el('compSolMeta').textContent = n + ' años · Costo de capital ' + fmtPct(res.discountRatePct, 1) +
      (res.minPartnerRatePct !== null ? (' · Mín. socios ' + fmtPct(res.minPartnerRatePct, 1)) : '') +
      ' · ISR ' + fmtPct(res.taxRatePct, 1);

    var shOld = A.investment.oldInfo;
    el('badgeC1').textContent = n + 'a · ' + fmtPct(res.discountRatePct, 1);
    el('badgeC2').textContent = fmtCompact(shOld.bookValue);
    el('cSharedOldSummary').textContent = 'Dep. ant: ' + fmtAcct(shOld.oldAnnualDep) + ' · V. libros: ' + fmtAcct(shOld.bookValue);

    ['thComp1', 'thComp2', 'thComp4'].forEach(function (p) {
      el(p + 'A').textContent = res.nameA;
      el(p + 'B').textContent = res.nameB;
    });
    el('thComp4Inc').textContent = inc.label;

    // [01] Inversión Neta Comparativa
    var iA = A.investment, iB = B.investment;
    var c1 = [
      { l: 'Costo del equipo nuevo', a: iA.equipmentCost, b: iB.equipmentCost, src: true },
      { l: '(+) Flete, instalación y puesta en marcha', a: iA.installationCost, b: iB.installationCost, src: true },
      { l: '(=) Costo total del activo (base de depreciación)', a: iA.totalAssetCost, b: iB.totalAssetCost, cls: 'g-sub' },
      { l: '(+) Capital de trabajo inicial', a: iA.workingCapital, b: iB.workingCapital, src: true },
      { l: 'Precio de venta / toma del equipo anterior', a: iA.oldAssetSale.salePrice, b: iB.oldAssetSale.salePrice, src: true },
      { l: '(−) Valor en libros del equipo anterior', a: iA.oldAssetSale.bookValue, b: iB.oldAssetSale.bookValue },
      { l: '(=) Utilidad o pérdida en venta del equipo anterior', a: iA.oldAssetSale.gainLoss, b: iB.oldAssetSale.gainLoss },
      { l: '(−) ISR sobre utilidad en venta (negativo = ahorro fiscal)', a: iA.oldAssetSale.taxAmount, b: iB.oldAssetSale.taxAmount },
      { l: '(=) Ingreso neto por venta equipo anterior', a: iA.oldAssetSale.netProceeds, b: iB.oldAssetSale.netProceeds },
      { l: 'INVERSIÓN NETA REQUERIDA (AÑO 0)', a: iA.netInvestment, b: iB.netInvestment, cls: 'g-total' }
    ];
    el('compTable1Body').innerHTML = c1.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td>' +
        '<td class="num ' + (r.src ? 'val-src' : '') + '">' + fmtAcct(r.a) + '</td>' +
        '<td class="num ' + (r.src ? 'val-src' : '') + '">' + fmtAcct(r.b) + '</td></tr>';
    }).join('');

    // [02] Depreciación y Flujo Terminal
    var dA = A.depreciation, dB = B.depreciation, tmA = A.terminal, tmB = B.terminal;
    var c2 = [
      { l: 'Valor residual / recuperación equipo nuevo (Año ' + n + ')', a: dA.salvageSalePrice, b: dB.salvageSalePrice, src: true },
      { l: 'Base a depreciar (Costo total − Valor en libros Año ' + n + ')', a: dA.depBaseNew, b: dB.depBaseNew },
      { l: 'Depreciación anual equipo nuevo', a: dA.newAnnualDep, b: dB.newAnnualDep },
      { l: '(−) Depreciación anual equipo anterior', a: dA.oldAnnualDep, b: dB.oldAnnualDep },
      { l: '(=) Depreciación anual aplicada en resultados', a: dA.effectiveAnnualDep, b: dB.effectiveAnnualDep, cls: 'g-sub' },
      { l: 'Ingreso neto venta final + recuperación capital trabajo', a: tmA.wcRecovered + tmA.sale.netProceeds, b: tmB.wcRecovered + tmB.sale.netProceeds },
      { l: '(−) Valor residual perdido del equipo anterior', a: -tmA.oldSalvageForgone, b: -tmB.oldSalvageForgone },
      { l: '(=) FLUJO TERMINAL NETO (AÑO ' + n + ')', a: tmA.totalTerminalCF, b: tmB.totalTerminalCF, cls: 'g-total' }
    ];
    el('compTable2Body').innerHTML = c2.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td>' +
        '<td class="num ' + (r.src ? 'val-src' : '') + '">' + fmtAcct(r.a) + '</td>' +
        '<td class="num ' + (r.src ? 'val-src' : '') + '">' + fmtAcct(r.b) + '</td></tr>';
    }).join('');

    // [03] Flujos Netos y VP
    var h3 = '<tr><th>Concepto</th><th class="num">Año 0</th>';
    for (var t = 1; t <= n; t++) h3 += '<th class="num">Año ' + t + '</th>';
    h3 += '<th class="num">Total / VAN</th></tr>';
    el('compTable3Head').innerHTML = h3;

    function rowC3(label, arr, tot, cls, fmt) {
      var fn = fmt || function (v) { return fmtAcct(v, false); };
      var tr = '<tr class="' + (cls || '') + '"><td>' + esc(label) + '</td>';
      for (var i = 0; i < arr.length; i++) tr += '<td class="num">' + fn(arr[i]) + '</td>';
      tr += '<td class="num">' + (tot === null ? '-' : fn(tot)) + '</td></tr>';
      return tr;
    }

    var mA = A.metrics, mB = B.metrics, mI = inc.metrics;
    var b3 = '';
    b3 += rowC3('Factor de descuento (' + fmtPct(res.discountRatePct, 1) + ')', mA.discountFactors, null, 'g-muted', function (v) { return fmtDec(v, 4); });
    b3 += rowC3(res.nameA + ' · Flujo Neto del Proyecto', mA.cashFlows, mA.cashFlows.reduce(function (x, y) { return x + y; }, 0), 'g-sub');
    b3 += rowC3(res.nameA + ' · Valor Presente', mA.presentValues, mA.npv, 'g-total');
    b3 += rowC3(res.nameB + ' · Flujo Neto del Proyecto', mB.cashFlows, mB.cashFlows.reduce(function (x, y) { return x + y; }, 0), 'g-sub');
    b3 += rowC3(res.nameB + ' · Valor Presente', mB.presentValues, mB.npv, 'g-total');
    el('compTable3Body').innerHTML = b3;

    // [04] Evaluación Comparativa
    var c4 = [
      { l: 'Inversión Neta (Año 0)', a: fmtAcct(mA.netInvestment), b: fmtAcct(mB.netInvestment), i: fmtAcct(mI.netInvestment) },
      { l: 'Suma de Valores Presentes (Años 1 a ' + n + ')', a: fmtAcct(mA.sumPVFuture), b: fmtAcct(mB.sumPVFuture), i: fmtAcct(mI.sumPVFuture) },
      {
        l: 'VAN / VPN (' + fmtPct(res.discountRatePct, 1) + ')',
        a: fmtAcct(mA.npv), b: fmtAcct(mB.npv), i: fmtAcct(mI.npv),
        aCls: mA.npv > 0 ? 'val-pos' : 'val-neg',
        bCls: mB.npv > 0 ? 'val-pos' : 'val-neg',
        iCls: mI.npv > 0 ? 'val-pos' : 'val-neg',
        cls: 'g-sub'
      },
      { l: 'TIR (Exacta)', a: fmtPct(mA.irrPct, 2), b: fmtPct(mB.irrPct, 2), i: mI.irrPct !== null ? fmtPct(mI.irrPct, 2) : 'N/A', cls: 'g-sub' },
      {
        l: 'TIR (Interpolada con tasas ref.)',
        a: A.interpolation.interpolatedIRR !== null ? fmtPct(A.interpolation.interpolatedIRR, 2) : '—',
        b: B.interpolation.interpolatedIRR !== null ? fmtPct(B.interpolation.interpolatedIRR, 2) : '—',
        i: '—'
      },
      { l: 'Índice de Rentabilidad (PI)', a: mA.pi !== null ? fmtDec(mA.pi, 2) : 'N/A', b: mB.pi !== null ? fmtDec(mB.pi, 2) : 'N/A', i: mI.pi !== null ? fmtDec(mI.pi, 2) : 'N/A' },
      {
        l: 'Método de Pago (Recuperación simple)',
        a: mA.paybackSimple !== null ? fmtDec(mA.paybackSimple, 2) + ' años' : 'No recupera',
        b: mB.paybackSimple !== null ? fmtDec(mB.paybackSimple, 2) + ' años' : 'No recupera',
        i: '—'
      },
      {
        l: 'Recuperación descontada',
        a: mA.paybackDiscounted !== null ? fmtDec(mA.paybackDiscounted, 2) + ' años' : 'No recupera',
        b: mB.paybackDiscounted !== null ? fmtDec(mB.paybackDiscounted, 2) + ' años' : 'No recupera',
        i: '—'
      },
      {
        l: 'DICTAMEN INDIVIDUAL',
        a: mA.accepted ? 'ACEPTAR' : 'RECHAZAR',
        b: mB.accepted ? 'ACEPTAR' : 'RECHAZAR',
        i: mI.npv > 0 ? 'Justifica mayor inv.' : 'No justifica extra',
        cls: 'g-total'
      }
    ];
    el('compTable4Body').innerHTML = c4.map(function (r) {
      return '<tr class="' + (r.cls || '') + '"><td>' + esc(r.l) + '</td>' +
        '<td class="num ' + (r.aCls || '') + '">' + esc(r.a) + '</td>' +
        '<td class="num ' + (r.bCls || '') + '">' + esc(r.b) + '</td>' +
        '<td class="num ' + (r.iCls || '') + '">' + esc(r.i) + '</td></tr>';
    }).join('');

    // [05] Interpolación
    el('compInterpOutput').innerHTML =
      '<div>' + buildInterpolationHtml(A.interpolation, mA.irrPct, res.nameA) + '</div>' +
      '<div class="mt-sm">' + buildInterpolationHtml(B.interpolation, mB.irrPct, res.nameB) + '</div>';

    // [06] Curvas comparativas
    renderCompNpvChart(res);

    // Dictamen comparativo
    var strip = el('compRecStrip');
    strip.className = 'verdict-bar' + (res.recommendation.vanWinner === 'NONE' ? ' is-reject' : '');
    el('compRecTitle').textContent = 'RECOMENDACIÓN: ' + res.recommendation.title;
    el('compRecDetail').textContent = res.recommendation.detail;
  }

  // =========================================================================
  // Gráficos SVG técnicos en morado profundo + tipografía monospace
  // =========================================================================
  function renderSingleNpvChart(res) {
    var container = el('singleNpvChart');
    var flows = res.metrics.cashFlows;
    var discPct = res.metrics.discountRatePct;
    var irrPct = res.metrics.irrPct;
    var plum = '#5B21B6';

    var maxRate = Math.max(25, Math.ceil(discPct * 1.6 / 5) * 5);
    res.npvProfile.forEach(function (pt) {
      if (pt.ratePct > maxRate) maxRate = Math.ceil(pt.ratePct / 5) * 5;
    });
    if (irrPct !== null && irrPct > 0 && irrPct < 120) {
      maxRate = Math.max(maxRate, Math.ceil(irrPct * 1.3 / 5) * 5);
    }
    maxRate = Math.min(100, maxRate);

    var pts = [], minY = 0, maxY = 0;
    for (var i = 0; i <= 60; i++) {
      var rPct = (maxRate * i) / 60;
      var v = F.calcNPV(rPct / 100, flows);
      pts.push({ r: rPct, v: v });
      if (v < minY) minY = v;
      if (v > maxY) maxY = v;
    }
    var padY = (maxY - minY) * 0.15 || 100000;
    minY -= padY; maxY += padY;

    var W = 620, H = 225, mL = 72, mR = 20, mT = 14, mB = 28;
    var pW = W - mL - mR, pH = H - mT - mB;
    function xMap(r) { return mL + (r / maxRate) * pW; }
    function yMap(v) { return mT + ((maxY - v) / (maxY - minY)) * pH; }
    var yZero = yMap(0);

    function callout(x, y, text, color, alignRight) {
      var estW = text.length * 6.4 + 10;
      var bx = alignRight ? (x - estW) : x;
      if (bx < mL + 2) bx = mL + 2;
      if (bx + estW > W - mR - 2) bx = W - mR - 2 - estW;
      var by = y - 12;
      if (by < mT + 2) by = mT + 2;
      if (by + 16 > H - mB - 2) by = H - mB - 18;
      return '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + estW.toFixed(1) + '" height="16" fill="#FFFFFF" stroke="' + color + '" stroke-width="1"/>' +
        '<text x="' + (bx + 5).toFixed(1) + '" y="' + (by + 11.5).toFixed(1) + '" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="' + color + '">' + esc(text) + '</text>';
    }

    var svg = ['<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '">'];
    svg.push('<rect x="' + mL + '" y="' + mT + '" width="' + pW + '" height="' + pH + '" fill="#FFFFFF" stroke="#9B8CB8" stroke-width="1"/>');

    for (var gy = 0; gy <= 4; gy++) {
      var vy = minY + ((maxY - minY) * gy) / 4;
      var py = yMap(vy);
      svg.push('<line x1="' + mL + '" y1="' + py.toFixed(1) + '" x2="' + (W - mR) + '" y2="' + py.toFixed(1) + '" stroke="#EAE5F3" stroke-width="1"/>');
      svg.push('<text x="' + (mL - 6) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-family="Consolas,monospace" font-size="9.5" fill="#5A516B">' + fmtCompact(vy) + '</text>');
    }
    var xStep = maxRate <= 35 ? 5 : 10;
    for (var gx = 0; gx <= maxRate; gx += xStep) {
      var px = xMap(gx);
      svg.push('<line x1="' + px.toFixed(1) + '" y1="' + mT + '" x2="' + px.toFixed(1) + '" y2="' + (H - mB) + '" stroke="#EAE5F3" stroke-width="1"/>');
      svg.push('<text x="' + px.toFixed(1) + '" y="' + (H - mB + 12) + '" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#5A516B">' + gx + '%</text>');
    }
    if (yZero >= mT && yZero <= H - mB) {
      svg.push('<line x1="' + mL + '" y1="' + yZero.toFixed(1) + '" x2="' + (W - mR) + '" y2="' + yZero.toFixed(1) + '" stroke="#6B5B8A" stroke-width="1.2"/>');
    }

    var pathD = pts.map(function (p, idx) { return (idx === 0 ? 'M' : 'L') + xMap(p.r).toFixed(1) + ',' + yMap(p.v).toFixed(1); }).join(' ');
    svg.push('<path d="' + pathD + '" fill="none" stroke="' + plum + '" stroke-width="2.2"/>');

    if (discPct >= 0 && discPct <= maxRate) {
      var dx = xMap(discPct), dy = yMap(res.metrics.npv);
      svg.push('<line x1="' + dx.toFixed(1) + '" y1="' + mT + '" x2="' + dx.toFixed(1) + '" y2="' + (H - mB) + '" stroke="' + plum + '" stroke-width="1" stroke-dasharray="4 3"/>');
      svg.push('<rect x="' + (dx - 3.5).toFixed(1) + '" y="' + (dy - 3.5).toFixed(1) + '" width="7" height="7" fill="' + plum + '" stroke="#FFF"/>');
      var leftSide = (irrPct !== null && irrPct > discPct && (xMap(irrPct) - dx) < 120) || (dx > W - 150);
      svg.push(callout(leftSide ? (dx - 6) : (dx + 6), leftSide ? (dy - 14) : (dy - 8), 'i=' + discPct.toFixed(1) + '% (' + fmtCompact(res.metrics.npv) + ')', plum, leftSide));
    }
    if (irrPct !== null && irrPct >= 0 && irrPct <= maxRate) {
      var ix = xMap(irrPct);
      svg.push('<line x1="' + ix.toFixed(1) + '" y1="' + mT + '" x2="' + ix.toFixed(1) + '" y2="' + (H - mB) + '" stroke="#0F5E2A" stroke-width="1" stroke-dasharray="3 3"/>');
      svg.push('<rect x="' + (ix - 3.5).toFixed(1) + '" y="' + (yZero - 3.5).toFixed(1) + '" width="7" height="7" fill="#0F5E2A" stroke="#FFF"/>');
      var irrLeft = ix + 96 > W - mR;
      svg.push(callout(irrLeft ? (ix - 6) : (ix + 6), yZero - 8, 'TIR ' + irrPct.toFixed(2) + '%', '#0F5E2A', irrLeft));
    }

    svg.push('<text x="' + (mL + pW / 2) + '" y="' + (H - 3) + '" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#463E54">TASA DE DESCUENTO (%)</text>');
    svg.push('</svg>');
    container.innerHTML = svg.join('');
  }

  function renderCompNpvChart(res) {
    var container = el('compNpvChart');
    var colorA = '#5B21B6';
    var colorB = '#334155';
    var A = res.evalA, B = res.evalB;
    var discPct = res.discountRatePct;
    var crossPct = res.incremental.metrics.irrPct;

    var maxRate = Math.max(30, Math.ceil(discPct * 1.8 / 5) * 5);
    [A.metrics.irrPct, B.metrics.irrPct, crossPct].forEach(function (v) {
      if (v !== null && v > 0 && v < 120) maxRate = Math.max(maxRate, Math.ceil(v * 1.3 / 5) * 5);
    });
    maxRate = Math.min(100, maxRate);

    var ptsA = [], ptsB = [], minY = 0, maxY = 0;
    for (var i = 0; i <= 60; i++) {
      var rPct = (maxRate * i) / 60;
      var vA = F.calcNPV(rPct / 100, A.metrics.cashFlows);
      var vB = F.calcNPV(rPct / 100, B.metrics.cashFlows);
      ptsA.push({ r: rPct, v: vA });
      ptsB.push({ r: rPct, v: vB });
      minY = Math.min(minY, vA, vB);
      maxY = Math.max(maxY, vA, vB);
    }
    var padY = (maxY - minY) * 0.14 || 100000;
    minY -= padY; maxY += padY;

    var W = 860, H = 235, mL = 78, mR = 22, mT = 16, mB = 30;
    var pW = W - mL - mR, pH = H - mT - mB;
    function xMap(r) { return mL + (r / maxRate) * pW; }
    function yMap(v) { return mT + ((maxY - v) / (maxY - minY)) * pH; }
    var yZero = yMap(0);

    function callout(x, y, text, color, alignRight) {
      var estW = text.length * 6.4 + 10;
      var bx = alignRight ? (x - estW) : x;
      if (bx < mL + 2) bx = mL + 2;
      if (bx + estW > W - mR - 2) bx = W - mR - 2 - estW;
      var by = y - 12;
      if (by < mT + 2) by = mT + 2;
      if (by + 16 > H - mB - 2) by = H - mB - 18;
      return '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + estW.toFixed(1) + '" height="16" fill="#FFFFFF" stroke="' + color + '" stroke-width="1"/>' +
        '<text x="' + (bx + 5).toFixed(1) + '" y="' + (by + 11.5).toFixed(1) + '" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="' + color + '">' + esc(text) + '</text>';
    }

    var svg = ['<svg class="chart-svg" viewBox="0 0 ' + W + ' ' + H + '">'];
    svg.push('<rect x="' + mL + '" y="' + mT + '" width="' + pW + '" height="' + pH + '" fill="#FFFFFF" stroke="#260642" stroke-width="1"/>');

    for (var gy = 0; gy <= 4; gy++) {
      var vy = minY + ((maxY - minY) * gy) / 4;
      var py = yMap(vy);
      svg.push('<line x1="' + mL + '" y1="' + py.toFixed(1) + '" x2="' + (W - mR) + '" y2="' + py.toFixed(1) + '" stroke="#DFD8E8" stroke-width="1"/>');
      svg.push('<text x="' + (mL - 7) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="end" font-family="Consolas,monospace" font-size="9.5" fill="#463E54">' + fmtCompact(vy) + '</text>');
    }
    var xStep = maxRate <= 45 ? 5 : 10;
    for (var gx = 0; gx <= maxRate; gx += xStep) {
      var px = xMap(gx);
      svg.push('<line x1="' + px.toFixed(1) + '" y1="' + mT + '" x2="' + px.toFixed(1) + '" y2="' + (H - mB) + '" stroke="#DFD8E8" stroke-width="1"/>');
      svg.push('<text x="' + px.toFixed(1) + '" y="' + (H - mB + 13) + '" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#463E54">' + gx + '%</text>');
    }
    if (yZero >= mT && yZero <= H - mB) {
      svg.push('<line x1="' + mL + '" y1="' + yZero.toFixed(1) + '" x2="' + (W - mR) + '" y2="' + yZero.toFixed(1) + '" stroke="#260642" stroke-width="1.2"/>');
    }

    svg.push('<path d="' + ptsA.map(function (p, i) { return (i === 0 ? 'M' : 'L') + xMap(p.r).toFixed(1) + ',' + yMap(p.v).toFixed(1); }).join(' ') + '" fill="none" stroke="' + colorA + '" stroke-width="2.2"/>');
    svg.push('<path d="' + ptsB.map(function (p, i) { return (i === 0 ? 'M' : 'L') + xMap(p.r).toFixed(1) + ',' + yMap(p.v).toFixed(1); }).join(' ') + '" fill="none" stroke="' + colorB + '" stroke-width="2" stroke-dasharray="6 3"/>');

    if (discPct >= 0 && discPct <= maxRate) {
      var kx = xMap(discPct);
      svg.push('<line x1="' + kx.toFixed(1) + '" y1="' + mT + '" x2="' + kx.toFixed(1) + '" y2="' + (H - mB) + '" stroke="' + colorA + '" stroke-width="1" stroke-dasharray="3 3"/>');
      svg.push('<rect x="' + (kx - 3.5).toFixed(1) + '" y="' + (yMap(A.metrics.npv) - 3.5).toFixed(1) + '" width="7" height="7" fill="' + colorA + '" stroke="#FFF"/>');
      svg.push('<rect x="' + (kx - 3.5).toFixed(1) + '" y="' + (yMap(B.metrics.npv) - 3.5).toFixed(1) + '" width="7" height="7" fill="' + colorB + '" stroke="#FFF"/>');
      svg.push(callout(kx + 6, mT + 16, 'i=' + discPct.toFixed(1) + '%', colorA, false));
    }
    if (crossPct !== null && crossPct >= 0 && crossPct <= maxRate) {
      var cx = xMap(crossPct), cy = yMap(F.calcNPV(crossPct / 100, A.metrics.cashFlows));
      svg.push('<line x1="' + cx.toFixed(1) + '" y1="' + mT + '" x2="' + cx.toFixed(1) + '" y2="' + (H - mB) + '" stroke="#6B21A8" stroke-width="1" stroke-dasharray="2 3"/>');
      svg.push('<rect x="' + (cx - 3.5).toFixed(1) + '" y="' + (cy - 3.5).toFixed(1) + '" width="7" height="7" fill="#6B21A8" stroke="#FFF"/>');
      svg.push(callout(cx + 6, cy - 8, 'Cruce ' + crossPct.toFixed(2) + '%', '#581C87', cx + 110 > W - mR));
    }

    svg.push('<text x="' + (mL + pW / 2) + '" y="' + (H - 3) + '" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#463E54">TASA DE DESCUENTO (%)</text>');
    svg.push('</svg>');
    svg.push('<div class="chart-legend">' +
      '<span class="legend-item"><span class="legend-mark" style="background:' + colorA + ';"></span>' + esc(res.nameA) + ' (TIR ' + fmtPct(A.metrics.irrPct, 2) + ')</span>' +
      '<span class="legend-item"><span class="legend-mark" style="background:' + colorB + ';"></span>' + esc(res.nameB) + ' (TIR ' + fmtPct(B.metrics.irrPct, 2) + ')</span>' +
      (crossPct !== null ? '<span class="legend-item"><span class="legend-mark" style="background:#6B21A8;"></span>Tasa de cruce: ' + fmtPct(crossPct, 2) + '</span>' : '') +
      '</div>');

    el('compChartNote').textContent = crossPct !== null ? ('Tasa de cruce = ' + fmtPct(crossPct, 2)) : '';
    container.innerHTML = svg.join('');
  }

  // =========================================================================
  // Exportación CSV
  // =========================================================================
  function exportCsv() {
    var lines = [];
    function cell(v) {
      var s = String(v == null ? '' : v);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }
    function add(arr) { lines.push(arr.map(cell).join(',')); }

    var filename = 'hoja_presupuesto.csv';
    if (state.mode === 'single' && state.lastSingle) {
      var r = state.lastSingle, m = r.metrics;
      add(['HOJA DE PRESUPUESTO', state.single.name]);
      add(['Inversion Neta', Math.round(r.investment.netInvestment)]);
      add(['Depreciacion Anual', Math.round(r.depreciation.effectiveAnnualDep)]);
      add(['Flujo Terminal', Math.round(r.terminal.totalTerminalCF)]);
      add(['VAN (' + m.discountRatePct + '%)', Math.round(m.npv)]);
      add(['TIR Exacta', fmtPct(m.irrPct, 2)]);
      add(['PI', m.pi !== null ? m.pi.toFixed(2) : 'N/A']);
      add(['Metodo de Pago (anos)', m.paybackSimple !== null ? m.paybackSimple.toFixed(2) : 'No recupera']);
      add([]);
      var hdr = ['Concepto', 'Ano 0'];
      for (var t = 1; t <= r.years; t++) hdr.push('Ano ' + t);
      add(hdr);
      add(['Flujo Operativo', ''].concat(r.rows.map(function (x) { return Math.round(x.operatingCF); })));
      add(['Flujo Terminal', ''].concat(r.rows.map(function (x) { return Math.round(x.terminalCF); })));
      add(['Flujo Neto del Proyecto', Math.round(-r.investment.netInvestment)].concat(r.rows.map(function (x) { return Math.round(x.projectCF); })));
      add(['Factor', 1].concat(r.rows.map(function (x) { return x.discountFactor.toFixed(4); })));
      add(['Valor Presente', Math.round(-r.investment.netInvestment)].concat(r.rows.map(function (x) { return Math.round(x.presentValue); })));
    } else if (state.mode === 'compare' && state.lastCompare) {
      var c = state.lastCompare;
      filename = 'comparativa_presupuesto.csv';
      add(['COMPARATIVA', c.studyName]);
      add(['Indicador', c.nameA, c.nameB, c.incremental.label]);
      add(['Inversion Neta', Math.round(c.evalA.investment.netInvestment), Math.round(c.evalB.investment.netInvestment), Math.round(c.incremental.metrics.netInvestment)]);
      add(['VAN (' + c.discountRatePct + '%)', Math.round(c.evalA.metrics.npv), Math.round(c.evalB.metrics.npv), Math.round(c.incremental.metrics.npv)]);
      add(['TIR Exacta', fmtPct(c.evalA.metrics.irrPct, 2), fmtPct(c.evalB.metrics.irrPct, 2), fmtPct(c.incremental.metrics.irrPct, 2)]);
      add(['Metodo de Pago', fmtDec(c.evalA.metrics.paybackSimple, 2), fmtDec(c.evalB.metrics.paybackSimple, 2), '']);
      add(['Recomendacion', c.recommendation.title, c.recommendation.detail]);
    }

    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // =========================================================================
  // Modos, Presets y Eventos
  // =========================================================================
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.sb-mode-btn[data-mode]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-mode') === mode);
    });
    el('sbSingle').classList.toggle('is-hidden', mode !== 'single');
    el('sbCompare').classList.toggle('is-hidden', mode !== 'compare');
    el('viewSingle').classList.toggle('is-active', mode === 'single');
    el('viewCompare').classList.toggle('is-active', mode === 'compare');
    el('jumpsSingle').classList.toggle('is-hidden', mode !== 'single');
    el('jumpsCompare').classList.toggle('is-hidden', mode !== 'compare');
    if (mode === 'single') recalcSingle(); else recalcCompare();
  }

  function loadPresetByKey(key) {
    if (key === 'bajio') {
      state.single = clone(PRESET_BAJIO);
      populateSingleForm();
      setMode('single');
    } else if (key === 'alfa_selectos') {
      state.single = clone(PRESET_ALFA_SELECTOS);
      populateSingleForm();
      setMode('single');
    } else if (key === 'alfa_maquinas') {
      state.single = clone(PRESET_ALFA_MAQUINAS);
      populateSingleForm();
      setMode('single');
    } else if (key === 'alfa_comp') {
      state.compare = clone(PRESET_ALFA_COMP);
      populateCompareForm();
      setMode('compare');
    } else if (key === 'pelusa') {
      state.compare = clone(PRESET_PELUSA);
      populateCompareForm();
      setMode('compare');
    }
  }

  function resetCurrent() {
    if (state.mode === 'single') {
      state.single = {
        name: 'Nuevo Proyecto', projectType: 'Reemplazo / Sustitución',
        years: 5, discountRate: 12, minPartnerRate: '', taxRate: 30, allowTaxShieldOnLoss: true,
        equipmentCost: 0, installationCost: 0, workingCapital: 0,
        hasReplacement: false, oldAssetMode: 'direct', oldBookValue: 0,
        oldOrigCost: 0, oldOrigLife: 10, oldOrigSalvage: 0, oldYearsUsed: 0,
        oldSaleMode: 'amount', oldSalePrice: 0, oldSalePctOfBook: 100,
        residualMode: 'amount', salvageSalePrice: 0, residualPctOfCost: 0,
        sameBookAsSalvage: true, finalBookValue: 0, wcRecoveryPct: 100,
        useIncrementalDep: false, deductOldSalvage: false,
        opMode: state.single.opMode,
        revenueYear1: 0, revenueGrowth: 0, variableCostPct: 0, fixedCostsYear1: 0, fixedCostsGrowth: 0,
        savingsRows: [], salesCurrent: 0, salesProposed: 0, costsCurrent: 0, costsProposed: 0,
        directFlows: [], profileRates: [8, 10, 12, 14, 16, 18],
        interpRate1: '', interpRate2: '', interpMode: 'both'
      };
      populateSingleForm();
      recalcSingle();
    } else {
      state.compare = clone(PRESET_ALFA_COMP);
      state.compare.studyName = 'Nuevo Estudio Comparativo';
      state.compare.sharedOldAsset.oldOrigCost = 0;
      state.compare.sharedOldAsset.oldOrigSalvage = 0;
      ['optionA', 'optionB'].forEach(function (k) {
        state.compare[k].equipmentCost = 0; state.compare[k].installationCost = 0;
        state.compare[k].oldSalePrice = 0; state.compare[k].salvageSalePrice = 0;
        state.compare[k].salesCurrent = 0; state.compare[k].salesProposed = 0;
        state.compare[k].costsCurrent = 0; state.compare[k].costsProposed = 0;
        state.compare[k].savingsRows = []; state.compare[k].flows = [];
      });
      populateCompareForm();
      recalcCompare();
    }
  }

  function bindEvents() {
    // Expandir / Contraer todos los grupos del panel izquierdo
    el('btnExpandAll').addEventListener('click', function () {
      var container = state.mode === 'single' ? el('sbSingle') : el('sbCompare');
      var groups = container.querySelectorAll('details.sb-group');
      var anyClosed = false;
      groups.forEach(function (d) { if (!d.open) anyClosed = true; });
      groups.forEach(function (d) { d.open = anyClosed; });
      el('btnExpandAll').textContent = anyClosed ? 'Contraer todo' : 'Expandir todo';
    });

    // Toggle panel izquierdo
    el('btnToggleSidebar').addEventListener('click', function () {
      var collapsed = el('workbench').classList.toggle('is-sidebar-collapsed');
      el('btnToggleSidebar').textContent = collapsed ? 'Mostrar panel' : 'Ocultar panel';
    });

    // Modos sidebar
    document.querySelectorAll('.sb-mode-btn[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () { setMode(btn.getAttribute('data-mode')); });
    });

    // Presets
    el('btnLoadPreset').addEventListener('click', function () {
      loadPresetByKey(el('presetSelect').value);
    });
    el('presetSelect').addEventListener('change', function (e) {
      loadPresetByKey(e.target.value);
    });

    el('btnReset').addEventListener('click', resetCurrent);
    el('btnExportCsv').addEventListener('click', exportCsv);
    el('btnPrint').addEventListener('click', function () { window.print(); });

    // Operación Individual
    document.querySelectorAll('.sb-subtab[data-op-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setOpModeUI(btn.getAttribute('data-op-mode'));
        recalcSingle();
      });
    });

    // Inputs Modo Individual
    var singleMap = [
      ['sName', 'name', 'text'],
      ['sProjectType', 'projectType', 'text'],
      ['sDiscountRate', 'discountRate', 'num'],
      ['sMinPartnerRate', 'minPartnerRate', 'opt'],
      ['sTaxRate', 'taxRate', 'num'],
      ['sEquipCost', 'equipmentCost', 'num'],
      ['sInstallCost', 'installationCost', 'num'],
      ['sWorkingCap', 'workingCapital', 'num'],
      ['sOldBookValue', 'oldBookValue', 'num'],
      ['sOldOrigCost', 'oldOrigCost', 'num'],
      ['sOldOrigSalvage', 'oldOrigSalvage', 'num'],
      ['sOldOrigLife', 'oldOrigLife', 'num'],
      ['sOldYearsUsed', 'oldYearsUsed', 'num'],
      ['sOldSalePrice', 'oldSalePrice', 'num'],
      ['sOldSalePctOfBook', 'oldSalePctOfBook', 'num'],
      ['sSalvageSalePrice', 'salvageSalePrice', 'num'],
      ['sResidualPctOfCost', 'residualPctOfCost', 'num'],
      ['sFinalBookValue', 'finalBookValue', 'num'],
      ['sWcRecoveryPct', 'wcRecoveryPct', 'num'],
      ['sRevY1', 'revenueYear1', 'num'],
      ['sRevGrowth', 'revenueGrowth', 'num'],
      ['sVarCostPct', 'variableCostPct', 'num'],
      ['sFixedY1', 'fixedCostsYear1', 'num'],
      ['sFixedGrowth', 'fixedCostsGrowth', 'num'],
      ['sSalesCurrent', 'salesCurrent', 'num'],
      ['sSalesProposed', 'salesProposed', 'num'],
      ['sCostsCurrent', 'costsCurrent', 'num'],
      ['sCostsProposed', 'costsProposed', 'num'],
      ['sInterpRate1', 'interpRate1', 'opt'],
      ['sInterpRate2', 'interpRate2', 'opt'],
      ['sInterpMode', 'interpMode', 'text']
    ];
    singleMap.forEach(function (m) {
      el(m[0]).addEventListener('input', function (e) {
        var v = e.target.value;
        state.single[m[1]] = m[2] === 'text' ? v : (m[2] === 'opt' ? (v === '' ? '' : Number(v)) : (Number(v) || 0));
        recalcSingle();
      });
    });

    el('sYears').addEventListener('change', function (e) {
      var v = Math.max(1, Math.min(20, Math.round(Number(e.target.value) || 1)));
      e.target.value = v;
      state.single.years = v;
      renderSingleDynamicInputs();
      recalcSingle();
    });

    [
      ['sAllowLossTaxShield', 'allowTaxShieldOnLoss'],
      ['sHasReplacement', 'hasReplacement'],
      ['sSameBookAsSalvage', 'sameBookAsSalvage'],
      ['sUseIncrementalDep', 'useIncrementalDep'],
      ['sDeductOldSalvage', 'deductOldSalvage']
    ].forEach(function (c) {
      el(c[0]).addEventListener('change', function (e) {
        state.single[c[1]] = e.target.checked;
        syncSingleVisibility();
        recalcSingle();
      });
    });

    [
      ['sOldAssetMode', 'oldAssetMode'],
      ['sOldSaleMode', 'oldSaleMode'],
      ['sResidualMode', 'residualMode']
    ].forEach(function (sel) {
      el(sel[0]).addEventListener('change', function (e) {
        state.single[sel[1]] = e.target.value;
        syncSingleVisibility();
        recalcSingle();
      });
    });

    el('savingsInputBody').addEventListener('input', function (e) {
      if (!e.target.classList.contains('js-sav-in')) return;
      state.single.savingsRows[Number(e.target.getAttribute('data-idx'))][e.target.getAttribute('data-field')] = Number(e.target.value) || 0;
      recalcSingle();
    });

    el('directFlowsBody').addEventListener('input', function (e) {
      if (!e.target.classList.contains('js-dir-in')) return;
      state.single.directFlows[Number(e.target.getAttribute('data-idx'))] = Number(e.target.value) || 0;
      recalcSingle();
    });

    // Perfil del VAN editable
    el('solTable7Body').addEventListener('input', function (e) {
      if (!e.target.classList.contains('js-prof-rate')) return;
      state.single.profileRates[Number(e.target.getAttribute('data-idx'))] = Number(e.target.value) || 0;
      recalcSingle();
    });

    el('solTable7Body').addEventListener('click', function (e) {
      if (!e.target.classList.contains('js-prof-del')) return;
      if (state.single.profileRates.length <= 1) return;
      state.single.profileRates.splice(Number(e.target.getAttribute('data-idx')), 1);
      renderProfileInputs();
      recalcSingle();
    });

    el('btnAddProfileRate').addEventListener('click', function () {
      var arr = state.single.profileRates;
      arr.push(arr.length > 0 ? arr[arr.length - 1] + 2 : 10);
      renderProfileInputs();
      recalcSingle();
    });

    el('btnAutoProfileRates').addEventListener('click', function () {
      var k = Number(state.single.discountRate) || 12;
      var irr = state.lastSingle && state.lastSingle.metrics.irrPct;
      var hi = Math.max(k + 6, irr && irr > 0 && irr < 80 ? Math.ceil(irr / 2) * 2 + 4 : k + 8);
      var lo = Math.max(0, Math.floor((k - 4) / 2) * 2);
      var step = Math.max(2, Math.round((hi - lo) / 5));
      var rates = [];
      for (var r = lo; r <= hi + 0.1 && rates.length < 7; r += step) rates.push(r);
      state.single.profileRates = rates;
      renderProfileInputs();
      recalcSingle();
    });

    // Comparativa: modo full vs direct + sub-tab Propuesta A vs B
    document.querySelectorAll('.sb-subtab[data-comp-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.compare.compMode = btn.getAttribute('data-comp-mode');
        syncCompareModeUI();
        recalcCompare();
      });
    });

    document.querySelectorAll('.sb-subtab[data-edit-side]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.editSide = btn.getAttribute('data-edit-side');
        syncCompareModeUI();
      });
    });

    el('cStudyName').addEventListener('input', function (e) { state.compare.studyName = e.target.value; recalcCompare(); });
    el('cDiscountRate').addEventListener('input', function (e) { state.compare.discountRate = Number(e.target.value) || 0; recalcCompare(); });
    el('cTaxRate').addEventListener('input', function (e) { state.compare.taxRate = Number(e.target.value) || 0; recalcCompare(); });
    el('cMinPartnerRate').addEventListener('input', function (e) { state.compare.minPartnerRate = e.target.value === '' ? '' : Number(e.target.value); recalcCompare(); });
    el('cNameA').addEventListener('input', function (e) { state.compare.optionA.name = e.target.value || 'Opción A'; recalcCompare(); });
    el('cNameB').addEventListener('input', function (e) { state.compare.optionB.name = e.target.value || 'Opción B'; recalcCompare(); });
    el('cYears').addEventListener('change', function (e) {
      var v = Math.max(1, Math.min(20, Math.round(Number(e.target.value) || 1)));
      e.target.value = v;
      state.compare.years = v;
      renderCompareDynamicInputs();
      recalcCompare();
    });

    el('cSharedHasRep').addEventListener('change', function (e) {
      state.compare.sharedOldAsset.hasReplacement = e.target.checked;
      el('cSharedOldFields').classList.toggle('is-disabled', !e.target.checked);
      recalcCompare();
    });
    el('cSharedIncDep').addEventListener('change', function (e) { state.compare.sharedOldAsset.useIncrementalDep = e.target.checked; recalcCompare(); });
    el('cSharedDedSalv').addEventListener('change', function (e) { state.compare.sharedOldAsset.deductOldSalvage = e.target.checked; recalcCompare(); });
    [['cOldOrigCost', 'oldOrigCost'], ['cOldOrigLife', 'oldOrigLife'], ['cOldOrigSalvage', 'oldOrigSalvage'], ['cOldYearsUsed', 'oldYearsUsed']].forEach(function (x) {
      el(x[0]).addEventListener('input', function (e) { state.compare.sharedOldAsset[x[1]] = Number(e.target.value) || 0; recalcCompare(); });
    });

    ['A', 'B'].forEach(function (side) {
      var key = side === 'A' ? 'optionA' : 'optionB';
      function opt() { return state.compare[key]; }

      el('cFullEquip' + side).addEventListener('input', function (e) { opt().equipmentCost = Number(e.target.value) || 0; recalcCompare(); });
      el('cFullInstall' + side).addEventListener('input', function (e) { opt().installationCost = Number(e.target.value) || 0; recalcCompare(); });
      el('cFullWc' + side).addEventListener('input', function (e) { opt().workingCapital = Number(e.target.value) || 0; recalcCompare(); });

      el('cFullOldSaleMode' + side).addEventListener('change', function (e) {
        opt().oldSaleMode = e.target.value;
        el('cFullOldSaleVal' + side).value = opt().oldSaleMode === 'pctBook' ? (opt().oldSalePctOfBook || 0) : (opt().oldSalePrice || 0);
        syncCompareModeUI();
        recalcCompare();
      });
      el('cFullOldSaleVal' + side).addEventListener('input', function (e) {
        var val = Number(e.target.value) || 0;
        if (opt().oldSaleMode === 'pctBook') opt().oldSalePctOfBook = val; else opt().oldSalePrice = val;
        recalcCompare();
      });

      el('cFullResMode' + side).addEventListener('change', function (e) {
        opt().residualMode = e.target.value;
        el('cFullResVal' + side).value = opt().residualMode === 'pctCost' ? (opt().residualPctOfCost || 0) : (opt().salvageSalePrice || 0);
        syncCompareModeUI();
        recalcCompare();
      });
      el('cFullResVal' + side).addEventListener('input', function (e) {
        var val = Number(e.target.value) || 0;
        if (opt().residualMode === 'pctCost') opt().residualPctOfCost = val; else opt().salvageSalePrice = val;
        recalcCompare();
      });

      el('cFullOpMode' + side).addEventListener('change', function (e) { opt().opMode = e.target.value; syncCompareModeUI(); recalcCompare(); });
      el('cSalesOld' + side).addEventListener('input', function (e) { opt().salesCurrent = Number(e.target.value) || 0; recalcCompare(); });
      el('cSalesNew' + side).addEventListener('input', function (e) { opt().salesProposed = Number(e.target.value) || 0; recalcCompare(); });
      el('cCostsOld' + side).addEventListener('input', function (e) { opt().costsCurrent = Number(e.target.value) || 0; recalcCompare(); });
      el('cCostsNew' + side).addEventListener('input', function (e) { opt().costsProposed = Number(e.target.value) || 0; recalcCompare(); });
      el('cInterp1' + side).addEventListener('input', function (e) { opt().interpRate1 = e.target.value === '' ? '' : Number(e.target.value); recalcCompare(); });
      el('cInterp2' + side).addEventListener('input', function (e) { opt().interpRate2 = e.target.value === '' ? '' : Number(e.target.value); recalcCompare(); });
      el('cInterpMode' + side).addEventListener('change', function (e) { opt().interpMode = e.target.value; recalcCompare(); });

      el('cDirEquip' + side).addEventListener('input', function (e) { opt().equipmentCost = Number(e.target.value) || 0; recalcCompare(); });
      el('cDirInstall' + side).addEventListener('input', function (e) { opt().installationCost = Number(e.target.value) || 0; recalcCompare(); });
      el('cDirWc' + side).addEventListener('input', function (e) { opt().workingCapital = Number(e.target.value) || 0; recalcCompare(); });
      el('cDirOldSale' + side).addEventListener('input', function (e) { opt().oldSalePrice = Number(e.target.value) || 0; recalcCompare(); });
      el('cDirOldBook' + side).addEventListener('input', function (e) { opt().oldBookValue = Number(e.target.value) || 0; recalcCompare(); });
      el('cDirTerm' + side).addEventListener('input', function (e) { opt().extraTerminal = Number(e.target.value) || 0; recalcCompare(); });

      el('cFullSavBody' + side).addEventListener('input', function (e) {
        if (!e.target.classList.contains('js-csav')) return;
        opt().savingsRows[Number(e.target.getAttribute('data-idx'))][e.target.getAttribute('data-field')] = Number(e.target.value) || 0;
        recalcCompare();
      });
    });

    el('compDirectFlowsBody').addEventListener('input', function (e) {
      if (!e.target.classList.contains('js-cdir')) return;
      var idx = Number(e.target.getAttribute('data-idx'));
      var side = e.target.getAttribute('data-side');
      state.compare[side === 'A' ? 'optionA' : 'optionB'].flows[idx].flow = Number(e.target.value) || 0;
      recalcCompare();
    });
  }

  function init() {
    bindEvents();
    populateSingleForm();
    populateCompareForm();
    recalcSingle();
    recalcCompare();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
