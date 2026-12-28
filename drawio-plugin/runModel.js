/**
 * runModel.js - proof-of-concept draw.io plugin for dLab.
 *
 * Adds "Run model" to the Extras menu. When chosen, the plugin
 *   1. reads the diagram (boxes = objects, arrows = relations),
 *   2. walks through every arrow, one at a time,
 *   3. highlights sender, arrow and receiver, and writes a line to a log window.
 *
 * It does not change the diagram (no undo entries are created).
 */
Draw.loadPlugin(function (ui) {
    var graph = ui.editor.graph;
    var model = graph.getModel();

    // ---------- 1. Read the model ----------

    // Turn a cell's label (which may contain HTML) into plain text.
    function textOf(cell) {
        var html = graph.convertValueToString(cell) || '';
        var div = document.createElement('div');
        div.innerHTML = html.replace(/<br\s*\/?>/gi, ' ');
        return (div.textContent || '').replace(/\s+/g, ' ').trim() || '(unnamed)';
    }

    function readModel() {
        var objects = [], relations = [];
        var cells = model.getDescendants(model.getRoot());
        for (var i = 0; i < cells.length; i++) {
            var c = cells[i];
            if (model.isEdge(c)) {
                var s = model.getTerminal(c, true);
                var t = model.getTerminal(c, false);
                if (s && t) {
                    relations.push({ cell: c, from: s, to: t, label: textOf(c) === '(unnamed)' ? '' : textOf(c) });
                }
            } else if (model.isVertex(c)) {
                objects.push(c);
            }
        }
        return { objects: objects, relations: relations };
    }

    // ---------- 2. A small log window ----------

    function openLog() {
        var div = document.createElement('div');
        div.style.cssText = 'padding:10px;height:100%;box-sizing:border-box;overflow:auto;' +
            'font:13px monospace;white-space:pre-wrap;';
        ui.showDialog(div, 460, 320, true, true);
        return function (line) {
            div.appendChild(document.createTextNode(line + '\n'));
            div.scrollTop = div.scrollHeight;
        };
    }

    // ---------- 3. Run: highlight step by step ----------

    var running = false;

    function highlight(cell, color) {
        var state = graph.view.getState(cell);
        if (!state) return null;
        var h = new mxCellHighlight(graph, color, 4);
        h.highlight(state);
        return h;
    }

    function run() {
        if (running) return;
        var m = readModel();
        var log = openLog();

        log('Model: ' + m.objects.length + ' boxes, ' + m.relations.length + ' arrows.');
        if (m.relations.length === 0) {
            log('Nothing to run. Draw some boxes and connect them with arrows.');
            return;
        }
        log('');

        running = true;
        var step = 0;

        function next() {
            if (step >= m.relations.length) {
                log('\nDone.');
                running = false;
                return;
            }
            var r = m.relations[step++];
            var a = textOf(r.from), b = textOf(r.to);
            log(step + '. ' + a + ' --' + (r.label ? ' ' + r.label + ' ' : '') + '--> ' + b);

            var hs = [highlight(r.from, '#00a000'), highlight(r.cell, '#e08000'), highlight(r.to, '#0060ff')];
            window.setTimeout(function () {
                for (var i = 0; i < hs.length; i++) if (hs[i]) hs[i].destroy();
                next();
            }, 900);
        }
        next();
    }

    // ---------- 4. Add the menu item ----------

    mxResources.parse('runModel=Run model');
    ui.actions.addAction('runModel', run);

    var extras = ui.menus.get('extras');
    var oldFunct = extras.funct;
    extras.funct = function (menu, parent) {
        oldFunct.apply(this, arguments);
        ui.menus.addMenuItems(menu, ['-', 'runModel'], parent);
    };
});
