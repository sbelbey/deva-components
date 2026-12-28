"use strict";Object.defineProperty(exports, "__esModule", {value: true});


var _chunkBD3QLCOTcjs = require('./chunk-BD3QLCOT.cjs');


var _chunkDBJIDNIYcjs = require('./chunk-DBJIDNIY.cjs');

// src/ui/charts/LineChart.tsx
var _recharts = require('recharts');

// src/ui/charts/ChartShell.tsx
var _react = require('react');

// src/ui/charts/scale.ts
var textWidth = (text) => text.length * 7;
var axisRoom = (text) => text.length * 8 + 8;
var clean = (value) => Number(value.toFixed(10));
function niceTicks(min, max, integers) {
  const top = max > min ? max : min + 1;
  const raw = (top - min) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  let step = [1, 2, 2.5, 5, 10].map((factor) => clean(factor * power)).find((candidate) => candidate >= raw && (!integers || candidate < 1 || Number.isInteger(candidate)));
  if (integers) step = Math.max(1, step);
  const first = Math.floor(min / step + 1e-9);
  const last = Math.ceil(top / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) => clean((first + i) * step));
}
function tickIndexes(count, fit) {
  if (count <= fit || count < 3) return Array.from({ length: count }, (_, i) => i);
  const step = Math.ceil((count - 1) / (Math.max(fit, 2) - 1));
  const indexes = [0];
  for (let i = step; i < count - 1; i += step) indexes.push(i);
  const last = indexes[indexes.length - 1];
  if (last > 0 && count - 1 - last < step) indexes.pop();
  indexes.push(count - 1);
  return indexes;
}
function compactNumber(value) {
  const size = Math.abs(value);
  if (size >= 1e6) return `${_chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, value / 1e6, { decimals: 1 })} M`;
  if (size >= 1e4) return `${_chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, value / 1e3, { decimals: 1 })} mil`;
  return _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, value, { decimals: 2 });
}

// src/ui/charts/ChartShell.tsx
var _jsxruntime = require('react/jsx-runtime');
var plain = (value) => _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, value, { decimals: 2 });
function ChartShell({
  data,
  x,
  xFormat,
  xLabel,
  series,
  yFormat,
  max,
  labelSuffix,
  legendMark,
  empty = "No hay datos para mostrar",
  hidden,
  onToggleSeries,
  loading,
  draw,
  ...card
}) {
  const [ownHidden, setOwnHidden] = _react.useState.call(void 0, []);
  const off = hidden != null ? hidden : ownHidden;
  if (series.length > max) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChartCard, { ...card, height: "auto", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { role: "alert", className: "text-sm text-deva-ink", children: `Se pueden comparar hasta ${max} series y llegaron ${series.length}. Eleg\xED menos o junt\xE1 el resto en \xABOtros\xBB.` }) });
  }
  const read = (row, key) => {
    const value = row[key];
    return typeof value === "number" && Number.isFinite(value) ? value : null;
  };
  const all = series.map((item, index) => ({
    ...item,
    color: _chunkBD3QLCOTcjs.chartColor.call(void 0, index),
    values: data.map((row) => read(row, item.key))
  }));
  const labels = data.map((row) => {
    var _a;
    return xFormat ? xFormat(row[x], row) : String((_a = row[x]) != null ? _a : "");
  });
  const format = (value) => value === null ? "\u2014" : (yFormat != null ? yFormat : plain)(value);
  const visible = all.filter((item) => !off.includes(item.key));
  const nothing = !all.some((item) => item.values.some((value) => value !== null));
  const rows = labels.map((label, index) => {
    const suffix = labelSuffix == null ? void 0 : labelSuffix(index);
    return { index, label: suffix ? `${label} (${suffix})` : label };
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _chunkBD3QLCOTcjs.ChartCard,
    {
      ...card,
      loading,
      series,
      hidden: off,
      legendMark,
      onToggleSeries: (key) => {
        setOwnHidden(off.includes(key) ? off.filter((other) => other !== key) : [...off, key]);
        onToggleSeries == null ? void 0 : onToggleSeries(key);
      },
      empty: nothing ? empty : void 0,
      table: {
        rows,
        columns: [
          { key: "x", header: xLabel, cell: (row) => row.label },
          ...visible.map((item) => ({
            key: `s-${item.key}`,
            header: item.label,
            numeric: true,
            cell: (row) => format(item.values[row.index])
          }))
        ]
      },
      children: nothing ? null : draw({ labels, series: visible, format, axisFormat: yFormat != null ? yFormat : compactNumber })
    }
  );
}

// src/ui/charts/Plot.tsx








var useBrowserLayoutEffect = typeof window === "undefined" ? _react.useEffect : _react.useLayoutEffect;
function useWidth() {
  const ref = _react.useRef.call(void 0, null);
  const [width, setWidth] = _react.useState.call(void 0, 600);
  useBrowserLayoutEffect(() => {
    const node = ref.current;
    if (!node) return void 0;
    if (node.clientWidth > 0) setWidth(node.clientWidth);
    if (typeof ResizeObserver === "undefined") return void 0;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}
var STEPS = { ArrowLeft: -1, ArrowRight: 1 };
var VERTICAL_STEPS = { ...STEPS, ArrowUp: -1, ArrowDown: 1 };
function Plot({
  plotRef,
  title,
  count,
  width,
  height,
  horizontal = false,
  indexAt,
  anchor,
  guide,
  guideClass,
  heading,
  rows,
  format,
  announce,
  children
}) {
  const hintId = _react.useId.call(void 0, );
  const [active, setActive] = _react.useState.call(void 0, null);
  const index = active && active.index < count ? active.index : null;
  const onKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const step = (horizontal ? VERTICAL_STEPS : STEPS)[event.key];
    let next;
    if (step) next = index === null ? step > 0 ? 0 : count - 1 : Math.min(count - 1, Math.max(0, index + step));
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else if (event.key === "Escape" && index !== null) {
      event.preventDefault();
      event.stopPropagation();
      setActive(null);
      return;
    } else return;
    event.preventDefault();
    setActive({ index: next, keyboard: true });
  };
  const onPointer = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    setActive({ index: indexAt(event.clientX - box.left, event.clientY - box.top), keyboard: false });
  };
  const tooltip = () => {
    if (index === null) return null;
    const { x, y } = anchor(index);
    const style = horizontal ? {
      right: 4,
      maxWidth: Math.min(240, width - 8),
      ...y < height / 2 ? { top: y + 16 } : { bottom: height - y + 16 }
    } : x <= width / 2 ? { top: 4, left: x + 12, maxWidth: Math.min(240, width - x - 12) } : { top: 4, right: width - x + 12, maxWidth: Math.min(240, x - 12) };
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        "data-chart-tooltip": "",
        "aria-hidden": "true",
        style,
        className: "pointer-events-none absolute z-10 w-max rounded-deva border border-deva-line bg-deva-surface px-2.5 py-2 text-xs text-deva-ink-soft shadow-deva-md",
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "mb-1 font-semibold text-deva-ink", children: heading(index) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { children: [...rows(index)].sort((a, b) => {
            var _a, _b;
            return ((_a = b.value) != null ? _a : -Infinity) - ((_b = a.value) != null ? _b : -Infinity);
          }).map((row) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { style: { backgroundColor: row.color }, className: "inline-block h-0.5 w-3 shrink-0 rounded-full" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "font-semibold text-deva-ink tabular-nums", children: row.value === null ? "Sin dato" : format(row.value) }),
            " ",
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: row.label })
          ] }, row.key)) })
        ]
      }
    );
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: plotRef,
        "data-chart-plot": "",
        role: "application",
        "aria-label": `${title}: gr\xE1fico`,
        "aria-describedby": hintId,
        tabIndex: 0,
        onKeyDown,
        onPointerMove: onPointer,
        onPointerDown: onPointer,
        onPointerLeave: (event) => event.pointerType !== "touch" && setActive(null),
        onBlur: () => setActive(null),
        style: { height },
        className: "relative rounded-deva text-xs text-deva-ink-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-deva-brand",
        children: [
          index !== null && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-chart-guide": "", "aria-hidden": "true", style: guide(index), className: `absolute ${guideClass}` }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "aria-hidden": "true", className: "absolute inset-0 overflow-hidden", children }),
          tooltip()
        ]
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: hintId, className: "sr-only", children: "Us\xE1 las flechas para recorrer los datos." }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "status", className: "sr-only", children: (active == null ? void 0 : active.keyboard) && index !== null ? announce(index) : "" })
  ] });
}

// src/ui/charts/LineChart.tsx


var TOP = 8;
var X_AXIS = 24;
var NOTE = 20;
function boundedTicks([low, high], integers) {
  const all = niceTicks(low, high, integers);
  const margin = (all[1] - all[0]) / 2;
  return [low, ...all.filter((tick) => tick - low >= margin && high - tick >= margin), high];
}
function Lines({
  title,
  height,
  plotted,
  partialLast,
  yDomain
}) {
  const [ref, width] = useWidth();
  const { labels, series, format, axisFormat } = plotted;
  const count = labels.length;
  const numbers = series.flatMap((item) => item.values).filter((value) => value !== null);
  const integers = numbers.every(Number.isInteger);
  const ticks = yDomain ? boundedTicks(yDomain, integers) : niceTicks(Math.min(0, ...numbers), Math.max(0, ...numbers), integers);
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const axisWidth = Math.max(
    ...ticks.map((tick) => axisRoom(axisFormat(tick))),
    // La primera etiqueta va centrada en el borde del dibujo: necesita su mitad.
    textWidth(labels[0]) / 2 + 2
  );
  const inner = height - TOP - X_AXIS;
  const yOf = (value) => TOP + (1 - (value - low) / (high - low)) * inner;
  const ends = series.map((item) => item.values[count - 1]);
  const nameWidth = Math.max(0, ...series.map((item) => textWidth(item.label)));
  const heights = ends.map((value) => value === null ? 0 : yOf(value)).sort((a, b) => a - b);
  const named = series.length >= 2 && series.length <= 4 && width >= 480 && nameWidth <= 140 && ends.every((value) => value !== null) && heights.every((y, i) => i === 0 || y - heights[i - 1] >= 16);
  const right = named ? nameWidth + 12 : textWidth(labels[count - 1]) / 2 + 2;
  const plotWidth = Math.max(1, width - axisWidth - right);
  const xOf = (i) => axisWidth + (count > 1 ? i * plotWidth / (count - 1) : plotWidth / 2);
  const labelWidth = Math.max(...labels.map(textWidth)) + 12;
  const xTicks = tickIndexes(count, Math.floor(plotWidth / labelWidth) + 1);
  const cut = partialLast !== void 0;
  const rows = labels.map((_, i) => {
    const row = { i };
    for (const item of series) {
      row[item.key] = cut && i === count - 1 ? null : item.values[i];
      if (cut) row[`${item.key}-parcial`] = i >= count - 2 ? item.values[i] : null;
    }
    return row;
  });
  const dot = (values, color, partial) => (
    // `any`: recharts no exporta el tipo de estas props.
    ({ cx, cy, index }) => {
      const last = partialLast !== void 0 && index === count - 1;
      const alone = values[index - 1] == null && values[index + 1] == null;
      const show = values[index] !== null && (count <= 24 || alone || last) && (partial ? last : !(cut && last));
      if (!show) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "g", {}, index);
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "circle",
        {
          "data-dot": last ? "hueco" : "lleno",
          cx,
          cy,
          r: 5,
          strokeWidth: 2,
          fill: last ? "var(--deva-surface)" : color,
          stroke: last ? color : "var(--deva-surface)"
        },
        index
      );
    }
  );
  const suffix = (i) => partialLast !== void 0 && i === count - 1 ? partialLast : void 0;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      Plot,
      {
        plotRef: ref,
        title,
        count,
        width,
        height,
        indexAt: (x) => count > 1 ? Math.min(count - 1, Math.max(0, Math.round((x - axisWidth) * (count - 1) / plotWidth))) : 0,
        anchor: (i) => ({ x: xOf(i), y: TOP }),
        guide: (i) => ({ left: xOf(i), top: TOP, height: inner }),
        guideClass: "w-px bg-deva-ink-soft/50",
        heading: (i) => suffix(i) ? `${labels[i]} \xB7 ${suffix(i)}` : labels[i],
        rows: (i) => series.map((item) => ({ ...item, value: item.values[i] })),
        format,
        announce: (i) => `${labels[i]}${suffix(i) ? ` (${suffix(i)})` : ""}: ${series.map((item) => `${item.label} ${item.values[i] === null ? "Sin dato" : format(item.values[i])}`).join(", ")}`,
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            _recharts.LineChart,
            {
              width,
              height,
              data: rows,
              margin: { top: TOP, right, bottom: 0, left: 0 },
              accessibilityLayer: false,
              children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _recharts.CartesianGrid, { vertical: false, stroke: "var(--deva-line)" }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  _recharts.XAxis,
                  {
                    dataKey: "i",
                    height: X_AXIS,
                    ticks: xTicks,
                    interval: 0,
                    tickLine: false,
                    stroke: "var(--deva-line)",
                    tick: ({ x, y, payload }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "text", { "data-tick": "x", x, y, dy: 10, textAnchor: "middle", fill: "var(--deva-ink-soft)", children: labels[payload.value] })
                  }
                ),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  _recharts.YAxis,
                  {
                    type: "number",
                    width: axisWidth,
                    domain: [low, high],
                    ticks,
                    interval: 0,
                    allowDataOverflow: true,
                    tickLine: false,
                    axisLine: false,
                    tick: ({ y, payload }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                      "text",
                      {
                        "data-tick": "y",
                        x: axisWidth - 6,
                        y,
                        dy: 4,
                        textAnchor: "end",
                        fill: "var(--deva-ink-soft)",
                        className: "tabular-nums",
                        children: axisFormat(payload.value)
                      }
                    )
                  }
                ),
                series.flatMap((item) => {
                  const common = {
                    stroke: item.color,
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    activeDot: false,
                    isAnimationActive: false
                  };
                  const line = /* @__PURE__ */ _react.createElement.call(void 0, _recharts.Line, { ...common, key: item.key, dataKey: item.key, dot: dot(item.values, item.color, false) });
                  if (!cut) return [line];
                  return [
                    line,
                    /* @__PURE__ */ _react.createElement.call(void 0, 
                      _recharts.Line,
                      {
                        ...common,
                        key: `${item.key}-parcial`,
                        dataKey: `${item.key}-parcial`,
                        strokeDasharray: "4 5",
                        dot: dot(item.values, item.color, true)
                      }
                    )
                  ];
                })
              ]
            }
          ),
          named && series.map((item, i) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              "data-end-label": "",
              style: { left: width - right + 10, top: yOf(ends[i]) - 8 },
              className: "absolute leading-4 whitespace-nowrap",
              children: item.label
            },
            item.key
          ))
        ]
      }
    ),
    partialLast !== void 0 && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { style: { height: NOTE }, className: "flex items-end gap-1.5 text-xs text-deva-ink-soft", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "mb-2 w-4 border-t-2 border-dashed border-current" }),
      partialLast
    ] })
  ] });
}
function LineChart({
  partialLast,
  yDomain,
  height = 280,
  xLabel = "Per\xEDodo",
  ...props
}) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    ChartShell,
    {
      ...props,
      xLabel,
      height,
      max: 6,
      legendMark: "line",
      labelSuffix: (i) => partialLast !== void 0 && i === props.data.length - 1 ? partialLast : void 0,
      draw: (plotted) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        Lines,
        {
          title: props.title,
          height: partialLast === void 0 ? height : height - NOTE,
          plotted,
          partialLast,
          yDomain
        }
      )
    }
  );
}

// src/ui/charts/BarChart.tsx


var X_AXIS2 = 24;
var GAP = 2;
var MAX_BAR = 24;
function barPath(x, y, w, h, r, side) {
  const [tl, tr, br, bl] = {
    top: [r, r, 0, 0],
    right: [0, r, r, 0],
    bottom: [0, 0, r, r],
    left: [r, 0, 0, r]
  }[side];
  const arc = (radius, dx, dy) => radius ? `a${radius},${radius} 0 0 1 ${dx},${dy}` : "";
  return [
    `M${x + tl},${y}`,
    `H${x + w - tr}`,
    arc(tr, tr, tr),
    `V${y + h - br}`,
    arc(br, -br, br),
    `H${x + bl}`,
    arc(bl, -bl, -bl),
    `V${y + tl}`,
    arc(tl, tl, -tl),
    "Z"
  ].join("");
}
function Bars({
  title,
  height,
  plotted,
  horizontal,
  stacked,
  labelled,
  highlighted
}) {
  const [ref, width] = useWidth();
  const { labels, series, format, axisFormat } = plotted;
  const count = labels.length;
  const sums = labels.flatMap((_, i) => {
    const values = series.map((item) => {
      var _a;
      return (_a = item.values[i]) != null ? _a : 0;
    });
    if (!stacked) return values;
    return [
      values.filter((v) => v > 0).reduce((a, b) => a + b, 0),
      values.filter((v) => v < 0).reduce((a, b) => a + b, 0)
    ];
  });
  const integers = series.every((item) => item.values.every((v) => v === null || Number.isInteger(v)));
  const ticks = niceTicks(Math.min(0, ...sums), Math.max(0, ...sums), integers);
  const domain = [ticks[0], ticks[ticks.length - 1]];
  const negative = domain[0] < 0;
  const valueWidth = labelled ? Math.max(0, ...series[0].values.map((v) => v === null ? 0 : textWidth(format(v)))) : 0;
  const fewEnough = labelled && count <= 12;
  const longest = Math.max(...labels.map(textWidth));
  const categoryWidth = Math.min(longest, width * 0.4);
  const chars = Math.max(2, Math.floor(categoryWidth / 7));
  const short = (label) => label.length > chars ? `${label.slice(0, chars - 1).trimEnd()}\u2026` : label;
  const axisWidth = horizontal ? categoryWidth + 10 + (negative && fewEnough ? valueWidth : 0) : Math.max(...ticks.map((tick) => axisRoom(axisFormat(tick))));
  const overflow = textWidth(labels[count - 1]) / 2 - (width - axisWidth) / count / 2;
  const right = horizontal ? Math.max(textWidth(axisFormat(domain[1])) / 2, fewEnough ? valueWidth + 8 : 0) + 2 : Math.max(4, overflow + 4);
  const top = !horizontal && fewEnough ? 18 : 8;
  const xAxisHeight = !horizontal && negative && fewEnough ? X_AXIS2 + 14 : X_AXIS2;
  const plotWidth = Math.max(1, width - axisWidth - right);
  const plotHeight = height - top - xAxisHeight;
  const band = (horizontal ? plotHeight : plotWidth) / count;
  const perBand = stacked ? 1 : Math.max(1, series.length);
  const barSize = Math.min(MAX_BAR, Math.max(1, Math.floor((band * 0.8 - GAP * (perBand - 1)) / perBand)));
  const showValues = fewEnough && (horizontal || valueWidth <= band);
  const categoryTicks = horizontal ? tickIndexes(count, Math.floor(plotHeight / 16)) : tickIndexes(count, Math.floor(plotWidth / (longest + 12)));
  const valueTicks = horizontal ? tickIndexes(
    ticks.length,
    Math.floor(plotWidth / (Math.max(...ticks.map((t) => textWidth(axisFormat(t)))) + 12))
  ).map((i) => ticks[i]) : ticks;
  const rows = labels.map((_, i) => {
    const row = { i };
    for (const item of series) row[item.key] = item.values[i];
    return row;
  });
  const bandStart = (i) => (horizontal ? top : axisWidth) + i * band;
  const shape = (seriesIndex) => (
    // `any`: recharts no exporta el tipo de estas props.
    (props) => {
      const index = props.payload.i;
      const item = series[seriesIndex];
      const value = item.values[index];
      if (value === null) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "g", {});
      let x = Math.min(props.x, props.x + props.width);
      let y = Math.min(props.y, props.y + props.height);
      let w = Math.abs(props.width);
      let h = Math.abs(props.height);
      const up = value >= 0;
      const sameSide = (other) => {
        var _a, _b;
        return up ? ((_a = other.values[index]) != null ? _a : 0) > 0 : ((_b = other.values[index]) != null ? _b : 0) < 0;
      };
      const isEnd = !stacked || !series.slice(seriesIndex + 1).some(sameSide);
      if (stacked && series.slice(0, seriesIndex).some(sameSide)) {
        if (horizontal) {
          w = Math.max(1, w - GAP);
          if (up) x += GAP;
        } else {
          h = Math.max(1, h - GAP);
          if (!up) y += GAP;
        }
      }
      const radius = isEnd ? Math.min(4, horizontal ? w : h, (horizontal ? h : w) / 2) : 0;
      const side = horizontal ? up ? "right" : "left" : up ? "top" : "bottom";
      const tone = highlighted ? highlighted[index] ? "destacada" : "apagada" : void 0;
      return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "g", { children: [
        value !== 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "path",
          {
            "data-bar": "",
            "data-tone": tone,
            "data-x": x,
            "data-y": y,
            "data-width": w,
            "data-height": h,
            "data-round": radius,
            d: barPath(x, y, w, h, radius, side),
            fill: tone ? tone === "destacada" ? "var(--deva-action)" : "var(--deva-ink-soft)" : item.color,
            fillOpacity: tone === "apagada" ? 0.4 : void 0
          }
        ),
        showValues && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "text",
          {
            "data-value": "",
            x: horizontal ? up ? x + w + 6 : x - 6 : x + w / 2,
            y: horizontal ? y + h / 2 + 4 : up ? y - 5 : y + h + 13,
            textAnchor: horizontal ? up ? "start" : "end" : "middle",
            fill: "var(--deva-ink-soft)",
            className: "tabular-nums",
            children: format(value)
          }
        )
      ] });
    }
  );
  const categoryTick = ({ x, y, payload }) => horizontal ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "text", { "data-tick": "y", x: categoryWidth, y, dy: 4, textAnchor: "end", fill: "var(--deva-ink-soft)", children: short(labels[payload.value]) }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "text", { "data-tick": "x", x, y, dy: xAxisHeight - 14, textAnchor: "middle", fill: "var(--deva-ink-soft)", children: labels[payload.value] });
  const valueTick = ({ x, y, payload }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "text",
    {
      "data-tick": horizontal ? "x" : "y",
      x: horizontal ? x : axisWidth - 6,
      y,
      dy: horizontal ? 10 : 4,
      textAnchor: horizontal ? "middle" : "end",
      fill: "var(--deva-ink-soft)",
      className: "tabular-nums",
      children: axisFormat(payload.value)
    }
  );
  const categoryAxis = {
    dataKey: "i",
    type: "category",
    ticks: categoryTicks,
    interval: 0,
    tickLine: false,
    stroke: "var(--deva-line)",
    tick: categoryTick
  };
  const valueAxis = {
    type: "number",
    domain,
    ticks: valueTicks,
    interval: 0,
    tickLine: false,
    axisLine: false,
    tick: valueTick
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Plot,
    {
      plotRef: ref,
      title,
      count,
      width,
      height,
      horizontal,
      indexAt: (x, y) => Math.min(count - 1, Math.max(0, Math.floor(((horizontal ? y - top : x - axisWidth) || 0) / band))),
      anchor: (i) => horizontal ? { x: width, y: bandStart(i) + band / 2 } : { x: bandStart(i) + band / 2, y: top },
      guide: (i) => horizontal ? { top: bandStart(i), height: band, left: axisWidth, width: plotWidth } : { left: bandStart(i), width: band, top, height: plotHeight },
      guideClass: "bg-deva-action/10",
      heading: (i) => labels[i],
      rows: (i) => series.map((item) => ({
        ...item,
        value: item.values[i],
        color: highlighted ? highlighted[i] ? "var(--deva-action)" : "var(--deva-ink-soft)" : item.color
      })),
      format,
      announce: (i) => `${labels[i]}: ${series.map((item) => `${item.label} ${item.values[i] === null ? "Sin dato" : format(item.values[i])}`).join(", ")}`,
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        _recharts.BarChart,
        {
          width,
          height,
          data: rows,
          layout: horizontal ? "vertical" : "horizontal",
          margin: { top, right, bottom: 0, left: 0 },
          barGap: GAP,
          accessibilityLayer: false,
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _recharts.CartesianGrid, { vertical: horizontal, horizontal: !horizontal, stroke: "var(--deva-line)" }),
            horizontal ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _recharts.XAxis, { ...valueAxis, height: xAxisHeight }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _recharts.XAxis, { ...categoryAxis, height: xAxisHeight }),
            horizontal ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _recharts.YAxis, { ...categoryAxis, width: axisWidth }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _recharts.YAxis, { ...valueAxis, width: axisWidth }),
            series.map((item, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              _recharts.Bar,
              {
                dataKey: item.key,
                stackId: stacked ? "pila" : void 0,
                barSize,
                shape: shape(index),
                isAnimationActive: false
              },
              item.key
            ))
          ]
        }
      )
    }
  );
}
function BarChart({
  layout = "vertical",
  stacked = false,
  highlight,
  height = 280,
  xLabel = "Categor\xEDa",
  ...props
}) {
  const single = props.series.length === 1;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    ChartShell,
    {
      ...props,
      xLabel,
      height,
      max: stacked ? 6 : 3,
      legendMark: "rect",
      draw: (plotted) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        Bars,
        {
          title: props.title,
          height,
          plotted,
          horizontal: layout === "horizontal",
          stacked,
          labelled: single,
          highlighted: single && highlight ? props.data.map(highlight) : void 0
        }
      )
    }
  );
}



exports.BarChart = BarChart; exports.LineChart = LineChart;
