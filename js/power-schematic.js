/* Read-only paperwork generated from the current Power configuration. */
const LampyPowerSchematic = (() => {
  const h = value => escapeHtml(String(value ?? ''));
  const nameOf = distro => distro.name || 'Distro ' + (app.distros.indexOf(distro) + 1);

  function cableLetter(index) {
    let code = '';
    for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
      code = String.fromCharCode(65 + (n - 1) % 26) + code;
    }
    return code;
  }

  function inputConnector(d) {
    return d.inputConnector || distroCatalogueType(d)?.inputConnector || d.input || '';
  }

  function cableKey(connector) {
    const key = LampyDistro.connectorKey(connector);
    return /^(?:power\s*lock|p\/lock)$/i.test(String(connector).trim()) ? 'powerlock3pne' : key;
  }

  function isPowerlockInput(d) {
    return cableKey(inputConnector(d)) === 'powerlock3pne';
  }

  function matchesStockBreaker(spec, latest, output) {
    if (!latest) return false;
    const type = spec.type === 'Variable RCB with key switch' ? 'Variable RCD with key switch' : spec.type;
    const quantity = output.optional && spec.quantity === 'installedWays' ? output.quantity : spec.quantity;
    const amps = spec.currentA === '32 Amp' ? 32 : spec.currentA;
    const residual = spec.residualCurrentMa === '30mA' ? 30 : spec.residualCurrentMa;
    return type === latest.type && quantity === latest.quantity && amps === latest.currentA &&
      (spec.Type ?? spec.curve) === latest.Type && spec.poles === latest.poles &&
      (residual == null || residual === latest.residualCurrentMa);

  }

  function distroBreakers(d, activeConnectors) {
    const saved = d.catalogue?.type;
    const current = distroOptions.distroType.find(type => type.name === (saved?.name || d.type));
    const outputs = saved?.outputs || current?.outputs || [];
    const soca = outputs.find(output => output.id === 'socapex');
    const installedWays = (saved && soca?.totalCircuits) || d.count * 6;
    const selectedAmps = parseInt(normaliseRcbo(d.rcbo), 10);
    const lines = new Set();

    function add(section, entries, catalogueEntries, output) {
      const filled = list => Array.isArray(list) ? list.filter(spec => typeof spec?.type === 'string' && spec.type.trim()) : [];
      const savedEntries = filled(entries);
      const currentEntries = filled(catalogueEntries);
      let specs = savedEntries.length ? savedEntries : currentEntries;
      // Only refresh recognised stock protection. A different saved rating is project data.
      if (current?.name === '72 Way / 12 Socapex' && output && currentEntries.length &&
          savedEntries.length && savedEntries.every((spec, index) => matchesStockBreaker(spec, currentEntries[index], output))) {
        specs = currentEntries;
      }
      for (const spec of specs) {
        const quantity = spec.quantity === 'installedWays' ? installedWays : spec.quantity;
        const amps = spec.currentA === 'selectedRCBO' ? selectedAmps : spec.currentA;
        const parts = [quantity && quantity + ' ×', spec.type.trim(), amps && amps + 'A',
          spec.Type ?? spec.curve, spec.poles, spec.residualCurrentMa && spec.residualCurrentMa + 'mA'];
        lines.add(section + ' — ' + parts.filter(Boolean).join(' '));
      }
    }

    const inlet = cableKey(inputConnector(d));
    function inputSpecs(specs) {
      if (Array.isArray(specs)) return specs; // Older projects stored a single list for the distro.
      return Object.entries(specs || {}).find(([connector]) => cableKey(connector) === inlet)?.[1];
    }
    add('Input', inputSpecs(saved?.inputBreakers), inputSpecs(current?.inputBreakers));
    for (const output of outputs) {
      const connectors = output.connectorOptions || [output.connector];
      const used = connectors.filter(name => activeConnectors.has(cableKey(name)));
      if (output.optional && !used.length) continue;
      // Match the hardware, since the order of optional outlets can change between catalogues.
      const currentOutput = current?.outputs.find(item => output.id ? item.id === output.id :
        connectors.length === (item.connectorOptions || [item.connector]).length &&
        connectors.every(name => (item.connectorOptions || [item.connector]).some(other => cableKey(other) === cableKey(name))));
      const section = output === soca ? 'Socapex ways' : (used.length ? used : connectors).join(' / ');
      add(section, output.breakers, currentOutput?.breakers, currentOutput);
    }
    if (installedWays && ![...lines].some(line => line.startsWith('Socapex ways — '))) {
      lines.add('Socapex ways — ' + installedWays + ' × RCBO ' + selectedAmps + 'A');
    }
    for (const line of String(d.breakerList || '').split(/\r?\n/)) {
      if (line.trim()) lines.add(line.trim());
    }
    return [...lines];
  }

  function markup(ranges) {
    const info = ensureProjectInfo();
    const cables = new Map();
    const rangeByDistro = new Map(ranges.map(range => [range.d, range]));
    const visited = new Set();
    function cable(connector) {
      const name = String(connector || '').trim() || 'Unspecified connector';
      const key = cableKey(name);
      if (!cables.has(key)) cables.set(key, {name, code: cableLetter(cables.size)});
      return '<span class="psCable" title="' + escapeAttr(name) + '">' + cables.get(key).code + '</span>';
    }
    function hop(d, connector, origin, detail = '') {
      visited.add(d);
      return '<li class="psHop"><div class="psOrigin"><b>' + h(origin) + '</b>' +
        (detail ? '<small>' + h(detail) + '</small>' : '') + '</div><div class="psFeedLine">' +
        cable(connector) + '</div>' + distroStage(d) + '</li>';
    }
    function route(steps) {
      return '<ol class="psRoute">' + steps.join('') + '</ol>';
    }
    function savedBranches(parent) {
      let html = '';
      for (const child of LampyDistro.children(parent, app.distros)) {
        if (visited.has(child)) continue;
        const outlet = LampyDistro.outlets(parent).find(o => o.id === child.feed.outletId);
        const label = [outlet?.label || 'Unresolved outlet', child.feed.adaptor && 'Feed adaptor'].filter(Boolean).join(' · ');
        html += route([hop(child, outlet?.connector, nameOf(parent), label)]) + savedBranches(child);
      }
      return html;
    }
    function supplyDiagram(supply) {
      const roots = [...new Set(supply.distros || [])].map(i => app.distros[i]).filter(d => d && !d.feed);
      const paths = [];
      let loop = null;
      for (const d of roots) {
        if (visited.has(d)) continue;
        const connector = inputConnector(d);
        const isPowerlock = isPowerlockInput(d);
        if (isPowerlock && loop && d.schematicFeed !== 'direct') {
          const previous = loop.distros[loop.distros.length - 1];
          loop.steps.push(hop(d, connector, nameOf(previous), 'Powerlock LOOPED out'));
          loop.distros.push(d);
        } else {
          const path = {distros: [d], steps: [hop(d, connector || supply.input, supply.name || 'Supply', supply.input)]};
          paths.push(path);
          if (isPowerlock) loop = path;
        }
      }
      const title = supply.name || 'Supply';
      const loopNote = paths.some(path => path.distros.length > 1) ? '<small>Planned Powerlock loops follow the supply assignment order.</small>' : '';
      return '<section class="psSource" aria-label="' + escapeAttr(title) + '">' + loopNote +
        (paths.map(path => route(path.steps) + path.distros.map(savedBranches).join('')).join('') || '<p>' + h(title) + ' · No distros assigned.</p>') + '</section>';
    }
    let overview = info.powerSupplies.map(supplyDiagram).join('');
    function remaining(d, title) {
      if (visited.has(d)) return '';
      return route([hop(d, inputConnector(d), title)]) + savedBranches(d);
    }
    overview += app.distros.filter(d => !d.feed).map(d => remaining(d, 'Unassigned supply')).join('');
    overview += app.distros.map(d => remaining(d, 'Unresolved feed')).join('');

    function distroStage(d) {
      const range = rangeByDistro.get(d);
      const socapex = d.catalogue?.type?.outputs?.find(o => o.id === 'socapex')?.connector || 'Socapex';
      const outputs = [];
      const activeConnectors = new Set();
      function output(connector, name, detail, child) {
        activeConnectors.add(cableKey(connector));
        const destination = child ? '<a href="#ps-distro-' + app.distros.indexOf(child) + '">' + h(nameOf(child)) + '</a>' : '';
        return '<li class="psBranch psOutput"><span class="psLead">' + cable(connector) +
          '</span><div class="psTerminal"><b>' + h(name) + '</b>' +
          (detail ? '<small>' + h(detail) + '</small>' : '') +
          (destination ? '<small>Feeds ' + destination + '</small>' : '') + '</div></li>';
      }
      for (const i of range ? powerPdfActiveSocaIndexes(range) : []) {
        const index = range.start + i;
        outputs.push(output(socapex, cleanSocaName(app.socaNames[index], index),
          'Circuits ' + (6 * i + 1) + '–' + (6 * i + 6)));
      }
      const definitions = d.catalogue?.type?.outputs || [];
      const auxRows = range ? powerAuxRowsForRange(range) : [];
      (d.auxGroups || []).forEach((group, g) => {
        const definition = definitions.find(o => group.catalogueKey && o.catalogueKey === group.catalogueKey);
        group.labels.forEach((label, i) => {
          const number = (group.startNumber || 3 * g + 1) + i;
          const defaultName = (definition?.outputNaming?.prefix || 'Aux Out') + ' ' + number;
          const top = String(label.top || '').trim(), bottom = String(label.bottom || '').trim();
          const destination = [top === defaultName ? '' : top, bottom].filter(Boolean).join(' / ');
          const row = auxRows[3 * g + i];
          if (destination || row?.include || row?.watts.some(w => Number(w) > 0)) {
            outputs.push(output(group.connector, defaultName, destination));
          }
        });
      });
      const children = LampyDistro.children(d, app.distros);
      for (const group of d.outputGroups || []) {
        for (const [i, label] of group.labels.slice(0, group.qty).entries()) {
          const outlet = label.outlet;
          const child = outlet && children.find(c => c.feed.outletId === outlet.id);
          const name = outlet?.name || group.type + ' ' + (i + 1);
          const text = String(label.text || '').trim();
          const destination = text !== name && text !== group.type ? text : '';
          if (destination || child) {
            outputs.push(output(outlet?.connector || group.connector || group.type, name, destination, child));
          }
        }
      }
      const protection = distroBreakers(d, activeConnectors);
      const details = [d.type, inputConnector(d), d.voltage, d.plock && 'P/Lock adaptor'].filter(Boolean).join(' · ');
      const breakers = protection.length ? protection : ['Unspecified'];
      return '<div class="psStage"><div class="psEquipment"><div class="psNode" id="ps-distro-' + app.distros.indexOf(d) +
        '"><h4>' + h(nameOf(d)) + '</h4><small>' + h(details) + '</small></div><div class="psProtection">' +
        '<b>Breakers</b><ul class="psBreakers">' + breakers.map(line => '<li>' + h(line) + '</li>').join('') +
        '</ul></div></div><ul class="psBranches" aria-label="Active outputs for ' + escapeAttr(nameOf(d)) +
        '">' + outputs.join('') + '</ul></div>';

    }

    const key = [...cables.values()].map(({name, code}) => '<li><span class="psCable">' + code + '</span> ' + h(name) + '</li>').join('');
    return '<article class="psDocument"><header><h2>Power Schematic</h2><p>' + h(info.file.projectName || 'Untitled Project') +
      '</p></header>' + (overview || '<p>Add a supply or distro in Power Calcs to start the schematic.</p>') +
      (key ? '<section class="psKey"><h3>Cable key</h3><ul>' + key + '</ul></section>' : '') + '</article>';
  }

  function render(view, ranges) {
    view.classList.add('psView');
    view.innerHTML = '<div class="powerSheetToolbar"><strong>Power Schematic</strong><div class="powerSheetToolbarActions sheetToolbarActions"><button class="btn primary" type="button">Print / Save PDF</button></div></div>' + markup(ranges);
    view.querySelector('button').addEventListener('click', () => {
      const popup = window.open('', '_blank');
      if (!popup) { alert('Allow the print window to open and try again.'); return; }
      const link = document.getElementById('powerSchematicStyles');
      let styles;
      try {
        styles = '<style>' + Array.from(link.sheet.cssRules, rule => rule.cssText).join('\n') + '</style>';
      } catch {
        styles = '<link rel="stylesheet" href="' + escapeAttr(link.href) + '">';
      }
      popup.document.open();
      popup.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><style>@page {size: A4 landscape; margin: 8mm}</style><title>' +
        h(ensureProjectInfo().file.projectName || 'Untitled Project') + ' — Power Schematic</title>' + styles + '</head><body class="psPrint">' + view.querySelector('.psDocument').outerHTML + '</body></html>');
      popup.addEventListener('load', () => { popup.focus(); popup.print(); }, {once: true});
      popup.document.close();
    });
  }

  return {render, isPowerlockInput};
})();
