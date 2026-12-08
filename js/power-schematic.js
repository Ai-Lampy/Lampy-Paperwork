/* Read-only paperwork generated from the current Power configuration. */
const LampyPowerSchematic = (() => {
  const h = value => escapeHtml(String(value ?? ''));
  const labelled = label => [label?.top, label?.bottom].filter(Boolean).join(' / ');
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
    function hop(d, connector, label) {
      visited.add(d);
      return '<li class="psHop"><div class="psFeedLine">' + cable(connector) +
        (label ? '<small>' + h(label) + '</small>' : '') + '</div>' + distroStage(d) + '</li>';
    }
    function route(origin, steps) {
      return '<ol class="psRoute"><li class="psOrigin">' + h(origin) + '</li>' + steps.join('') + '</ol>';
    }
    function savedBranches(parent) {
      let html = '';
      for (const child of LampyDistro.children(parent, app.distros)) {
        if (visited.has(child)) continue;
        const outlet = LampyDistro.outlets(parent).find(o => o.id === child.feed.outletId);
        const label = [outlet?.label || 'Unresolved outlet', child.feed.adaptor && 'Feed adaptor'].filter(Boolean).join(' · ');
        html += route(nameOf(parent), [hop(child, outlet?.connector, label)]) + savedBranches(child);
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
          loop.steps.push(hop(d, connector, nameOf(previous) + ' · Powerlock LOOPED out'));
          loop.distros.push(d);
        } else {
          const path = {distros: [d], steps: [hop(d, connector || supply.input, '')]};
          paths.push(path);
          if (isPowerlock) loop = path;
        }
      }
      const title = supply.name || 'Supply';
      const loopNote = paths.some(path => path.distros.length > 1) ? '<small>Planned Powerlock loops follow the supply assignment order.</small>' : '';
      return '<section class="psSource"><h3>' + h(title) + '</h3><p>' + h(supply.input || 'Supply unspecified') + '</p>' + loopNote +
        (paths.map(path => route(title, path.steps) + path.distros.map(savedBranches).join('')).join('') || '<p>No distros assigned.</p>') + '</section>';
    }
    let overview = info.powerSupplies.map(supplyDiagram).join('');
    function remaining(d, title) {
      if (visited.has(d)) return '';
      return route(title, [hop(d, inputConnector(d), '')]) + savedBranches(d);
    }
    overview += app.distros.filter(d => !d.feed).map(d => remaining(d, 'Unassigned supply')).join('');
    overview += app.distros.map(d => remaining(d, 'Unresolved feed')).join('');

    function distroStage(d) {
      const range = rangeByDistro.get(d);
      const socapex = d.catalogue?.type?.outputs?.find(o => o.id === 'socapex')?.connector || 'Socapex';
      const outputs = [];
      function output(connector, name, detail, child) {
        const destination = child ? '<a href="#ps-distro-' + app.distros.indexOf(child) + '">' + h(nameOf(child)) + '</a>' : '';
        return '<li class="psBranch psOutput"><span class="psLead">' + cable(connector) +
          '</span><div class="psTerminal"><b>' + h(name) + '</b>' +
          (detail ? '<small>' + h(detail) + '</small>' : '') +
          (destination ? '<small>Feeds ' + destination + '</small>' : '') + '</div></li>';
      }
      for (let i = 0; i < (range?.count || 0); i++) {
        const index = range.start + i;
        outputs.push(output(socapex, cleanSocaName(app.socaNames[index], index),
          'Circuits ' + (6 * i + 1) + '–' + (6 * i + 6)));
      }
      (d.auxGroups || []).forEach((group, g) => group.labels.forEach((label, i) => {
        outputs.push(output(group.connector, 'Aux ' + ((group.startNumber || 3 * g + 1) + i), labelled(label) || group.connector));
      }));
      for (const group of d.outputGroups || []) {
        for (const [i, label] of group.labels.slice(0, group.qty).entries()) {
          const outlet = label.outlet;
          const child = outlet && LampyDistro.children(d, app.distros).find(c => c.feed.outletId === outlet.id);
          const name = outlet?.name || group.type + ' ' + (i + 1);
          outputs.push(output(outlet?.connector || group.connector || group.type, name, label.text !== name && label.text, child));
        }
      }
      const protection = String(d.breakerList || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      if (!protection.length && range && d.rcbo) protection.push((range.count * 6) + ' × ' + d.rcbo + ' · Socapex ways');
      const details = [d.type, inputConnector(d), d.voltage, d.plock && 'P/Lock adaptor'].filter(Boolean).join(' · ');
      const breakers = protection.length ? protection : ['Unspecified'];
      const breakerBranch = '<li class="psBranch psProtection"><span class="psLead"></span><div class="psTerminal">' +
        '<b>Breakers</b><ul class="psBreakers">' + breakers.map(line => '<li>' + h(line) + '</li>').join('') + '</ul></div></li>';
      return '<div class="psStage"><div class="psNode" id="ps-distro-' + app.distros.indexOf(d) + '"><h4>' + h(nameOf(d)) +
        '</h4><small>' + h(details) + '</small></div><ul class="psBranches" aria-label="Breakers and outputs for ' +
        escapeAttr(nameOf(d)) + '">' + breakerBranch + outputs.join('') + '</ul></div>';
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
      popup.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><style>@page {size: A4 landscape; margin: 12mm}</style><title>' +
        h(ensureProjectInfo().file.projectName || 'Untitled Project') + ' — Power Schematic</title>' + styles + '</head><body class="psPrint">' + view.querySelector('.psDocument').outerHTML + '</body></html>');
      popup.addEventListener('load', () => { popup.focus(); popup.print(); }, {once: true});
      popup.document.close();
    });
  }

  return {render, isPowerlockInput};
})();
