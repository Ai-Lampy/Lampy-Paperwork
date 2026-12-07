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

  function markup(ranges) {
    const info = ensureProjectInfo();
    const supplies = info.powerSupplies;
    const cables = new Map();
    const duplicates = powerSheetDuplicateFixIds(ranges);
    const visited = new Set();
    function cable(connector) {
      const name = String(connector || '').trim();
      if (!name) return '';
      if (!cables.has(name)) cables.set(name, cableLetter(cables.size));
      return '<span class="psCable" title="' + escapeAttr(name) + '">' + cables.get(name) + '</span>';
    }

    const rangeByDistro = new Map(ranges.map(range => [range.d, range]));
    const socaConnector = d => d.catalogue?.type?.outputs?.find(output => output.id === 'socapex')?.connector || 'Socapex';

    function distroBranch(d) {
      if (visited.has(d)) return '';
      visited.add(d);
      const parent = LampyDistro.parent(d, app.distros);
      const outlet = parent && LampyDistro.outlets(parent).find(o => o.id === d.feed.outletId);
      const feedBadge = cable(outlet?.connector || d.inputConnector);
      const range = rangeByDistro.get(d);
      const outputs = [];
      if (range) {
        const connector = socaConnector(d);
        outputs.push('<li><a class="psNode psBank" href="#ps-distro-' + range.idx + '">' +
          cable(connector) + '<div><b>' + range.count + ' × ' + h(connector) +
          '</b><small>RCBO 1–' + range.count * 6 + '</small></div></a></li>');
      }
      const children = outputs.join('') + LampyDistro.children(d, app.distros).map(distroBranch).join('');
      const details = [outlet?.label, d.inputConnector, d.feed?.adaptor && 'Feed adaptor', d.plock && 'P/Lock adaptor'].filter(Boolean);
      return '<li><div class="psNode">' + feedBadge + '<div><b>' + h(nameOf(d)) +
        '</b><small>' + h(details.join(' · ') || 'Input connector unspecified') +
        '</small></div></div>' + (children ? '<ul>' + children + '</ul>' : '') + '</li>';
    }

    function source(name, detail, branches) {
      return '<section class="psSource"><div class="psOrigin"><b>' + h(name) + '</b><small>' +
        h(detail) + '</small></div>' + (branches ? '<ul class="psTree">' + branches + '</ul>' :
        '<p>No distros assigned.</p>') + '</section>';
    }

    let overview = supplies.map(supply => {
      const roots = (supply.distros || []).map(i => app.distros[i]).filter(d => d && !d.feed);
      const totals = powerSupplyTotals(supply, ranges);
      const phases = LampyCore.singlePhase(supply.input) ? ['p1'] : ['p1', 'p2', 'p3'];
      const load = phases.map((key, i) => 'L' + (i + 1) + ' ' + formatPhaseAmps(totals[key])).join(' · ');
      return source(supply.name || 'Supply', [supply.input || 'Supply unspecified', load].join(' · '), roots.map(distroBranch).join(''));
    }).join('');
    const unattached = app.distros.filter(d => !d.feed && !visited.has(d)).map(distroBranch).join('');
    if (unattached) overview += source('Unassigned supply', 'Assign the feed in Power Calcs.', unattached);
    const unresolved = app.distros.filter(d => !visited.has(d)).map(distroBranch).join('');
    if (unresolved) overview += source('Unresolved feed', 'Check the saved distro connections.', unresolved);

    function schedule(range) {
      const d = range.d;
      const rows = powerSheetRowsForRange(range);
      const config = powerDistroConfiguration(range);
      const branch = cable(socaConnector(d));
      const phase = (index, aux = false) => 'L' + (LampyCore.phaseIndex(config, index, aux) + 1);
      const bodies = [];
      for (let s = 0; s < range.count; s++) {
        const index = range.start + s;
        const lines = rows.slice(s * 6, s * 6 + 6).map((row, way) => {
          const circuit = s * 6 + way;
          const load = powerSheetRowResults(row, distroVoltage(d), duplicates);
          const destinations = load.slots.flatMap((slot, i) => row.fixIds[i] ?
            [[row.fixIds[i], slot.type, slot.position].filter(Boolean).join(' · ')] : []);
          const label = labelled(app.labels[index * 6 + way]);
          return '<tr>' + (way === 0 ? '<th scope="rowgroup" rowspan="6">' + branch + ' ' +
            h(cleanSocaName(app.socaNames[index], index)) + '</th>' : '') +
            '<td>' + (circuit + 1) + ' / ' + (way + 1) + '</td><td>' + h(d.rcbo || '—') +
            '</td><td>' + h(phase(circuit)) + '</td><td>' + h(label || '—') +
            '</td><td>' + (destinations.map(h).join('<br>') || '—') + '</td><td>' +
            h(load.incomplete ? 'Incomplete' : formatAmpsValue(load.amps) || '—') + '</td></tr>';
        });
        bodies.push('<tbody>' + lines.join('') + '</tbody>');
      }
      const extra = [];
      for (const [g, group] of d.auxGroups.entries()) {
        for (const [i, label] of group.labels.entries()) {
          extra.push([group.connector, 'Aux ' + ((group.startNumber || g * 3 + 1) + i), phase(g * 3 + i, true), labelled(label)]);
        }
      }
      for (const group of d.outputGroups) {
        for (const [i, label] of group.labels.slice(0, group.qty).entries()) {
          const outlet = label.outlet;
          const child = outlet && LampyDistro.children(d, app.distros).find(c => c.feed.outletId === outlet.id);
          extra.push([outlet?.connector || group.connector, outlet?.name || group.type + ' ' + (i + 1),
            outlet?.phases ? outlet.phases + 'φ' : '', [label.text, child && 'Feeds ' + nameOf(child)].filter(Boolean).join(' · ')]);
        }
      }
      const supply = distroAssignedSupply(d);
      const parent = LampyDistro.parent(d, app.distros);
      const feedOutlet = parent && LampyDistro.outlets(parent).find(o => o.id === d.feed.outletId);
      const input = d.feed ? feedOutlet?.connector : supply?.input || d.input;
      const upstream = parent ? nameOf(parent) : supply?.name || 'Unassigned';
      const adaptor = distroAdaptorPresentation(d, distroFeedValue(d));
      const specs = [d.type, d.inputConnector, d.voltage, d.phasing, adaptor?.note].filter(Boolean);
      const continuation = '<tr class="psPrintDistro"><th colspan="7">' + h(nameOf(d)) + ' · RCBO outputs</th></tr>';
      return '<section class="psSchedule" id="ps-distro-' + range.idx + '"><h3>' + h(nameOf(d)) + '</h3><p>Feed: ' + h(upstream) +
        ' · Supply specification: ' + h(input || 'Unspecified') + '</p><p>' + h(specs.join(' · ')) +
        '</p><table><thead>' + continuation + '<tr><th>Socapex</th><th>RCBO / Way</th><th>Protection</th><th>Phase</th><th>Label</th><th>Patched fixtures / position</th><th>Load</th></tr></thead>' +
        bodies.join('') + '</table>' + (extra.length ? '<h4>Additional outputs</h4><table><thead><tr><th>Connection</th><th>Outlet</th><th>Phase</th><th>Label / destination</th></tr></thead><tbody>' +
        extra.map(([connector, outlet, phaseText, destination]) => '<tr><td>' + cable(connector) + ' ' +
          h(connector || 'Unspecified') + '</td><td>' + h(outlet) + '</td><td>' + h(phaseText || '—') +
          '</td><td>' + h(destination || '—') + '</td></tr>').join('') + '</tbody></table>' : '') + '</section>';
    }

    const schedules = ranges.map(schedule).join('');
    const key = [...cables].map(([connector, code]) => '<li><span class="psCable">' + code + '</span> ' + h(connector) + '</li>').join('');
    return '<article class="psDocument"><header><h2>Power Schematic</h2><p>' + h(info.file.projectName || 'Untitled Project') +
      '</p></header>' + (overview || '<p>Add a supply or distro in Power Calcs to start the schematic.</p>') +
      (key ? '<section class="psKey"><h3>Cable key</h3><ul>' + key + '</ul></section>' : '') + schedules + '</article>';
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

  return {render};
})();
