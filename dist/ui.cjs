"use strict";Object.defineProperty(exports, "__esModule", {value: true});













var _chunkLQWXOLNUcjs = require('./chunk-LQWXOLNU.cjs');




















































































var _chunkBD3QLCOTcjs = require('./chunk-BD3QLCOT.cjs');



var _chunkDBJIDNIYcjs = require('./chunk-DBJIDNIY.cjs');

// src/ui/primitives/ColorModeSwitch.tsx
var _jsxruntime = require('react/jsx-runtime');
function Sun() {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "svg", { viewBox: "0 0 24 24", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
  ] });
}
function Moon() {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "svg", { viewBox: "0 0 24 24", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" }) });
}
function ColorModeSwitch({
  mode,
  onChange,
  label = "Modo oscuro",
  hideLabel = false,
  disabled = false,
  className
}) {
  const dark = mode === "dark";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": dark,
      disabled,
      title: hideLabel ? dark ? "Modo claro" : "Modo oscuro" : void 0,
      onClick: () => onChange(dark ? "light" : "dark"),
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "inline-flex items-center gap-2 rounded-full text-sm font-medium text-deva-ink-soft transition-colors hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action disabled:opacity-50",
        className
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "span",
          {
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-deva-line transition-colors duration-200",
              dark ? "bg-deva-chip-bg" : "bg-deva-surface-2"
            ),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "span",
              {
                className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "absolute left-0.5 flex size-6 items-center justify-center rounded-full shadow-deva-sm transition-transform duration-200 ease-out motion-reduce:transition-none",
                  dark ? "translate-x-5 bg-deva-action text-deva-on-action" : "translate-x-0 bg-deva-surface text-deva-warn"
                ),
                children: dark ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Moon, {}) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Sun, {})
              }
            )
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, hideLabel && "sr-only"), children: label })
      ]
    }
  );
}

// src/ui/primitives/FileDropzone.tsx
var _react = require('react');

function FileDropzone({
  label,
  accept,
  extension,
  onFile,
  onReject,
  rejectMessage = "Ese tipo de archivo no se puede leer.",
  busy = false,
  title = "Arrastr\xE1 el archivo ac\xE1",
  hint = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    "o ",
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "b", { className: "font-semibold text-deva-ink", children: "elegilo desde tu computadora" })
  ] }),
  busyTitle = "Leyendo el archivo\u2026",
  className
}) {
  const inputRef = _react.useRef.call(void 0, null);
  const [dragging, setDragging] = _react.useState.call(void 0, false);
  const accepts = (file) => file.type === accept || (extension ? file.name.toLowerCase().endsWith(extension.toLowerCase()) : false);
  const take = (file) => {
    if (!file) return;
    if (!accepts(file)) {
      onReject == null ? void 0 : onReject(rejectMessage);
      return;
    }
    onFile(file);
  };
  const handleDrop = (event) => {
    var _a;
    event.preventDefault();
    setDragging(false);
    if (!busy) take((_a = event.dataTransfer.files) == null ? void 0 : _a[0]);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "input",
      {
        ref: inputRef,
        type: "file",
        hidden: true,
        "aria-label": label,
        accept,
        disabled: busy,
        onChange: (event) => {
          var _a;
          take((_a = event.target.files) == null ? void 0 : _a[0]);
          event.target.value = "";
        }
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "button",
      {
        type: "button",
        disabled: busy,
        onClick: () => {
          var _a;
          return (_a = inputRef.current) == null ? void 0 : _a.click();
        },
        onDragOver: (event) => {
          event.preventDefault();
          if (!busy) setDragging(true);
        },
        onDragLeave: () => setDragging(false),
        onDrop: handleDrop,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action disabled:cursor-progress",
          dragging ? "border-deva-action bg-deva-surface-2" : "border-deva-line hover:border-deva-action hover:bg-deva-surface-2",
          className
        ),
        children: [
          busy ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Spinner, { label: busyTitle, className: "size-9 text-deva-action" }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex size-14 items-center justify-center rounded-full bg-deva-surface-2 text-deva-action", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.UploadIcon, { className: "size-7" }) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-base font-semibold text-deva-ink", children: busy ? busyTitle : title }),
          !busy && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-sm text-deva-ink-soft", children: hint })
        ]
      }
    )
  ] });
}

// src/ui/primitives/SearchField.tsx


var SearchField = _react.forwardRef.call(void 0, function SearchField2({ value, onChange, label, clearLabel = "Borrar b\xFAsqueda", wrapperClassName, className, ...props }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "relative",
        !_chunkBD3QLCOTcjs.sets.call(void 0, wrapperClassName, "w") && "w-full",
        !_chunkBD3QLCOTcjs.sets.call(void 0, wrapperClassName, "max-w") && "max-w-[440px]",
        wrapperClassName
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.SearchIcon, { className: "pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-deva-ink-soft" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "input",
          {
            ref,
            type: "text",
            role: "searchbox",
            "aria-label": label,
            value,
            onChange: (event) => onChange(event.target.value),
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "h-11 w-full rounded-[10px] border border-deva-line bg-deva-surface pr-10 pl-10 text-sm text-deva-ink transition-[border-color,box-shadow] duration-150 placeholder:text-deva-ink-soft hover:border-deva-ink-soft/60 focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)] focus:outline-none",
              className
            ),
            ...props
          }
        ),
        value && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            type: "button",
            "aria-label": clearLabel,
            onClick: () => onChange(""),
            className: "absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-4" })
          }
        )
      ]
    }
  );
});

// src/ui/primitives/SegmentedControl.tsx

var SIZES = { sm: "h-8 px-3", md: "h-9 px-4" };
function SegmentedControl({
  label,
  value,
  options,
  onChange,
  disabled = false,
  size = "sm",
  fullWidth = false,
  helperText,
  error,
  className
}) {
  const { invalid, describedBy, messages } = _chunkBD3QLCOTcjs.useGroupMessages.call(void 0, { helperText, error });
  const stretch = fullWidth || _chunkBD3QLCOTcjs.sets.call(void 0, className, "w");
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, fullWidth ? "flex w-full" : "inline-flex", "max-w-full flex-col items-start", className), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        role: "group",
        "aria-label": label,
        "aria-describedby": describedBy,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "gap-1 rounded-[10px] bg-deva-surface-2 p-1",
          fullWidth ? "grid auto-cols-fr grid-flow-col" : "inline-flex max-w-full flex-wrap",
          stretch && "w-full",
          invalid && "outline-1 outline-deva-danger"
        ),
        children: options.map((option) => {
          const selected = option.value === value;
          return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "button",
            {
              type: "button",
              "aria-pressed": selected,
              disabled: disabled || option.disabled,
              onClick: () => {
                if (!selected) onChange(option.value);
              },
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                // El mismo grosor en todas: si cambiara al elegir, los botones se correrían.
                "inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-medium disabled:cursor-not-allowed",
                SIZES[size],
                _chunkBD3QLCOTcjs.pressableClasses.call(void 0, false),
                selected ? "bg-deva-surface text-deva-ink shadow-deva-sm" : "text-deva-ink-soft not-disabled:hover:text-deva-ink"
              ),
              children: [
                option.icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-4", children: option.icon }),
                option.label
              ]
            },
            option.value
          );
        })
      }
    ),
    messages
  ] });
}

// src/ui/primitives/RadioGroup.tsx


var SIZES2 = {
  sm: { circle: "size-4", dot: "size-2", text: "text-[13px]", line: "h-[19.5px]" },
  md: { circle: "size-5", dot: "size-2.5", text: "text-sm", line: "h-5" }
};
function RadioGroup({
  label,
  value,
  onChange,
  options,
  orientation = "vertical",
  size = "md",
  variant = "plain",
  disabled,
  required,
  name,
  ...group
}) {
  const autoId = _react.useId.call(void 0, );
  const groupName = name != null ? name : autoId;
  const card = variant === "card";
  const horizontal = orientation === "horizontal";
  const sizes3 = SIZES2[size];
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _chunkBD3QLCOTcjs.FieldGroupBase,
    {
      ...group,
      role: "radiogroup",
      label,
      disabled,
      required,
      contentClassName: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "flex",
        horizontal ? "flex-row flex-wrap gap-x-5 gap-y-2" : "flex-col gap-2",
        horizontal ? "items-stretch" : card ? "items-stretch" : "items-start"
      ),
      children: options.map((option, index) => {
        const selected = option.value === value;
        const labelId = `${autoId}-${index}`;
        const descriptionId = `${labelId}-description`;
        const described = _chunkBD3QLCOTcjs.hasContent.call(void 0, option.description);
        return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "label",
          {
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "flex cursor-pointer items-start gap-2.5 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60",
              card && "rounded-deva border p-3 transition-colors duration-150",
              card && (selected ? "border-deva-action bg-deva-action/10" : "border-deva-ink-soft/50 bg-deva-surface has-[input:not(:disabled)]:hover:border-deva-ink-soft"),
              card && horizontal && "grow basis-52"
            ),
            children: [
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "relative inline-flex shrink-0 items-center", sizes3.line), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "input",
                  {
                    type: "radio",
                    className: "peer sr-only",
                    name: groupName,
                    value: option.value,
                    checked: selected,
                    disabled: disabled || option.disabled,
                    required,
                    "aria-labelledby": labelId,
                    "aria-describedby": described ? descriptionId : void 0,
                    onChange: () => onChange(option.value)
                  }
                ),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "span",
                  {
                    "aria-hidden": true,
                    className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                      "flex items-center justify-center rounded-full border-2 bg-deva-surface transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                      sizes3.circle,
                      selected ? "border-deva-action" : "border-deva-ink-soft/60"
                    ),
                    children: selected && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "rounded-full bg-deva-action", sizes3.dot) })
                  }
                )
              ] }),
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "text-deva-ink", sizes3.text), children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: labelId, className: _chunkBD3QLCOTcjs.cx.call(void 0, "block", card && "font-semibold"), children: option.label }),
                described && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: descriptionId, className: "block text-xs text-deva-ink-soft", children: option.description })
              ] })
            ]
          },
          option.value
        );
      })
    }
  );
}

// src/ui/primitives/NumberField.tsx







// src/ui/primitives/TextField.tsx








function useAffixWidth(text) {
  const ref = _react.useRef.call(void 0, null);
  const [width, setWidth] = _react.useState.call(void 0, 0);
  _react.useLayoutEffect.call(void 0, () => {
    const element = ref.current;
    if (!text || !element) return setWidth(0);
    const measure = () => setWidth(element.offsetWidth || text.length * 9);
    measure();
    if (typeof ResizeObserver === "undefined") return void 0;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [text]);
  return { ref, width };
}
var TextFieldBase = _react.forwardRef.call(void 0, function TextFieldBase2({
  label,
  startIcon,
  endAdornment,
  helperText,
  error = false,
  helper,
  helperTone = "default",
  size: sizeProp,
  hideLabel: hideLabelProp,
  wrapperClassName,
  className,
  id,
  compact = false,
  endSize = 1,
  placeholder,
  prefixText,
  suffixText,
  required,
  style,
  "aria-describedby": describedBy,
  ...props
}, ref) {
  const autoId = _react.useId.call(void 0, );
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const prefixId = `${inputId}-prefix`;
  const suffixId = `${inputId}-suffix`;
  const { size, hideLabel } = _chunkBD3QLCOTcjs.fieldLook.call(void 0, sizeProp, hideLabelProp, compact);
  const content = helperText != null ? helperText : helper;
  const invalid = error || helperTone === "error";
  const prefix = useAffixWidth(prefixText);
  const suffix = useAffixWidth(suffixText);
  const raised = Boolean(prefixText || suffixText);
  const affix = _chunkBD3QLCOTcjs.cx.call(void 0, 
    "pointer-events-none absolute top-1/2 -translate-y-1/2 text-deva-ink-soft",
    size === "sm" ? "text-sm" : "text-base"
  );
  const description = [prefixText && prefixId, suffixText && suffixId, describedBy, _chunkBD3QLCOTcjs.hasContent.call(void 0, content) && helperId].filter(Boolean).join(" ");
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: wrapperClassName, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "relative has-[>input:disabled]:opacity-60", children: [
      startIcon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft", children: startIcon }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "input",
        {
          ref,
          id: inputId,
          placeholder: hideLabel ? placeholder : " ",
          required,
          "aria-invalid": invalid || void 0,
          "aria-describedby": description || void 0,
          style: {
            ...prefixText && { paddingLeft: prefix.width + 20 },
            ...suffixText && { paddingRight: suffix.width + 20 },
            ...style
          },
          className: _chunkBD3QLCOTcjs.cx.call(void 0, 
            "peer w-full rounded-deva border bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none",
            _chunkBD3QLCOTcjs.FIELD_HEIGHT[size],
            hideLabel && "placeholder:text-deva-ink-soft",
            startIcon ? size === "sm" ? "pl-10" : "pl-11" : "pl-3.5",
            endAdornment ? endSize === 2 ? "pr-[5.25rem]" : "pr-12" : "pr-3.5",
            invalid ? "border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]",
            className
          ),
          ...props
        }
      ),
      label && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "label",
        {
          htmlFor: inputId,
          className: hideLabel ? "sr-only" : _chunkBD3QLCOTcjs.cx.call(void 0, 
            _chunkBD3QLCOTcjs.FLOATING_LABEL,
            "text-deva-ink-soft",
            !invalid && "peer-focus:text-deva-action",
            raised ? "top-0 left-3 -translate-y-1/2 text-xs" : _chunkBD3QLCOTcjs.cx.call(void 0, 
              _chunkBD3QLCOTcjs.LABEL_REST[size],
              startIcon ? size === "sm" ? "left-10" : "left-11" : "left-3.5",
              "peer-focus:top-0 peer-focus:left-3 peer-focus:text-xs",
              "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:text-xs"
            )
          ),
          children: [
            label,
            required && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.RequiredMark, {})
          ]
        }
      ),
      prefixText && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { ref: prefix.ref, id: prefixId, className: _chunkBD3QLCOTcjs.cx.call(void 0, affix, "left-3.5"), children: prefixText }),
      suffixText && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { ref: suffix.ref, id: suffixId, className: _chunkBD3QLCOTcjs.cx.call(void 0, affix, "right-3.5"), children: suffixText }),
      endAdornment && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "absolute top-1/2 right-2 -translate-y-1/2", children: endAdornment })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.FieldHelper, { id: helperId, tone: invalid ? "error" : helperTone, className: "mt-1 ml-3.5", children: content })
  ] });
});
var TextField = TextFieldBase;

// src/ui/primitives/NumberField.tsx

function isTypable(text, { decimals, negative }) {
  var _a;
  if (negative && text.startsWith("-")) text = text.slice(1);
  if (decimals === 0) return /^\d*$/.test(text);
  const fits = (fraction) => decimals === void 0 || fraction.length <= decimals;
  const comma = /^(\d*|[1-9]\d{0,2}(?:\.\d{3})+),(\d*)$/.exec(text);
  if (comma) return fits(comma[2]);
  const dot = /^\d*(?:\.(\d*))?$/.exec(text);
  if (dot && fits((_a = dot[1]) != null ? _a : "")) return true;
  return /^[1-9]\d{0,2}(\.\d{3})*\.\d{0,3}$/.test(text);
}
function readTyped(text, decimals) {
  var _a;
  return (_a = _chunkDBJIDNIYcjs.parseLocaleNumber.call(void 0, text, { decimals })) != null ? _a : _chunkDBJIDNIYcjs.parseLocaleNumber.call(void 0, text.replace(/\./g, ""), { decimals });
}
var NumberField = _react.forwardRef.call(void 0, function NumberField2({
  value,
  onChange,
  decimals,
  minDecimals,
  min,
  max,
  step,
  prefix,
  suffix,
  align = "start",
  className,
  helper,
  helperText,
  helperTone,
  error = false,
  disabled,
  readOnly,
  onFocus,
  onBlur,
  onKeyDown,
  onPaste,
  onMouseUp,
  ...props
}, ref) {
  const editable = (next) => _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, next, { decimals, grouping: false });
  const rules = { decimals, negative: min === void 0 || min < 0 };
  const [editing, setEditing] = _react.useState.call(void 0, false);
  const [text, setText] = _react.useState.call(void 0, "");
  const input = _react.useRef.call(void 0, null);
  const selection = _react.useRef.call(void 0, [null, null]);
  const justFocused = _react.useRef.call(void 0, false);
  _react.useLayoutEffect.call(void 0, () => {
    var _a;
    if (editing) (_a = input.current) == null ? void 0 : _a.select();
  }, [editing]);
  _react.useLayoutEffect.call(void 0, () => {
    if (editing && readTyped(text, decimals) !== value) setText(editable(value));
  }, [value]);
  const commit = (nextText) => {
    setText(nextText);
    const next = readTyped(nextText, decimals);
    if (next !== value) onChange(next);
  };
  const remember = (element) => {
    selection.current = [element.selectionStart, element.selectionEnd];
  };
  const stepBy = (direction, amount) => {
    let next = (value != null ? value : 0) + direction * amount;
    if (min !== void 0) next = Math.max(min, next);
    if (max !== void 0) next = Math.min(max, next);
    commit(editable(next));
  };
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    remember(event.currentTarget);
    justFocused.current = false;
    if (!step || disabled || readOnly || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      stepBy(event.key === "ArrowUp" ? 1 : -1, step);
    }
  };
  const handlePaste = (event) => {
    var _a, _b;
    onPaste == null ? void 0 : onPaste(event);
    event.preventDefault();
    if (disabled || readOnly) return;
    const pasted = _chunkDBJIDNIYcjs.parseLocaleNumber.call(void 0, event.clipboardData.getData("text"), {
      decimals: (decimals != null ? decimals : 0) >= 3 ? 20 : void 0
    });
    if (pasted === null) return;
    const element = event.currentTarget;
    const start = (_a = element.selectionStart) != null ? _a : text.length;
    const end = (_b = element.selectionEnd) != null ? _b : text.length;
    const next = text.slice(0, start) + _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, pasted, { grouping: false }) + text.slice(end);
    if (isTypable(next, rules)) commit(next);
  };
  const handleFocus = (event) => {
    input.current = event.currentTarget;
    justFocused.current = true;
    setText(editable(value));
    setEditing(true);
    onFocus == null ? void 0 : onFocus(event);
  };
  const handleMouseUp = (event) => {
    if (justFocused.current) event.preventDefault();
    justFocused.current = false;
    onMouseUp == null ? void 0 : onMouseUp(event);
  };
  const format = (next) => _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, next, { decimals, minDecimals });
  const below = value !== null && min !== void 0 && value < min;
  const above = value !== null && max !== void 0 && value > max;
  const ownError = error || helperTone === "error";
  const rangeMessage = !editing && !ownError && (below || above) ? min !== void 0 && max !== void 0 ? `Entre ${format(min)} y ${format(max)}` : min !== void 0 ? `Desde ${format(min)}` : `Hasta ${format(max)}` : void 0;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    TextFieldBase,
    {
      ref,
      ...props,
      type: "text",
      inputMode: decimals === 0 ? "numeric" : "decimal",
      autoComplete: "off",
      disabled,
      readOnly,
      prefixText: prefix,
      suffixText: suffix,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "tabular-nums", align === "end" && "text-end", className),
      value: editing ? text : _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, value, { decimals, minDecimals }),
      helper,
      helperText: rangeMessage != null ? rangeMessage : helperText,
      helperTone,
      error: error || rangeMessage !== void 0,
      onChange: (event) => {
        const element = event.target;
        if (isTypable(element.value, rules)) return commit(element.value);
        element.value = text;
        element.setSelectionRange(...selection.current);
      },
      onFocus: handleFocus,
      onBlur: (event) => {
        setEditing(false);
        onBlur == null ? void 0 : onBlur(event);
      },
      onKeyDown: handleKeyDown,
      onPaste: handlePaste,
      onMouseUp: handleMouseUp
    }
  );
});

// src/ui/primitives/MoneyField.tsx


var MoneyField = _react.forwardRef.call(void 0, function MoneyField2({ label = "Importe", min = 0, ...props }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NumberField, { ref, label, min, ...props, prefix: "$", decimals: 2, minDecimals: 2 });
});

// src/ui/primitives/StatusDot.tsx

var dots = {
  ok: "bg-deva-ok",
  warn: "bg-deva-warn",
  danger: "bg-deva-danger",
  muted: "bg-deva-ink-soft/50"
};
function StatusDot({ tone = "muted", children, className }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex items-center gap-2 text-sm font-medium text-deva-ink", className), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": true, className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-2 shrink-0 rounded-full", dots[tone]) }),
    children
  ] });
}

// src/ui/primitives/PasswordInput.tsx


var PasswordInput = _react.forwardRef.call(void 0, function PasswordInput2({ label = "", hideLabel, showLabel = "Mostrar contrase\xF1a", size, disabled, ...props }, ref) {
  const [visible, setVisible] = _react.useState.call(void 0, false);
  const eyeHideLabel = typeof hideLabel === "string" ? hideLabel : "Ocultar contrase\xF1a";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    TextField,
    {
      ref,
      label,
      type: visible ? "text" : "password",
      size: size != null ? size : label ? "md" : "sm",
      hideLabel: !label || hideLabel === true,
      disabled,
      endAdornment: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "button",
        {
          type: "button",
          disabled,
          tabIndex: -1,
          onClick: () => setVisible((value) => !value),
          "aria-label": visible ? eyeHideLabel : showLabel,
          "aria-pressed": visible,
          className: "flex size-9 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.EyeIcon, { off: visible })
        }
      ),
      ...props
    }
  );
});

// src/ui/primitives/Tip.tsx


function Tip({ content, children, className }) {
  const id = _react.useId.call(void 0, );
  const [pinned, setPinned] = _react.useState.call(void 0, false);
  if (!content) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _jsxruntime.Fragment, { children });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "group relative inline-flex", className), onMouseLeave: () => setPinned(false), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "button",
      {
        type: "button",
        "aria-describedby": id,
        "aria-expanded": pinned,
        onClick: () => setPinned((value) => !value),
        onBlur: () => setPinned(false),
        onKeyDown: (event) => event.key === "Escape" && setPinned(false),
        className: "cursor-help rounded-sm text-left underline decoration-deva-ink-soft decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action",
        children
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "span",
      {
        id,
        role: "tooltip",
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "pointer-events-none absolute bottom-full left-0 z-20 mb-1.5 w-max max-w-64 rounded-deva border border-deva-line bg-deva-surface px-3 py-2 text-xs leading-relaxed font-normal whitespace-pre-line text-deva-ink shadow-deva-sm group-focus-within:block group-hover:block",
          pinned ? "block" : "hidden"
        ),
        children: content
      }
    )
  ] });
}

// src/ui/components/AuthLayout.tsx

var BRAND_GRADIENT = [
  "radial-gradient(circle at 100% 0%, rgba(37,177,207,0.95) 0%, rgba(37,177,207,0) 45%)",
  "radial-gradient(circle at 0% 0%, rgba(91,174,238,0.9) 0%, rgba(91,174,238,0) 50%)",
  "linear-gradient(60deg, #71fefe 0%, #56c8ee 35%, #4492de 68%, #3c80d7 100%)"
].join(", ");
function AuthLayout({
  brand,
  mobileBrand,
  tagline,
  panelFooter,
  topRight,
  title,
  subtitle,
  wide = false,
  children
}) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-h-screen bg-deva-bg font-deva", children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "aside",
      {
        className: "relative hidden min-w-0 flex-1 items-center justify-center overflow-hidden md:flex",
        style: { backgroundImage: BRAND_GRADIENT },
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "aria-hidden": true, className: "absolute inset-0 hidden bg-[rgba(10,20,40,0.35)] [[data-theme=dark]_&]:block" }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "relative flex flex-col items-center gap-5 px-10 text-center", children: [
            brand,
            tagline && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "max-w-xs text-sm font-medium text-white/90", children: tagline })
          ] }),
          panelFooter && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "absolute inset-x-0 bottom-8 text-center text-xs font-medium text-white/85", children: panelFooter })
        ]
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "main", { className: "relative flex w-full shrink-0 items-center justify-center overflow-y-auto px-6 py-16 sm:px-10 md:w-[45%]", children: [
      topRight && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "absolute top-5 right-6", children: topRight }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "w-full", wide ? "max-w-[640px]" : "max-w-[400px]"), children: [
        mobileBrand && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mb-8 text-deva-ink-soft md:hidden", children: mobileBrand }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h1", { className: "text-[2rem] font-bold tracking-[-0.02em] text-deva-ink", children: title }),
        subtitle && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "mt-1 text-sm text-deva-ink-soft", children: subtitle }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-8", children })
      ] })
    ] })
  ] });
}

// src/ui/components/BrandLockup.tsx

function BrandLockup({
  product,
  tone,
  logos,
  stacked = false,
  className,
  logoClassName = "h-7",
  textClassName = "text-lg"
}) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex shrink-0", stacked ? "flex-col items-end gap-3" : "items-center gap-3", className),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src: tone === "white" ? logos.white : logos.blue, alt: "DEVA", className: logoClassName }),
        product && !stacked && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": true, className: "h-6 w-px bg-current opacity-55" }),
        product && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "leading-none font-semibold tracking-[-0.01em]", textClassName), children: product })
      ]
    }
  );
}

// src/ui/components/RowActions.tsx

function RowActions({ chevron = false, children, className, ...rest }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...rest,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex items-center justify-end gap-1 whitespace-nowrap text-deva-ink-soft", className),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-no-row-click": true, className: "flex items-center gap-1", children }),
        chevron && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronRightIcon, { className: "size-4 shrink-0" })
      ]
    }
  );
}

// src/ui/components/EditableCell.tsx

var _reactdom = require('react-dom');

var message = (reason) => {
  if (typeof reason === "string" && reason) return reason;
  const text = reason == null ? void 0 : reason.message;
  return typeof text === "string" && text ? text : "No se pudo guardar";
};
function write(input, text) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, text);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}
function EditableCell(props) {
  var _a;
  const { label, disabled = false, className } = props;
  const numeric = props.type === "number";
  const value = (_a = props.value) != null ? _a : numeric ? null : "";
  const errorId = _react.useId.call(void 0, );
  const buttonRef = _react.useRef.call(void 0, null);
  const inputRef = _react.useRef.call(void 0, null);
  const current = _react.useRef.call(void 0, null);
  const [draft, setDraftState] = _react.useState.call(void 0, null);
  const setDraft = (next) => {
    current.current = next;
    setDraftState(next);
  };
  const [saving, setSaving] = _react.useState.call(void 0, false);
  const [saved, setSaved] = _react.useState.call(void 0, null);
  const [error, setError] = _react.useState.call(void 0, null);
  const [invalid, setInvalid] = _react.useState.call(void 0, null);
  if (saved && saved.base !== value) setSaved(null);
  const shown = saved && saved.base === value ? saved.value : value;
  const text = typeof shown === "number" ? _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, shown, { decimals: props.type === "number" ? props.decimals : void 0 }) : shown != null ? shown : "";
  if (disabled) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "text-sm", className), children: text || "\u2014" });
  const start = (typed) => {
    if (saving) return;
    setError(null);
    setInvalid(null);
    _reactdom.flushSync.call(void 0, () => setDraft({ value: shown, start: shown }));
    const input = inputRef.current;
    _reactdom.flushSync.call(void 0, () => input.focus());
    if (typed === void 0) return input.select();
    _reactdom.flushSync.call(void 0, () => write(input, typed));
    input.setSelectionRange(input.value.length, input.value.length);
  };
  const close = (refocus) => {
    var _a2;
    _reactdom.flushSync.call(void 0, () => {
      setDraft(null);
      setInvalid(null);
    });
    if (refocus) (_a2 = buttonRef.current) == null ? void 0 : _a2.focus();
  };
  const save = (next) => {
    setSaved({ value: next, base: value });
    const fail = (reason) => {
      setSaved(null);
      setSaving(false);
      setError(message(reason));
    };
    try {
      const result = props.onSave(next);
      if (typeof (result == null ? void 0 : result.then) !== "function") return;
      setSaving(true);
      result.then(() => setSaving(false), fail);
    } catch (reason) {
      fail(reason);
    }
  };
  const problemWith = (next) => {
    var _a2, _b;
    if (numeric && next === null && ((_a2 = inputRef.current) == null ? void 0 : _a2.value.trim())) return "N\xFAmero incompleto";
    return (_b = props.validate) == null ? void 0 : _b.call(props, next);
  };
  const commit = (leaving) => {
    var _a2;
    const editing = current.current;
    if (!editing) return true;
    const incomplete = numeric && editing.value === null && Boolean((_a2 = inputRef.current) == null ? void 0 : _a2.value.trim());
    const changed = incomplete || editing.value !== editing.start;
    const problem2 = changed ? problemWith(editing.value) : null;
    if (problem2) {
      if (!leaving) {
        setInvalid(problem2);
        return false;
      }
      close(false);
      setError(problem2);
      return false;
    }
    close(!leaving);
    if (changed) save(editing.value);
    return true;
  };
  const handleInputKey = (event) => {
    if (event.key !== "Tab") event.stopPropagation();
    if (event.key === "Enter") {
      event.preventDefault();
      commit(false);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab" && !commit(false)) {
      event.preventDefault();
    }
  };
  const handleButtonKey = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const { key } = event;
    if (key === " ") return event.preventDefault();
    const types = numeric ? /^[\d.,-]$/.test(key) : key.length === 1;
    if (key !== "Enter" && !types) return;
    event.preventDefault();
    start(key === "Enter" ? void 0 : key);
  };
  const problem = draft ? invalid : error;
  const field = {
    ref: inputRef,
    label,
    hideLabel: true,
    size: "sm",
    error: Boolean(invalid),
    "aria-describedby": invalid ? errorId : void 0,
    // Fuera del flujo: el alto lo sigue dando el texto y la fila no crece al editar.
    wrapperClassName: "absolute inset-x-0 top-1/2 -translate-y-1/2",
    className: "[text-align:inherit]",
    onKeyDown: handleInputKey,
    onBlur: () => {
      if (document.activeElement !== inputRef.current) commit(true);
    }
  };
  const change = (next) => {
    setInvalid(null);
    setDraft({ value: next, start: current.current.start });
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "data-no-row-click": true, className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-grid min-w-24 align-middle text-sm", className), children: [
    draft ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "relative grid", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": true, className: "invisible whitespace-nowrap", children: text || "\u2014" }),
      numeric ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NumberField, { ...field, decimals: props.decimals, value: draft.value, onChange: change }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, TextField, { ...field, value: draft.value, onChange: (event) => change(event.target.value) })
    ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "button",
      {
        ref: buttonRef,
        type: "button",
        "aria-label": `${label}: ${text || "vac\xEDo"}`,
        "aria-busy": saving || void 0,
        "aria-disabled": saving || void 0,
        "aria-describedby": error ? errorId : void 0,
        title: saving ? void 0 : "Doble clic o Enter para editar",
        onClick: (event) => {
          if (event.detail === 0) start();
          else event.currentTarget.focus();
        },
        onDoubleClick: () => start(),
        onKeyDown: handleButtonKey,
        onKeyUp: (event) => {
          if (event.key === " ") event.preventDefault();
        },
        className: "cursor-text rounded whitespace-nowrap [text-align:inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action",
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "underline decoration-deva-ink-soft decoration-dotted underline-offset-4",
                saving && "opacity-60"
              ),
              children: text || "\u2014"
            }
          ),
          saving && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Spinner, { label: "Guardando", className: "ml-1.5 inline size-3.5 align-middle" })
        ]
      }
    ),
    problem && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "span",
      {
        id: errorId,
        role: "alert",
        className: _chunkBD3QLCOTcjs.cx.call(void 0, "max-w-56 text-xs font-normal whitespace-normal text-deva-danger", draft ? "mt-3" : "mt-1"),
        children: problem
      }
    )
  ] });
}

// src/ui/components/FilterToolbar.tsx


// src/ui/primitives/CounterBadge.tsx

var tones = {
  danger: "bg-deva-danger text-deva-surface",
  action: "bg-deva-action text-deva-on-action",
  warn: "bg-deva-warn text-deva-surface",
  neutral: "bg-deva-ink-soft text-deva-surface"
};
function CounterBadge({
  count: count2,
  max = 99,
  showZero = false,
  tone = "danger",
  dot = false,
  label,
  decorative = false,
  children,
  className,
  ...props
}) {
  const visible = typeof count2 === "number" && (count2 > 0 || showZero && count2 === 0);
  const attached = children !== void 0 && children !== null;
  const badge = visible && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "span",
      {
        "data-tone": tone,
        "data-dot": dot ? "" : void 0,
        "aria-hidden": decorative || !!label || void 0,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "inline-flex items-center justify-center rounded-full whitespace-nowrap",
          dot ? "size-2.5" : "h-[18px] min-w-[18px] px-1 font-deva text-[11px] leading-none font-bold tabular-nums",
          tones[tone],
          // Anclada por la izquierda: «99+» crece hacia afuera y no tapa más el ícono.
          attached && _chunkBD3QLCOTcjs.cx.call(void 0, "pointer-events-none absolute -top-1", dot ? "-right-1" : "left-[calc(100%-14px)]"),
          !attached && className
        ),
        ...attached ? {} : props,
        children: !dot && (count2 > max ? `${max}+` : count2)
      }
    ),
    label && !decorative && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: label })
  ] });
  if (!attached) return badge || null;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "relative inline-flex", className), ...props, children: [
    children,
    badge
  ] });
}

// src/ui/components/ClearFiltersButton.tsx


// src/ui/primitives/useModalBehavior.ts

var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
var stack = [];
var scrollLocks = 0;
var previousOverflow = "";
function lockScroll() {
  if (scrollLocks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLocks += 1;
}
function unlockScroll() {
  scrollLocks -= 1;
  if (scrollLocks === 0) document.body.style.overflow = previousOverflow;
}
var focusables = (root) => Array.from(root.querySelectorAll(FOCUSABLE)).filter((node) => !node.hasAttribute("hidden"));
function useModalBehavior({
  open,
  dismissible,
  onClose
}) {
  const id = _react.useId.call(void 0, );
  const panelRef = _react.useRef.call(void 0, null);
  const downOnBackdrop = _react.useRef.call(void 0, false);
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    if (!open) return void 0;
    const previous = document.activeElement;
    stack.push(id);
    lockScroll();
    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) {
      const all = focusables(panel);
      const target = (_b = (_a = all.find((node) => node.dataset.dialogClose === void 0)) != null ? _a : all[0]) != null ? _b : panel;
      target.focus();
    }
    return () => {
      stack.splice(stack.indexOf(id), 1);
      unlockScroll();
      previous == null ? void 0 : previous.focus();
    };
  }, [open, id]);
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      if (stack[stack.length - 1] !== id) return;
      event.stopPropagation();
      if (!dismissible) return;
      event.preventDefault();
      onClose("escape");
    }
    if (event.key !== "Tab") return;
    const all = focusables(panelRef.current);
    if (all.length === 0) {
      event.preventDefault();
      return;
    }
    const first = all[0];
    const last = all[all.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };
  const backdropProps = {
    onMouseDown: (event) => {
      downOnBackdrop.current = event.target === event.currentTarget;
    },
    onClick: (event) => {
      const onBackdrop = event.target === event.currentTarget && downOnBackdrop.current;
      if (onBackdrop && event.detail <= 1 && dismissible) onClose("backdrop");
      downOnBackdrop.current = false;
    }
  };
  return { id, panelRef, onKeyDown, backdropProps };
}

// src/ui/components/ClearFiltersButton.tsx

function ClearFiltersButton({ onFocusLost, ...props }) {
  const ref = _react.useRef.call(void 0, null);
  const lost = _react.useRef.call(void 0, onFocusLost);
  _react.useLayoutEffect.call(void 0, () => {
    const button = ref.current;
    return () => {
      if (document.activeElement === button) lost.current();
    };
  }, []);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Button, { ref, variant: "quiet", size: "sm", ...props });
}
function useRescueFocus(rescue) {
  const lost = _react.useRef.call(void 0, false);
  _react.useLayoutEffect.call(void 0, () => {
    if (!lost.current) return;
    lost.current = false;
    const active = document.activeElement;
    if (!active || active === document.body) rescue();
  });
  return () => {
    lost.current = true;
  };
}
var firstField = (root) => root ? focusables(root).find(
  (node) => node.tabIndex >= 0 && !node.matches(":disabled") && !node.closest("[data-filter-slot]")
) : void 0;

// src/ui/components/FilterToolbar.tsx

function FilterToolbar({
  search,
  primaryFilter,
  actions,
  moreFilters,
  activeMoreFilters = 0,
  onClearMoreFilters,
  moreFiltersOpen,
  onMoreFiltersOpenChange,
  filtersLabel = "Filtros",
  clearLabel = "Limpiar filtros",
  className
}) {
  const [ownOpen, setOwnOpen] = _react.useState.call(void 0, false);
  const open = moreFiltersOpen != null ? moreFiltersOpen : ownOpen;
  const panelId = _react.useId.call(void 0, );
  const panelRef = _react.useRef.call(void 0, null);
  const toggleRef = _react.useRef.call(void 0, null);
  const onFocusLost = useRescueFocus(() => {
    var _a, _b;
    return (_b = (_a = firstField(panelRef.current)) != null ? _a : toggleRef.current) == null ? void 0 : _b.focus();
  });
  const pushActions = !search && Boolean(actions);
  const toggle = () => {
    setOwnOpen(!open);
    onMoreFiltersOpenChange == null ? void 0 : onMoreFiltersOpenChange(!open);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, !_chunkBD3QLCOTcjs.sets.call(void 0, className, "mb") && "mb-4", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { "data-toolbar-row": "", className: "flex flex-wrap items-center gap-3", children: [
      search,
      primaryFilter,
      actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex items-center gap-2", pushActions && "ml-auto"), children: actions }),
      moreFilters && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _chunkBD3QLCOTcjs.Button,
        {
          ref: toggleRef,
          variant: "quiet",
          size: "sm",
          "aria-expanded": open,
          "aria-controls": open ? panelId : void 0,
          "aria-label": activeMoreFilters > 0 ? `${filtersLabel} (${activeMoreFilters} en uso)` : filtersLabel,
          onClick: toggle,
          className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-h-10", !pushActions && "ml-auto"),
          startIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            CounterBadge,
            {
              count: activeMoreFilters,
              tone: "action",
              decorative: true,
              className: _chunkBD3QLCOTcjs.cx.call(void 0, activeMoreFilters > 99 ? "mr-3" : activeMoreFilters > 9 && "mr-1"),
              children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.FilterIcon, {})
            }
          ),
          endIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, { className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-4 transition-transform duration-150", open && "rotate-180") }),
          children: filtersLabel
        }
      )
    ] }),
    moreFilters && open && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: panelRef,
        id: panelId,
        className: "mt-3 flex flex-wrap items-center gap-3 rounded-[10px] border border-deva-line bg-deva-surface p-4",
        children: [
          moreFilters,
          activeMoreFilters > 0 && onClearMoreFilters && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ClearFiltersButton, { onClick: onClearMoreFilters, onFocusLost, children: clearLabel })
        ]
      }
    )
  ] });
}

// src/ui/components/PageHeader.tsx

function PageHeader({
  title,
  subtitle,
  actions,
  backLink,
  renderLink,
  titleAdornment,
  size = "md",
  className,
  ...props
}) {
  let back = null;
  if (backLink) {
    const linkProps = {
      href: backLink.href,
      onClick: backLink.onClick,
      className: "mb-1 inline-flex items-center gap-1.5 rounded text-sm font-medium text-deva-ink-soft hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action",
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ArrowLeftIcon, { className: "size-4" }),
        backLink.label
      ] })
    };
    back = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { children: renderLink ? renderLink(linkProps) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { ...linkProps }) });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "header",
    {
      ...props,
      "data-size": size,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "flex flex-wrap items-end justify-between gap-4",
        !_chunkBD3QLCOTcjs.sets.call(void 0, className, "mb") && (size === "sm" ? "mb-3" : "mb-6"),
        className
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
          back,
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center gap-3", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h1", { className: "text-[1.75rem] leading-tight font-bold tracking-[-0.02em]", children: title }),
            titleAdornment
          ] }),
          subtitle && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-1 text-sm text-deva-ink-soft", children: subtitle })
        ] }),
        actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex flex-wrap items-center gap-2", children: actions })
      ]
    }
  );
}

// src/ui/components/ListPage.tsx

function ListPage({ title, subtitle, actions, children }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-h-full bg-deva-bg px-4 py-4 font-deva text-deva-ink md:px-8 md:py-8", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, PageHeader, { title, subtitle, actions }),
    children
  ] });
}

// src/ui/components/LoginForm.tsx


// src/ui/components/PasswordField.tsx


var PasswordField = _react.forwardRef.call(void 0, function PasswordField2({
  showLabel = "Mostrar contrase\xF1a",
  hideLabel,
  capsLockMessage = "Bloq May\xFAs est\xE1 activado",
  helper,
  helperTone,
  helperText,
  error,
  startIcon = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.LockIcon, {}),
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}, ref) {
  const [visible, setVisible] = _react.useState.call(void 0, false);
  const [capsLock, setCapsLock] = _react.useState.call(void 0, false);
  const detect = (event) => setCapsLock(event.getModifierState("CapsLock"));
  const eyeHideLabel = typeof hideLabel === "string" ? hideLabel : "Ocultar contrase\xF1a";
  const content = helperText != null ? helperText : helper;
  const showCaps = capsLock && !(content && (error || helperTone === "error"));
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    TextField,
    {
      ref,
      type: visible ? "text" : "password",
      startIcon,
      hideLabel: hideLabel === true,
      error: showCaps ? false : error,
      helperText: showCaps ? capsLockMessage : content,
      helperTone: showCaps ? "warn" : helperTone,
      onKeyDown: (event) => {
        detect(event);
        onKeyDown == null ? void 0 : onKeyDown(event);
      },
      onKeyUp: (event) => {
        detect(event);
        onKeyUp == null ? void 0 : onKeyUp(event);
      },
      onBlur: (event) => {
        setCapsLock(false);
        onBlur == null ? void 0 : onBlur(event);
      },
      endAdornment: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "button",
        {
          type: "button",
          tabIndex: -1,
          disabled: props.disabled,
          onClick: () => setVisible((value) => !value),
          "aria-label": visible ? eyeHideLabel : showLabel,
          "aria-pressed": visible,
          className: "flex size-9 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2",
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.EyeIcon, { off: visible })
        }
      ),
      ...props
    }
  );
});

// src/ui/components/LoginForm.tsx

function LoginForm({
  onSubmit,
  error,
  loading,
  usernameLabel = "Usuario",
  passwordLabel = "Contrase\xF1a",
  submitLabel = "Iniciar sesi\xF3n",
  loadingLabel = "Ingresando",
  requiredMessage = "Complet\xE1 usuario y contrase\xF1a.",
  forgotPassword,
  passwordHint,
  footer
}) {
  const [username, setUsername] = _react.useState.call(void 0, "");
  const [password, setPassword] = _react.useState.call(void 0, "");
  const [submitting, setSubmitting] = _react.useState.call(void 0, false);
  const [localError, setLocalError] = _react.useState.call(void 0, null);
  const inFlight = _react.useRef.call(void 0, false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (inFlight.current || loading) return;
    if (!username.trim() || !password) {
      setLocalError(requiredMessage);
      return;
    }
    setLocalError(null);
    inFlight.current = true;
    setSubmitting(true);
    try {
      await onSubmit({ username: username.trim(), password });
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };
  const shownError = localError != null ? localError : error;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "form", { onSubmit: handleSubmit, noValidate: true, className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      TextField,
      {
        label: usernameLabel,
        startIcon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.UserIcon, {}),
        value: username,
        onChange: (event) => setUsername(event.target.value),
        autoComplete: "username",
        autoCapitalize: "none",
        spellCheck: false,
        autoFocus: true
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        PasswordField,
        {
          label: passwordLabel,
          value: password,
          onChange: (event) => setPassword(event.target.value),
          autoComplete: "current-password"
        }
      ),
      forgotPassword && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-right text-xs", children: forgotPassword }),
      passwordHint && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "ml-3.5 text-xs text-deva-ink-soft", children: passwordHint })
    ] }),
    shownError && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Alert, { children: shownError }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Button, { type: "submit", size: "lg", fullWidth: true, loading: loading != null ? loading : submitting, loadingLabel, children: submitLabel }),
    footer
  ] });
}

// src/ui/autocomplete/Combobox.tsx









var optionKey = (option) => option.kind ? `${option.kind}-${option.id}` : option.id;
function Combobox({
  search,
  text,
  onInputChange,
  value,
  onChange,
  freeSolo = false,
  showUnknownValue = false,
  onCommitText,
  onBlur,
  showSecondary = false,
  inputMode,
  onKeyDown,
  endAdornment,
  getInputLabel,
  preventEnterWhileSearching = true,
  label,
  disabled = false,
  error = false,
  helperText,
  placeholder,
  size = "md",
  hideLabel,
  required,
  name,
  id,
  inputRef,
  autoFocus,
  startIcon,
  loading = false,
  noOptionsText = "Sin resultados",
  loadingText = "Cargando\u2026",
  listboxMinWidth,
  className
}) {
  const autoId = _react.useId.call(void 0, );
  const baseId = id != null ? id : autoId;
  const listId = `${baseId}-listbox`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const innerRef = _react.useRef.call(void 0, null);
  const anchorRef = _react.useRef.call(void 0, null);
  const listRef = _react.useRef.call(void 0, null);
  const firstFocus = _react.useRef.call(void 0, true);
  const setRefs = _react.useCallback.call(void 0, 
    (node) => {
      innerRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) inputRef.current = node;
    },
    [inputRef]
  );
  const [open, setOpen] = _react.useState.call(void 0, false);
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const [highlightedKey, setHighlightedKey] = _react.useState.call(void 0, null);
  const { options } = search;
  const valueId = value === null || value === void 0 || value === "" ? null : String(value);
  const selected = valueId ? search.getOptionById(valueId) : void 0;
  const inputLabel = _react.useCallback.call(void 0, 
    (option) => getInputLabel ? getInputLabel(option) : option.label,
    [getInputLabel]
  );
  const selectedText = selected ? inputLabel(selected) : freeSolo && showUnknownValue && valueId ? valueId : "";
  const highlightedIndex = highlightedKey === null ? -1 : options.findIndex((option) => optionKey(option) === highlightedKey);
  const textRef = _react.useRef.call(void 0, text);
  textRef.current = text;
  const onInputChangeRef = _react.useRef.call(void 0, onInputChange);
  onInputChangeRef.current = onInputChange;
  const valueKey = `${selected ? optionKey(selected) : ""}|${valueId != null ? valueId : ""}`;
  const previousValueKey = _react.useRef.call(void 0, void 0);
  _react.useEffect.call(void 0, () => {
    const changed = valueKey !== previousValueKey.current;
    previousValueKey.current = valueKey;
    if (changed && !freeSolo) {
      setOpen(false);
      setHighlightedKey(null);
    }
    if (focused && !changed) return;
    if (freeSolo && !changed) return;
    if (textRef.current !== selectedText) onInputChangeRef.current(selectedText, "reset");
  }, [valueKey, selectedText, focused, freeSolo]);
  _react.useEffect.call(void 0, () => {
    if (highlightedKey !== null && highlightedIndex === -1) setHighlightedKey(null);
  }, [highlightedKey, highlightedIndex]);
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    if (!open || highlightedIndex < 0) return;
    (_b = (_a = document.getElementById(optionId(highlightedIndex))) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest" });
  }, [open, highlightedIndex]);
  const handleOpen = () => {
    if (open || disabled) return;
    setOpen(true);
    setHighlightedKey((current) => current != null ? current : selected ? optionKey(selected) : null);
  };
  const handleClose = () => {
    setOpen(false);
    setHighlightedKey(null);
  };
  const select = (option) => {
    onInputChange(inputLabel(option), "reset");
    handleClose();
    onChange(option.id, option.raw);
  };
  const moveHighlight = (step) => {
    if (options.length === 0) return;
    const last = options.length - 1;
    let next;
    if (highlightedIndex === -1) next = step > 0 ? 0 : last;
    else next = highlightedIndex + step;
    if (Math.abs(step) === 1) next = (next + options.length) % options.length;
    else next = Math.min(last, Math.max(0, next));
    setHighlightedKey(optionKey(options[next]));
  };
  const textIsSelected = Boolean(valueId) && text === selectedText;
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (preventEnterWhileSearching && event.key === "Enter" && text.trim() !== "" && text !== selectedText) {
      event.preventDefault();
    }
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveHighlight(1);
        handleOpen();
        break;
      case "ArrowUp":
        event.preventDefault();
        moveHighlight(-1);
        handleOpen();
        break;
      case "PageDown":
        event.preventDefault();
        moveHighlight(5);
        handleOpen();
        break;
      case "PageUp":
        event.preventDefault();
        moveHighlight(-5);
        handleOpen();
        break;
      case "Home":
        if (open && highlightedIndex !== -1 && options.length > 0) {
          event.preventDefault();
          setHighlightedKey(optionKey(options[0]));
        }
        break;
      case "End":
        if (open && highlightedIndex !== -1 && options.length > 0) {
          event.preventDefault();
          setHighlightedKey(optionKey(options[options.length - 1]));
        }
        break;
      case "Enter":
        if (highlightedIndex !== -1 && open) {
          event.preventDefault();
          select(options[highlightedIndex]);
        } else if (freeSolo && text !== "" && !textIsSelected) {
          onCommitText == null ? void 0 : onCommitText(text);
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          handleClose();
        }
        break;
      default:
    }
  };
  const handleChange = (nextText) => {
    if (nextText !== text) onInputChange(nextText, "input");
    if (nextText === "") {
      if (valueId) onChange(null);
    } else {
      handleOpen();
    }
  };
  const handleBlur = (event) => {
    var _a;
    if (listRef.current && document.activeElement && listRef.current.contains(document.activeElement)) {
      (_a = innerRef.current) == null ? void 0 : _a.focus();
      return;
    }
    setFocused(false);
    firstFocus.current = true;
    if (!freeSolo && text !== selectedText) onInputChange(selectedText, "reset");
    handleClose();
    onBlur == null ? void 0 : onBlur(event);
  };
  const handleClear = () => {
    var _a;
    onInputChange("", "clear");
    if (valueId) onChange(null);
    (_a = innerRef.current) == null ? void 0 : _a.focus();
  };
  const dirty = text.length > 0;
  const showClear = !disabled && dirty;
  const showToggle = !freeSolo;
  const rect = _chunkBD3QLCOTcjs.useAnchorRect.call(void 0, open, anchorRef);
  const showPopup = open && !disabled && (loading && options.length === 0 || options.length > 0 || !freeSolo && !loading);
  const below = rect ? window.innerHeight - rect.bottom : 0;
  const above = rect ? rect.top : 0;
  const placeBelow = !rect || below >= 200 || below >= above;
  const listStyle = rect ? {
    position: "fixed",
    left: rect.left,
    width: rect.width,
    minWidth: listboxMinWidth,
    maxWidth: "90vw",
    maxHeight: Math.max(120, Math.min(window.innerHeight * 0.4, (placeBelow ? below : above) - 12)),
    ...placeBelow ? { top: rect.bottom + 4 } : { bottom: window.innerHeight - rect.top + 4 }
  } : { position: "fixed", visibility: "hidden" };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ref: anchorRef,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "group w-full", className),
      onClick: () => {
        const input = innerRef.current;
        if (!input || disabled) return;
        input.focus();
        if (firstFocus.current && input.selectionEnd === input.selectionStart) input.select();
        firstFocus.current = false;
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          TextField,
          {
            ref: setRefs,
            id: baseId,
            label,
            size,
            hideLabel,
            placeholder,
            startIcon,
            helperText,
            error,
            name,
            required,
            disabled,
            autoFocus,
            inputMode,
            autoComplete: "off",
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-expanded": showPopup,
            "aria-controls": showPopup ? listId : void 0,
            "aria-activedescendant": open && highlightedIndex >= 0 ? optionId(highlightedIndex) : void 0,
            value: text,
            onChange: (event) => handleChange(event.target.value),
            onFocus: () => setFocused(true),
            onBlur: handleBlur,
            onKeyDown: handleKeyDown,
            onMouseDown: () => {
              if (!disabled && (text === "" || !open)) {
                if (open) handleClose();
                else handleOpen();
              }
            },
            endSize: showToggle && showClear ? 2 : 1,
            endAdornment: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex items-center", children: [
              endAdornment,
              showClear && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "button",
                {
                  type: "button",
                  tabIndex: -1,
                  "aria-label": "Borrar",
                  onMouseDown: (event) => event.preventDefault(),
                  onClick: (event) => {
                    event.stopPropagation();
                    handleClear();
                  },
                  className: "invisible flex size-8 items-center justify-center rounded-full text-deva-ink-soft group-focus-within:visible group-hover:visible hover:bg-deva-surface-2 hover:text-deva-ink",
                  children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-4" })
                }
              ),
              showToggle && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "button",
                {
                  type: "button",
                  tabIndex: -1,
                  disabled,
                  "aria-label": open ? "Cerrar lista" : "Abrir lista",
                  onMouseDown: (event) => event.preventDefault(),
                  onClick: (event) => {
                    var _a;
                    event.stopPropagation();
                    (_a = innerRef.current) == null ? void 0 : _a.focus();
                    if (open) handleClose();
                    else handleOpen();
                  },
                  className: "flex size-8 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
                  children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, { className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-4 transition-transform duration-150", open && "rotate-180") })
                }
              )
            ] })
          }
        ),
        showPopup && _reactdom.createPortal.call(void 0, 
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "div",
            {
              style: listStyle,
              className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
              onMouseDown: (event) => event.preventDefault(),
              children: options.length === 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { role: "status", className: "px-4 py-3 text-sm text-deva-ink-soft", children: loading ? loadingText : noOptionsText }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { ref: listRef, id: listId, role: "listbox", "aria-label": label, children: options.map((option, index) => {
                const isSelected = Boolean(selected) && optionKey(selected) === optionKey(option);
                return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                  "li",
                  {
                    id: optionId(index),
                    role: "option",
                    "aria-selected": isSelected,
                    onMouseMove: () => setHighlightedKey(optionKey(option)),
                    onClick: () => select(option),
                    className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                      "cursor-pointer px-4 py-2 text-sm",
                      index === highlightedIndex && "bg-deva-surface-2",
                      isSelected && "font-semibold text-deva-action"
                    ),
                    children: [
                      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: option.label }),
                      showSecondary && option.secondary ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "ml-2 font-normal text-deva-ink-soft", children: option.secondary }) : null
                    ]
                  },
                  optionKey(option)
                );
              }) })
            }
          ),
          document.body
        )
      ]
    }
  );
}

// src/ui/autocomplete/useComboboxText.ts

function useComboboxText(options) {
  const freeText = options == null ? void 0 : options.freeText;
  const [text, setTextState] = _react.useState.call(void 0, freeText != null ? freeText : "");
  const [filterText, setFilterText] = _react.useState.call(void 0, "");
  const onFreeRef = _react.useRef.call(void 0, options == null ? void 0 : options.onFreeTextChange);
  onFreeRef.current = options == null ? void 0 : options.onFreeTextChange;
  const emittedRef = _react.useRef.call(void 0, freeText);
  _react.useEffect.call(void 0, () => {
    if (freeText === void 0) return;
    if (freeText === emittedRef.current) return;
    emittedRef.current = freeText;
    setTextState(freeText);
    setFilterText("");
  }, [freeText]);
  const onHookInput = _react.useCallback.call(void 0, (value) => {
    setTextState(value);
    setFilterText(value);
  }, []);
  const setText = _react.useCallback.call(void 0, (value, filter = false) => {
    setTextState(value);
    setFilterText(filter ? value : "");
  }, []);
  const onInputChange = _react.useCallback.call(void 0, (value, reason) => {
    var _a;
    setTextState(value);
    const typed = reason === "input" || reason === "clear";
    setFilterText(reason === "input" ? value : "");
    if (typed) {
      emittedRef.current = value;
      (_a = onFreeRef.current) == null ? void 0 : _a.call(onFreeRef, value);
    }
  }, []);
  return { text, filterText, setText, onHookInput, onInputChange };
}

// src/ui/autocomplete/BiochemistAutocomplete.tsx

var BIOCHEMIST_NO_OPTIONS_TEXT = "Sin bioqu\xEDmicos";
var BIOCHEMIST_LOADING_TEXT = "Cargando bioqu\xEDmicos\u2026";
function BiochemistAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, biochemists, ...field } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useBiochemistSearch.call(void 0, {
    source: { items: biochemists },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      loading: (_a = field.loading) != null ? _a : !biochemists,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : BIOCHEMIST_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : BIOCHEMIST_LOADING_TEXT
    }
  );
}

// src/ui/autocomplete/DiagnosisAutocomplete.tsx


var DIAGNOSIS_NO_OPTIONS_TEXT = "Sin diagn\xF3sticos";
var DIAGNOSIS_LOADING_TEXT = "Cargando diagn\xF3sticos\u2026";
function DiagnosisAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, diagnoses, freeSolo, freeText, onFreeTextChange, selectByExactCode, ...field } = props;
  const hasSelected = Boolean(
    value && (diagnoses == null ? void 0 : diagnoses.some((diagnosis) => _chunkLQWXOLNUcjs.entityId.call(void 0, diagnosis) === value))
  );
  const skin = useComboboxText(
    freeSolo ? { freeText: hasSelected ? void 0 : freeText, onFreeTextChange } : void 0
  );
  const search = _chunkLQWXOLNUcjs.useDiagnosisSearch.call(void 0, {
    source: { items: diagnoses },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const exactKeyDown = _react.useMemo.call(void 0, 
    () => selectByExactCode ? _chunkLQWXOLNUcjs.createExactCodeKeyDown.call(void 0, {
      findMatch: (text) => _chunkLQWXOLNUcjs.findExactCodeMatch.call(void 0, diagnoses, text, {
        getCode: (item) => item.code,
        normalize: _chunkLQWXOLNUcjs.normalizeDiagnosisCode
      }),
      onSelect: (item) => onChange(_chunkLQWXOLNUcjs.entityId.call(void 0, item), item)
    }) : void 0,
    [selectByExactCode, diagnoses, onChange]
  );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      onKeyDown: exactKeyDown,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      freeSolo,
      loading: (_a = field.loading) != null ? _a : !diagnoses,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : DIAGNOSIS_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : DIAGNOSIS_LOADING_TEXT
    }
  );
}

// src/ui/autocomplete/DoctorAutocomplete.tsx


var DOCTOR_NO_OPTIONS_TEXT = "Sin m\xE9dicos";
var DOCTOR_LOADING_TEXT = "Cargando m\xE9dicos\u2026";
var doctorCode = (doctor) => {
  var _a, _b, _c;
  return (_c = doctor.professionalRegistration) != null ? _c : (_b = /^\s*(\d+)\s*-/.exec((_a = doctor.doctor) != null ? _a : "")) == null ? void 0 : _b[1];
};
function DoctorAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, doctors, selectByExactCode, ...field } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useDoctorSearch.call(void 0, {
    source: { items: doctors },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const exactKeyDown = _react.useMemo.call(void 0, 
    () => selectByExactCode ? _chunkLQWXOLNUcjs.createExactCodeKeyDown.call(void 0, {
      findMatch: (text) => _chunkLQWXOLNUcjs.findExactCodeMatch.call(void 0, doctors, text, { getCode: doctorCode }),
      onSelect: (item) => onChange(_chunkLQWXOLNUcjs.entityId.call(void 0, item), item)
    }) : void 0,
    [selectByExactCode, doctors, onChange]
  );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      onKeyDown: exactKeyDown,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      loading: (_a = field.loading) != null ? _a : !doctors,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : DOCTOR_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : DOCTOR_LOADING_TEXT
    }
  );
}

// src/ui/autocomplete/InsuranceAutocomplete.tsx


var INSURANCE_NO_OPTIONS_TEXT = "Sin obras sociales";
var INSURANCE_LOADING_TEXT = "Cargando obras sociales\u2026";
var insuranceCode = (insurance) => {
  var _a, _b, _c;
  return (_c = insurance.code) != null ? _c : (_b = /^\s*(\d+)/.exec((_a = insurance.insurance) != null ? _a : "")) == null ? void 0 : _b[1];
};
function InsuranceAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, insurances, suspendedCodes, getLabel, selectByExactCode, ...field } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useInsuranceSearch.call(void 0, {
    source: { items: insurances },
    suspendedCodes,
    toOption: getLabel ? (insurance) => ({
      id: _chunkLQWXOLNUcjs.entityId.call(void 0, insurance),
      label: getLabel(insurance),
      raw: insurance
    }) : void 0,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const exactKeyDown = _react.useMemo.call(void 0, 
    () => selectByExactCode ? _chunkLQWXOLNUcjs.createExactCodeKeyDown.call(void 0, {
      findMatch: (text) => _chunkLQWXOLNUcjs.findExactCodeMatch.call(void 0, insurances, text, { getCode: insuranceCode }),
      onSelect: (item) => onChange(_chunkLQWXOLNUcjs.entityId.call(void 0, item), item)
    }) : void 0,
    [selectByExactCode, insurances, onChange]
  );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      onKeyDown: exactKeyDown,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      showSecondary: true,
      loading: (_a = field.loading) != null ? _a : !insurances,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : INSURANCE_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : INSURANCE_LOADING_TEXT
    }
  );
}

// src/ui/autocomplete/PatientDniAutocomplete.tsx


var DNI_SCAN_ERROR_TEXT = "No se pudo leer el DNI escaneado";
var PATIENT_LOADING_TEXT = "Cargando pacientes\u2026";
function PatientDniAutocomplete(props) {
  var _a;
  const { value, onChange, patients, onScan, onTextChange, onBlur, ...field } = props;
  const { text, filterText, setText, onHookInput, onInputChange } = useComboboxText({ onFreeTextChange: onTextChange });
  const search = _chunkLQWXOLNUcjs.usePatientSearch.call(void 0, {
    source: { items: patients },
    showAllWhenEmpty: false,
    inputValue: filterText,
    onInputValueChange: onHookInput
  });
  const currentDni = value === null || value === void 0 ? "" : String(value).trim();
  const lastSentRef = _react.useRef.call(void 0, null);
  _react.useEffect.call(void 0, () => {
    lastSentRef.current = null;
  }, [currentDni]);
  const emit = (dni, raw) => {
    lastSentRef.current = dni;
    onChange(dni, raw);
  };
  const lastScanRef = _react.useRef.call(void 0, null);
  const [scanFailed, setScanFailed] = _react.useState.call(void 0, false);
  const resolveScan = (typed) => {
    if (typed === lastScanRef.current) return;
    lastScanRef.current = typed;
    const scan = _chunkLQWXOLNUcjs.parseDniScan.call(void 0, typed);
    if (scan) {
      const dni = String(scan.dni);
      setText(dni);
      lastSentRef.current = dni;
    } else {
      setText(currentDni);
      onTextChange == null ? void 0 : onTextChange(currentDni);
      setScanFailed(true);
    }
    onScan == null ? void 0 : onScan(scan, typed);
  };
  const commit = (typed) => {
    var _a2;
    if (_chunkLQWXOLNUcjs.isDniScan.call(void 0, typed)) {
      resolveScan(typed);
      return;
    }
    const dni = typed.trim();
    if (!dni) return;
    if (dni === currentDni || dni === lastSentRef.current) return;
    emit(dni, (_a2 = search.getOptionById(dni)) == null ? void 0 : _a2.raw);
  };
  const handleInputChange = (next, reason) => {
    if (reason === "input" || reason === "clear") {
      lastScanRef.current = null;
      setScanFailed(false);
    }
    onInputChange(next, reason);
  };
  const handleBlur = (event) => {
    var _a2;
    commit((_a2 = event.target.value) != null ? _a2 : text);
    onBlur == null ? void 0 : onBlur(event);
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      search,
      text,
      onInputChange: handleInputChange,
      value: currentDni,
      onChange: emit,
      freeSolo: true,
      showUnknownValue: true,
      showSecondary: true,
      onCommitText: commit,
      onBlur: handleBlur,
      inputMode: "numeric",
      loadingText: (_a = field.loadingText) != null ? _a : PATIENT_LOADING_TEXT,
      error: scanFailed || field.error,
      helperText: scanFailed ? DNI_SCAN_ERROR_TEXT : field.helperText
    }
  );
}

// src/ui/autocomplete/StudyAutocomplete.tsx


var STUDY_NO_OPTIONS_TEXT = "Sin resultados";
var STUDY_LOADING_TEXT = "Cargando estudios\u2026";
function StudyAutocomplete(props) {
  var _a;
  const {
    value,
    onChange,
    studies,
    includeSubItems,
    excludeIds,
    filter,
    getLabel,
    labelDeps,
    profiles,
    onProfileSelect,
    clearOnSelect,
    selectedLabel,
    onEnter,
    noOptionsText,
    ...field
  } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useStudySearch.call(void 0, {
    source: { items: studies },
    includeSubItems,
    profiles,
    excludeIds,
    filter,
    toOption: getLabel ? (study) => ({
      id: _chunkLQWXOLNUcjs.entityId.call(void 0, study),
      label: getLabel(study),
      raw: study,
      kind: "study"
    }) : void 0,
    deps: labelDeps,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const tools = _react.useMemo.call(void 0, 
    () => ({
      findByExactCode: search.findByExactCode,
      resolveExact: search.resolveExact,
      reset: search.reset
    }),
    [search.findByExactCode, search.resolveExact, search.reset]
  );
  const handleChange = (id, raw) => {
    const option = id ? search.options.find((o) => o.id === id && o.raw === raw) : void 0;
    if (option && option.kind === "profile") {
      onProfileSelect == null ? void 0 : onProfileSelect(option.raw);
      search.reset();
      return;
    }
    onChange(id, raw);
    if (clearOnSelect) search.reset();
  };
  const handleKeyDown = (event) => {
    if (event.key !== "Enter" || !onEnter) return;
    event.preventDefault();
    if (event.currentTarget.getAttribute("aria-activedescendant")) return;
    onEnter(skin.text, tools);
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value: clearOnSelect ? null : value,
      onChange: handleChange,
      onKeyDown: onEnter ? handleKeyDown : void 0,
      preventEnterWhileSearching: !onEnter,
      getInputLabel: selectedLabel ? (option) => option.kind === "study" ? selectedLabel(option.raw) : option.label : void 0,
      loading: (_a = field.loading) != null ? _a : !studies,
      noOptionsText: noOptionsText != null ? noOptionsText : STUDY_NO_OPTIONS_TEXT,
      loadingText: STUDY_LOADING_TEXT
    }
  );
}

// src/ui/autocomplete/WorksheetAutocomplete.tsx

var WORKSHEET_NO_OPTIONS_TEXT = "Sin planillas";
var WORKSHEET_LOADING_TEXT = "Cargando planillas\u2026";
function WorksheetAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, worksheets, clearOnSelect, onEnter, onKeyDown, ...field } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useWorksheetSearch.call(void 0, {
    source: { items: worksheets },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (!onEnter || event.key !== "Enter") return;
    event.preventDefault();
    if (event.currentTarget.getAttribute("aria-activedescendant")) return;
    onEnter(skin.text, {
      findByCode: search.findByCode,
      reset: () => skin.setText("")
    });
  };
  const handleChange = (id, raw) => {
    onChange(id, raw);
    if (clearOnSelect && id) skin.setText("");
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Combobox,
    {
      ...field,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      onKeyDown: onKeyDown || onEnter ? handleKeyDown : void 0,
      value: clearOnSelect ? null : value,
      onChange: handleChange,
      loading: (_a = field.loading) != null ? _a : !worksheets,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : WORKSHEET_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : WORKSHEET_LOADING_TEXT
    }
  );
}

// src/ui/datepicker/DatePicker.tsx


// src/ui/datepicker/Calendar.tsx


// src/ui/datepicker/dateUtils.ts
var MIN_YEAR = 1900;
var MAX_YEAR = 2099;
var pad = (value, size = 2) => String(value).padStart(size, "0");
var emptyParts = () => ({ day: "", month: "", year: "" });
function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}
function today() {
  const now2 = /* @__PURE__ */ new Date();
  return { y: now2.getFullYear(), m: now2.getMonth() + 1, d: now2.getDate() };
}
var ymdKey = (value) => value.y * 1e4 + value.m * 100 + value.d;
var sameDay = (a, b) => Boolean(a && b && ymdKey(a) === ymdKey(b));
function parseValue(value) {
  if (!value) return null;
  const plain = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (plain) {
    const result = { y: Number(plain[1]), m: Number(plain[2]), d: Number(plain[3]) };
    return result.d <= daysInMonth(result.y, result.m) ? result : null;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}
function formatOutput(value, format) {
  if (format === "date") return `${pad(value.y, 4)}-${pad(value.m)}-${pad(value.d)}`;
  return new Date(value.y, value.m - 1, value.d, 0, 0, 0, 0).toISOString();
}
function partsFromYmd(value) {
  return { day: pad(value.d), month: pad(value.m), year: pad(value.y, 4) };
}
function composeParts(parts) {
  if (!parts.day || !parts.month || parts.year.length !== 4) return null;
  const result = { y: Number(parts.year), m: Number(parts.month), d: Number(parts.day) };
  if (result.y < MIN_YEAR || result.y > MAX_YEAR) return null;
  if (result.m < 1 || result.m > 12 || result.d < 1) return null;
  if (result.d > daysInMonth(result.y, result.m)) return null;
  return result;
}
function incompleteDate(parts) {
  if (composeParts(parts) || !(parts.day || parts.month || parts.year)) return null;
  const written = Number(parts.day) >= 1 && Number(parts.month) >= 1 && Number(parts.year) >= 1e3;
  return written ? "Esa fecha no existe" : "La fecha est\xE1 incompleta";
}
function typeNumber(buffer, digit, max, min = 0) {
  let combined = (/^\d*$/.test(buffer) ? buffer : "") + digit;
  if (combined.length === 2 && (Number(combined) > max || Number(combined) < min)) combined = digit;
  const done = combined.length === 2 || Number(combined) > Math.floor(max / 10);
  return { value: pad(Number(combined)), buffer: done ? "" : combined, advance: done };
}
function typeYear(buffer, digit) {
  const next = (/^\d{4,}$/.test(buffer) || !/^\d*$/.test(buffer) ? "" : buffer) + digit;
  return { value: next.padStart(4, "0"), buffer: next, advance: next.length === 4 };
}
function typeDigit(parts, section, buffer, digit) {
  if (!/^\d$/.test(digit)) return { parts, buffer, advance: false };
  const result = section === "year" ? typeYear(buffer, digit) : typeNumber(buffer, digit, section === "day" ? 31 : 12, 1);
  return { parts: { ...parts, [section]: result.value }, buffer: result.buffer, advance: result.advance };
}
function stepSection(parts, section, direction, now2) {
  if (section === "year") {
    const current2 = parts.year ? Number(parts.year) : null;
    if (current2 === null) return { ...parts, year: pad(now2.y, 4) };
    const next = Math.min(MAX_YEAR, Math.max(MIN_YEAR, current2 + direction));
    return { ...parts, year: pad(next, 4) };
  }
  if (section === "month") {
    const current2 = parts.month ? Number(parts.month) : null;
    if (current2 === null) return { ...parts, month: pad(now2.m) };
    return { ...parts, month: pad((current2 - 1 + direction + 12) % 12 + 1) };
  }
  const year = parts.year.length === 4 ? Number(parts.year) : now2.y;
  const month = parts.month ? Number(parts.month) : now2.m;
  const max = daysInMonth(year, Math.min(12, Math.max(1, month)));
  const current = parts.day ? Number(parts.day) : null;
  if (current === null) return { ...parts, day: pad(now2.d) };
  return { ...parts, day: pad((current - 1 + direction + max) % max + 1) };
}
function monthGrid(year, month) {
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const total = Math.ceil((offset + daysInMonth(year, month)) / 7) * 7;
  const cells = [];
  for (let i = 0; i < total; i += 1) {
    const date = new Date(year, month - 1, 1 - offset + i);
    cells.push({
      y: date.getFullYear(),
      m: date.getMonth() + 1,
      d: date.getDate(),
      outside: date.getMonth() !== month - 1
    });
  }
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}
function addMonths(year, month, delta) {
  const index = year * 12 + (month - 1) + delta;
  return { y: Math.floor(index / 12), m: index % 12 + 1 };
}
var MONTH_NAMES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre"
];
var WEEKDAY_INITIALS = ["L", "M", "M", "J", "V", "S", "D"];
var WEEKDAY_NAMES = ["lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado", "domingo"];
function clampDay(year, month, day) {
  return { y: year, m: month, d: Math.min(day, daysInMonth(year, month)) };
}
function clampYmd(day, min, max) {
  if (min && ymdKey(day) < ymdKey(min)) return min;
  if (max && ymdKey(day) > ymdKey(max)) return max;
  return day;
}
function parsePastedDate(text) {
  const clean = text.trim();
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(clean);
  const local = /^(\d{1,2})([-/.])(\d{1,2})\2(\d{4}|\d{2})$/.exec(clean);
  if (!iso && !local) return null;
  const [y, m, d] = iso ? [iso[1], iso[2], iso[3]] : [local[4], local[3], local[1]];
  let year = Number(y);
  if (y.length === 2) year += year + 2e3 > today().y + 10 ? 1900 : 2e3;
  return composeParts({ day: d, month: m, year: String(year) });
}
function dateBounds({ minDate, maxDate, disablePast, disableFuture }) {
  const now2 = today();
  let min = parseValue(minDate);
  let max = parseValue(maxDate);
  if (disablePast && (!min || ymdKey(min) <= ymdKey(now2))) min = now2;
  if (disableFuture && (!max || ymdKey(max) >= ymdKey(now2))) max = now2;
  return { min, max };
}
var shortDate = (day) => `${pad(day.d)}-${pad(day.m)}-${day.y}`;
function dateError(date, limits) {
  var _a;
  const day = parseValue(date);
  if (!day) return null;
  const { min, max } = dateBounds(limits);
  const now2 = today();
  if (min && ymdKey(day) < ymdKey(min)) {
    return limits.disablePast && sameDay(min, now2) ? "Tiene que ser desde hoy" : `Tiene que ser desde el ${shortDate(min)}`;
  }
  if (max && ymdKey(day) > ymdKey(max)) {
    return limits.disableFuture && sameDay(max, now2) ? "Tiene que ser hasta hoy" : `Tiene que ser hasta el ${shortDate(max)}`;
  }
  return ((_a = limits.isDateDisabled) == null ? void 0 : _a.call(limits, formatOutput(day, "date"))) ? "Ese d\xEDa no se puede elegir" : null;
}
var dayNumber = (day) => Date.UTC(day.y, day.m - 1, day.d) / 864e5;
function dateRangeError(from, to, { maxDays } = {}) {
  const first = parseValue(from);
  const last = parseValue(to);
  if (!first || !last) return null;
  const days = dayNumber(last) - dayNumber(first) + 1;
  if (days < 1) return "La fecha \xABhasta\xBB es anterior a \xABdesde\xBB";
  if (maxDays && days > maxDays) return `El rango puede ser de hasta ${maxDays} ${maxDays === 1 ? "d\xEDa" : "d\xEDas"}.`;
  return null;
}
function addDays({ y, m, d }, delta) {
  const date = new Date(y, m - 1, d + delta);
  return { y: date.getFullYear(), m: date.getMonth() + 1, d: date.getDate() };
}
function weekdayIndex({ y, m, d }) {
  return (new Date(y, m - 1, d).getDay() + 6) % 7;
}
function weekStart(day) {
  return addDays(day, -weekdayIndex(day));
}

// src/ui/datepicker/Calendar.tsx

var capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
var dayLabel = (day) => `${day.d} de ${MONTH_NAMES[day.m - 1]} de ${day.y}`;
var YEAR_COLUMNS = 4;
var iconButton = "flex size-8 items-center justify-center rounded-full text-deva-ink-soft focus-visible:outline-2 focus-visible:outline-deva-action";
function Calendar({
  selected,
  onSelect,
  isDisabled,
  min = null,
  max = null,
  range,
  holidays,
  onEscape
}) {
  var _a, _b, _c, _d;
  const now2 = today();
  const [initial] = _react.useState.call(void 0, () => {
    var _a2, _b2;
    return selected != null ? selected : clampYmd((_b2 = (_a2 = range == null ? void 0 : range.from) != null ? _a2 : range == null ? void 0 : range.to) != null ? _b2 : now2, min, max);
  });
  const [view, setView] = _react.useState.call(void 0, { y: initial.y, m: initial.m });
  const [focusDay, setFocusDay] = _react.useState.call(void 0, initial);
  const [yearView, setYearView] = _react.useState.call(void 0, false);
  const [focusYear, setFocusYear] = _react.useState.call(void 0, initial.y);
  const rootRef = _react.useRef.call(void 0, null);
  const shouldFocus = _react.useRef.call(void 0, true);
  const weeks = monthGrid(view.y, view.m);
  const from = (_a = range == null ? void 0 : range.from) != null ? _a : null;
  const to = (_b = range == null ? void 0 : range.to) != null ? _b : null;
  const shaded = from && to && ymdKey(from) <= ymdKey(to) ? { from: ymdKey(from), to: ymdKey(to) } : null;
  const named = /* @__PURE__ */ new Map();
  holidays == null ? void 0 : holidays.forEach((holiday) => {
    const { date, name } = typeof holiday === "string" ? { date: holiday, name: void 0 } : holiday;
    const day = parseValue(date);
    if (day) named.set(ymdKey(day), name != null ? name : "");
  });
  const monthHolidays = [...named].filter(([key]) => Math.floor(key / 100) === view.y * 100 + view.m).sort(([a], [b]) => a - b);
  const firstYear = (_c = min == null ? void 0 : min.y) != null ? _c : MIN_YEAR;
  const lastYear = (_d = max == null ? void 0 : max.y) != null ? _d : MAX_YEAR;
  const years = [];
  for (let year = firstYear; year <= lastYear; year += 1) years.push(year);
  const clampYear = (year) => Math.min(lastYear, Math.max(firstYear, year));
  _react.useEffect.call(void 0, () => {
    var _a2, _b2;
    if (yearView || !shouldFocus.current) return;
    (_b2 = (_a2 = rootRef.current) == null ? void 0 : _a2.querySelector(`[data-day="${focusDay.y}-${focusDay.m}-${focusDay.d}"]`)) == null ? void 0 : _b2.focus();
  }, [focusDay, view, yearView]);
  _react.useEffect.call(void 0, () => {
    var _a2, _b2;
    if (!yearView) return;
    const option = (_a2 = rootRef.current) == null ? void 0 : _a2.querySelector(`[data-year="${focusYear}"]`);
    (_b2 = option == null ? void 0 : option.scrollIntoView) == null ? void 0 : _b2.call(option, { block: "nearest" });
    option == null ? void 0 : option.focus();
  }, [yearView, focusYear]);
  const goTo = (day) => {
    shouldFocus.current = true;
    setFocusDay(day);
    setView({ y: day.y, m: day.m });
  };
  const moveDays = (days) => {
    const next2 = new Date(focusDay.y, focusDay.m - 1, focusDay.d + days);
    goTo({ y: next2.getFullYear(), m: next2.getMonth() + 1, d: next2.getDate() });
  };
  const moveMonths = (months) => {
    const next2 = addMonths(focusDay.y, focusDay.m, months);
    goTo(clampDay(next2.y, next2.m, focusDay.d));
  };
  const weekday = () => (new Date(focusDay.y, focusDay.m - 1, focusDay.d).getDay() + 6) % 7;
  const handleGridKeyDown = (event) => {
    const steps = {
      ArrowLeft: () => moveDays(-1),
      ArrowRight: () => moveDays(1),
      ArrowUp: () => moveDays(-7),
      ArrowDown: () => moveDays(7),
      PageUp: () => moveMonths(-1),
      PageDown: () => moveMonths(1),
      Home: () => moveDays(-weekday()),
      End: () => moveDays(6 - weekday())
    };
    const step = steps[event.key];
    if (step) {
      event.preventDefault();
      step();
    }
  };
  const handleYearKeyDown = (event) => {
    const targets = {
      ArrowLeft: focusYear - 1,
      ArrowRight: focusYear + 1,
      ArrowUp: focusYear - YEAR_COLUMNS,
      ArrowDown: focusYear + YEAR_COLUMNS,
      Home: firstYear,
      End: lastYear
    };
    const target = targets[event.key];
    if (target === void 0) return;
    event.preventDefault();
    setFocusYear(clampYear(target));
  };
  const chooseYear = (year) => {
    goTo(clampYmd({ y: year, m: view.m, d: 1 }, min, max));
    setYearView(false);
  };
  const prev = addMonths(view.y, view.m, -1);
  const next = addMonths(view.y, view.m, 1);
  const prevOff = min !== null && ymdKey({ ...prev, d: daysInMonth(prev.y, prev.m) }) < ymdKey(min);
  const nextOff = max !== null && ymdKey({ ...next, d: 1 }) > ymdKey(max);
  const monthTitle = `${capitalize(MONTH_NAMES[view.m - 1])} ${view.y}`;
  const monthButtons = [
    { label: "Mes anterior", month: prev, off: prevOff, icon: "size-4 rotate-180" },
    { label: "Mes siguiente", month: next, off: nextOff, icon: "size-4" }
  ];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ref: rootRef,
      className: "w-[304px] p-3 font-deva text-deva-ink",
      onKeyDown: (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          onEscape == null ? void 0 : onEscape();
        }
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "button",
            {
              type: "button",
              "aria-expanded": yearView,
              onClick: () => {
                setFocusYear(clampYear(view.y));
                setYearView((current) => !current);
              },
              className: "flex h-8 items-center gap-1 rounded-deva px-2 text-sm font-semibold hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action",
              children: [
                monthTitle,
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, { className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-4 transition-transform duration-150", yearView && "rotate-180") })
              ]
            }
          ),
          !yearView && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex gap-1", children: monthButtons.map((button) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "button",
            {
              type: "button",
              "aria-label": button.label,
              "aria-disabled": button.off || void 0,
              onClick: () => {
                if (!button.off) goTo(clampYmd({ ...button.month, d: 1 }, min, max));
              },
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                iconButton,
                button.off ? "cursor-not-allowed opacity-40" : "hover:bg-deva-surface-2 hover:text-deva-ink"
              ),
              children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronRightIcon, { className: button.icon })
            },
            button.label
          )) })
        ] }),
        yearView ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            role: "listbox",
            "aria-label": "A\xF1o",
            onKeyDown: handleYearKeyDown,
            className: "grid max-h-[232px] grid-cols-4 gap-1 overflow-y-auto",
            children: years.map((year) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "button",
              {
                type: "button",
                role: "option",
                "data-year": year,
                tabIndex: year === focusYear ? 0 : -1,
                "aria-selected": year === view.y,
                "aria-current": year === now2.y ? "true" : void 0,
                onClick: () => chooseYear(year),
                className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "h-9 rounded-full text-sm focus-visible:outline-2 focus-visible:outline-deva-action",
                  year === view.y ? "bg-deva-action font-semibold text-deva-on-action" : "hover:bg-deva-surface-2",
                  year === now2.y && year !== view.y && "border border-deva-ink-soft/50"
                ),
                children: year
              },
              year
            ))
          }
        ) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "div",
            {
              role: "grid",
              "aria-label": monthTitle,
              "aria-multiselectable": shaded ? true : void 0,
              onKeyDown: handleGridKeyDown,
              children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "row", className: "mb-1 grid grid-cols-7", children: WEEKDAY_INITIALS.map((initial_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "span",
                  {
                    role: "columnheader",
                    className: "flex size-10 items-center justify-center text-xs font-semibold text-deva-ink-soft",
                    children: initial_
                  },
                  index
                )) }),
                weeks.map((week) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "row", className: "grid grid-cols-7", children: week.map((day) => {
                  const key = ymdKey(day);
                  const disabled = Boolean(isDisabled == null ? void 0 : isDisabled(day));
                  const isSelected = sameDay(day, selected);
                  const mark = shaded && key >= shaded.from && key <= shaded.to ? key === shaded.from || key === shaded.to ? "end" : "middle" : void 0;
                  const filled = isSelected || mark === "end";
                  const isToday = sameDay(day, now2);
                  const isFocus = sameDay(day, focusDay);
                  const holiday = named.get(key);
                  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                    "button",
                    {
                      type: "button",
                      role: "gridcell",
                      "data-day": `${day.y}-${day.m}-${day.d}`,
                      "data-autofocus": isFocus ? "" : void 0,
                      "data-range": mark,
                      "data-holiday": holiday === void 0 ? void 0 : "",
                      "aria-label": holiday === void 0 ? dayLabel(day) : `${dayLabel(day)}, feriado${holiday && `: ${holiday}`}`,
                      "aria-selected": isSelected || mark !== void 0,
                      "aria-current": isToday ? "date" : void 0,
                      "aria-disabled": disabled || void 0,
                      tabIndex: isFocus ? 0 : -1,
                      onClick: () => {
                        if (!disabled) onSelect(day);
                      },
                      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                        "relative mx-auto flex size-10 items-center justify-center text-sm focus-visible:outline-2 focus-visible:outline-deva-action",
                        mark === "middle" && !filled && "bg-deva-action/10",
                        // En el medio del rango es una banda corrida; hoy conserva su borde redondo.
                        (mark !== "middle" || filled || isToday) && "rounded-full",
                        day.outside && !filled && "text-deva-ink-soft/60",
                        !disabled && !filled && "hover:bg-deva-surface-2",
                        isToday && !filled && "border border-deva-ink-soft/50",
                        filled && "bg-deva-action font-semibold text-deva-on-action",
                        disabled && "cursor-not-allowed opacity-40"
                      ),
                      children: [
                        day.d,
                        holiday !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                          "span",
                          {
                            "aria-hidden": "true",
                            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                              "absolute bottom-1 size-1 rounded-full",
                              filled ? "bg-deva-on-action" : "bg-deva-danger"
                            )
                          }
                        )
                      ]
                    },
                    `${day.y}-${day.m}-${day.d}`
                  );
                }) }, `${week[0].y}-${week[0].m}-${week[0].d}`))
              ]
            }
          ),
          monthHolidays.length > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "ul",
            {
              "aria-label": "Feriados del mes",
              className: "mt-2 border-t border-deva-line pt-2 text-xs text-deva-ink-soft",
              children: monthHolidays.map(([key, name]) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: `${key % 100} \xB7 ${name || "Feriado"}` }, key))
            }
          )
        ] })
      ]
    }
  );
}

// src/ui/datepicker/SectionField.tsx








// src/ui/primitives/Popover.tsx










var PADDING = 8;
var MAX_CONTENT_WIDTH = 380;
var ORIGINS = {
  bottom: { start: "origin-top-left", center: "origin-top", end: "origin-top-right" },
  top: { start: "origin-bottom-left", center: "origin-bottom", end: "origin-bottom-right" },
  right: { start: "origin-top-left", center: "origin-left", end: "origin-bottom-left" },
  left: { start: "origin-top-right", center: "origin-right", end: "origin-bottom-right" }
};
function Popover({
  open,
  onClose,
  anchorRef,
  label,
  labelledBy,
  side = "bottom",
  align = "start",
  offset = 4,
  width,
  initialFocus = "first",
  instant = false,
  id,
  className,
  children
}) {
  var _a, _b, _c;
  const panelRef = _react.useRef.call(void 0, null);
  const inside = _react.useRef.call(void 0, {});
  const closedOutside = _react.useRef.call(void 0, false);
  const latestClose = _react.useRef.call(void 0, onClose);
  latestClose.current = onClose;
  const rect = _chunkBD3QLCOTcjs.useAnchorRect.call(void 0, open, anchorRef);
  const [size, setSize] = _react.useState.call(void 0, null);
  const [, setResized] = _react.useState.call(void 0, 0);
  _react.useLayoutEffect.call(void 0, () => {
    const panel = panelRef.current;
    if (!panel) return setSize(null);
    const next = { width: panel.offsetWidth, height: panel.scrollHeight + panel.offsetHeight - panel.clientHeight };
    setSize((last) => (last == null ? void 0 : last.width) === next.width && last.height === next.height ? last : next);
  });
  const view = { width: window.innerWidth, height: window.innerHeight };
  let position = null;
  if (open && rect && size) {
    const options = { side, align, offset, padding: PADDING };
    const chosen = _chunkBD3QLCOTcjs.placeFloating.call(void 0, rect, size, view, options).side;
    const room = chosen === "bottom" ? view.height - PADDING - rect.top - rect.height - offset : chosen === "top" ? rect.top - PADDING - offset : view.height - PADDING * 2;
    const height = Math.min(size.height, room);
    position = { ..._chunkBD3QLCOTcjs.placeFloating.call(void 0, rect, { ...size, height }, view, { ...options, side: chosen }), maxHeight: room };
  }
  const ready = position !== null;
  const shownSide = (_a = position == null ? void 0 : position.side) != null ? _a : side;
  _react.useEffect.call(void 0, () => {
    const panel = panelRef.current;
    if (!ready || !panel || typeof ResizeObserver === "undefined") return void 0;
    const observer = new ResizeObserver(() => setResized((n) => n + 1));
    Array.from(panel.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [ready]);
  _react.useEffect.call(void 0, () => {
    const panel = panelRef.current;
    if (!ready || !panel || panel.contains(document.activeElement)) return;
    const first = focusables(panel).find((node) => node.tabIndex >= 0);
    const target = typeof initialFocus === "object" ? initialFocus.current : initialFocus === "first" ? first : void 0;
    (target != null ? target : panel).focus();
  }, [ready]);
  _react.useEffect.call(void 0, () => {
    if (!ready) return void 0;
    const isAnchor = (event) => {
      var _a2;
      return (_a2 = anchorRef.current) == null ? void 0 : _a2.contains(event.target);
    };
    const onMouseDown = (event) => {
      if (event === inside.current.press || isAnchor(event)) return;
      closedOutside.current = true;
      latestClose.current("outside");
    };
    const onFocusIn = (event) => {
      if (event === inside.current.focus || isAnchor(event) || closedOutside.current) return;
      latestClose.current("blur");
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [ready, anchorRef]);
  _react.useEffect.call(void 0, () => {
    const anchor = anchorRef.current;
    if (!open || !anchor) return void 0;
    const onKeyDown2 = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      latestClose.current("escape");
    };
    anchor.addEventListener("keydown", onKeyDown2);
    return () => anchor.removeEventListener("keydown", onKeyDown2);
  }, [open, anchorRef]);
  _react.useLayoutEffect.call(void 0, () => {
    if (!open) return void 0;
    return () => {
      var _a2, _b2;
      const now2 = document.activeElement;
      if (closedOutside.current) return;
      if (now2 === document.body || ((_a2 = panelRef.current) == null ? void 0 : _a2.contains(now2))) (_b2 = anchorRef.current) == null ? void 0 : _b2.focus();
    };
  }, [open, anchorRef]);
  if (!open) return null;
  const onKeyDown = (event) => {
    var _a2;
    if (event.key === "Escape") {
      if (event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      onClose("escape");
    }
    if (event.key !== "Tab") return;
    event.stopPropagation();
    const all = focusables(panelRef.current).filter((node) => node.tabIndex >= 0);
    const now2 = document.activeElement;
    const edge = event.shiftKey ? now2 === all[0] || now2 === panelRef.current : now2 === all[all.length - 1];
    if (all.length > 0 && !edge) return;
    event.preventDefault();
    (_a2 = anchorRef.current) == null ? void 0 : _a2.focus();
    onClose("blur");
  };
  const markPress = (event) => {
    inside.current.press = event.nativeEvent;
    closedOutside.current = false;
  };
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        ref: panelRef,
        id,
        role: "dialog",
        "aria-label": label,
        "aria-labelledby": labelledBy,
        tabIndex: -1,
        "data-side": shownSide,
        "data-instant": instant ? "" : void 0,
        onKeyDown,
        onMouseDownCapture: markPress,
        onFocusCapture: (event) => {
          inside.current.focus = event.nativeEvent;
          closedOutside.current = false;
        },
        style: {
          position: "fixed",
          top: (_b = position == null ? void 0 : position.top) != null ? _b : 0,
          left: (_c = position == null ? void 0 : position.left) != null ? _c : 0,
          visibility: position ? void 0 : "hidden",
          width: width === void 0 ? "max-content" : Math.min(width, view.width - PADDING * 2),
          maxWidth: Math.min(width === void 0 ? MAX_CONTENT_WIDTH : Infinity, view.width - PADDING * 2),
          maxHeight: position == null ? void 0 : position.maxHeight
        },
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "z-[1500] overflow-auto rounded-xl border border-deva-line bg-deva-surface font-deva text-sm text-deva-ink shadow-deva-md outline-none",
          ORIGINS[shownSide][align],
          !instant && "transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0",
          className
        ),
        children
      }
    ),
    document.body
  );
}
function usePopover({ defaultOpen = false } = {}) {
  const id = _react.useId.call(void 0, );
  const ref = _react.useRef.call(void 0, null);
  const [state, setState] = _react.useState.call(void 0, { open: defaultOpen, instant: false });
  const setOpen = _react.useCallback.call(void 0, (open) => setState({ open, instant: false }), []);
  return {
    open: state.open,
    setOpen,
    triggerProps: {
      ref,
      // `detail` 0: el clic vino del teclado, y lo que se abre con el teclado no se anima.
      onClick: (event) => setState({ open: !state.open, instant: event.detail === 0 }),
      "aria-haspopup": "dialog",
      "aria-expanded": state.open,
      "aria-controls": state.open ? id : void 0
    },
    popoverProps: {
      id,
      open: state.open,
      onClose: (_reason) => setOpen(false),
      anchorRef: ref,
      instant: state.instant
    }
  };
}

// src/ui/datepicker/SectionField.tsx

var actionClasses = "absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action";
function useFieldsetDisabled(ref) {
  const [blocked, setBlocked] = _react.useState.call(void 0, false);
  const check = () => {
    var _a;
    return setBlocked(Boolean((_a = ref.current) == null ? void 0 : _a.matches(":disabled")));
  };
  _react.useLayoutEffect.call(void 0, check);
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    const observer = new MutationObserver(check);
    for (let node = (_a = ref.current) == null ? void 0 : _a.closest("fieldset"); node; node = (_b = node.parentElement) == null ? void 0 : _b.closest("fieldset")) {
      observer.observe(node, { attributes: true, attributeFilter: ["disabled"] });
    }
    return () => observer.disconnect();
  }, []);
  return blocked;
}
function SectionField({
  label,
  disabled: disabledProp = false,
  error = false,
  helperText,
  required,
  startIcon,
  size: sizeProp,
  hideLabel: hideLabelProp,
  clearable = false,
  id,
  name,
  className,
  sections: sections2,
  separator,
  onType,
  onStep,
  onClearSection,
  onClear,
  onPaste,
  copyText,
  hiddenValue,
  clearLabel,
  reason,
  incomplete,
  fieldError,
  groupError = false,
  describedBy,
  picker
}) {
  var _a, _b;
  const { size, hideLabel } = _chunkBD3QLCOTcjs.fieldLook.call(void 0, sizeProp, hideLabelProp);
  const autoId = _react.useId.call(void 0, );
  const baseId = id != null ? id : autoId;
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const [left, setLeft] = _react.useState.call(void 0, false);
  const [open, setOpen] = _react.useState.call(void 0, { open: false, instant: false });
  const buffer = _react.useRef.call(void 0, "");
  const touched = _react.useRef.call(void 0, false);
  const sectionRefs = _react.useRef.call(void 0, []);
  const fieldRef = _react.useRef.call(void 0, null);
  const contentRef = _react.useRef.call(void 0, null);
  const toggleRef = _react.useRef.call(void 0, null);
  const inputRef = _react.useRef.call(void 0, null);
  const disabled = useFieldsetDisabled(inputRef) || disabledProp;
  const shown = open.open && !disabled;
  const settled = left && !shown;
  const automatic = (_b = (_a = settled ? incomplete : null) != null ? _a : fieldError) != null ? _b : settled && !groupError ? reason : null;
  const invalid = error || groupError || Boolean(automatic);
  const content = error && _chunkBD3QLCOTcjs.hasContent.call(void 0, helperText) ? helperText : automatic != null ? automatic : helperText;
  const helperId = `${baseId}-helper`;
  const description = [_chunkBD3QLCOTcjs.hasContent.call(void 0, content) && helperId, describedBy].filter(Boolean).join(" ") || void 0;
  const hasValue = sections2.some((section) => section.value);
  const floated = focused || shown || hasValue;
  const canClear = clearable && hasValue && !disabled;
  const focusSection = (index) => {
    var _a2;
    return (_a2 = sectionRefs.current[index]) == null ? void 0 : _a2.focus();
  };
  const handleKeyDown = (index) => (event) => {
    if (disabled || event.ctrlKey || event.metaKey || event.altKey) return;
    const last = sections2.length - 1;
    switch (event.key) {
      case "ArrowUp":
      case "ArrowDown":
        event.preventDefault();
        buffer.current = "";
        onStep(index, event.key === "ArrowUp" ? 1 : -1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        if (index > 0) focusSection(index - 1);
        break;
      case "ArrowRight":
        event.preventDefault();
        if (index < last) focusSection(index + 1);
        break;
      case "Backspace":
      case "Delete":
        event.preventDefault();
        buffer.current = "";
        onClearSection(index);
        break;
      default: {
        if (event.key.length !== 1) return;
        event.preventDefault();
        const result = onType(index, event.key, buffer.current);
        if (!result) return;
        buffer.current = result.buffer;
        if (result.advance && index < last) focusSection(index + 1);
      }
    }
  };
  const handlePaste = (event) => {
    event.preventDefault();
    if (disabled) return;
    buffer.current = "";
    onPaste(event.clipboardData.getData("text"));
  };
  const handleCopy = (event) => {
    if (!copyText) return;
    event.preventDefault();
    event.clipboardData.setData("text/plain", copyText);
  };
  const close = () => {
    var _a2, _b2;
    const panel = (_a2 = contentRef.current) == null ? void 0 : _a2.closest('[role="dialog"]');
    if (document.activeElement === document.body || (panel == null ? void 0 : panel.contains(document.activeElement))) (_b2 = toggleRef.current) == null ? void 0 : _b2.focus();
    setOpen({ open: false, instant: false });
  };
  const handleClose = (why) => {
    if (why === "outside") setOpen({ open: false, instant: false });
    else close();
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: fieldRef,
        role: "group",
        "aria-label": label,
        "aria-describedby": description,
        onFocus: () => {
          setFocused(true);
          setLeft(false);
        },
        onBlur: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false);
            setLeft(true);
            buffer.current = "";
          }
        },
        onPointerDown: (event) => {
          touched.current = event.pointerType === "touch";
        },
        onClick: (event) => {
          const byFinger = touched.current;
          touched.current = false;
          if (byFinger && !disabled && !event.target.closest("button")) {
            setOpen({ open: true, instant: false });
          }
        },
        onPaste: handlePaste,
        onCopy: handleCopy,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "relative flex items-center rounded-deva border has-[>button:disabled]:opacity-60 bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150",
          _chunkBD3QLCOTcjs.FIELD_HEIGHT[size],
          startIcon ? "pl-11" : "pl-3.5",
          canClear ? "pr-[5.25rem]" : "pr-12",
          invalid ? "border-deva-danger focus-within:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus-within:border-deva-action focus-within:shadow-[inset_0_0_0_1px_var(--deva-action)]"
        ),
        children: [
          startIcon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft", children: startIcon }),
          !hideLabel && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "span",
            {
              "aria-hidden": true,
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                _chunkBD3QLCOTcjs.FLOATING_LABEL,
                "whitespace-nowrap",
                floated ? "-top-px left-3 -translate-y-1/2 text-xs" : _chunkBD3QLCOTcjs.cx.call(void 0, _chunkBD3QLCOTcjs.LABEL_REST[size], startIcon ? "left-11" : "left-3.5"),
                floated && (focused || shown) && !invalid ? "text-deva-action" : "text-deva-ink-soft"
              ),
              children: [
                label,
                required && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.RequiredMark, {})
              ]
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "div",
            {
              className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex items-center whitespace-nowrap", !floated && !hideLabel && "opacity-0"),
              onMouseDown: (event) => {
                if (event.target === event.currentTarget && !disabled) {
                  event.preventDefault();
                  focusSection(0);
                }
              },
              children: sections2.map((section, index) => {
                var _a2, _b2;
                return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex items-center", children: [
                  index > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": true, className: "whitespace-pre text-deva-ink-soft", children: separator }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                    "span",
                    {
                      ref: (node) => {
                        sectionRefs.current[index] = node;
                      },
                      role: "spinbutton",
                      tabIndex: disabled ? -1 : 0,
                      "aria-label": `${section.name}, ${label}`,
                      "aria-valuemin": section.min,
                      "aria-valuemax": section.max,
                      "aria-valuenow": section.value ? Number(section.value) : void 0,
                      "aria-valuetext": section.value ? (_a2 = section.text) != null ? _a2 : section.value : "Vac\xEDo",
                      "aria-disabled": disabled || void 0,
                      "aria-required": required || void 0,
                      "aria-invalid": invalid || void 0,
                      "aria-describedby": description,
                      onKeyDown: handleKeyDown(index),
                      onFocus: () => {
                        buffer.current = "";
                      },
                      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                        "rounded-sm px-0.5 outline-none tabular-nums focus:bg-deva-action focus:text-deva-on-action",
                        !section.value && "text-deva-ink-soft"
                      ),
                      children: section.value ? (_b2 = section.text) != null ? _b2 : section.value : section.placeholder
                    }
                  )
                ] }, section.key);
              })
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { ref: inputRef, type: "hidden", name, value: hiddenValue }),
          canClear && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "button",
            {
              type: "button",
              "aria-label": clearLabel,
              onClick: () => {
                buffer.current = "";
                onClear();
                focusSection(0);
              },
              className: _chunkBD3QLCOTcjs.cx.call(void 0, actionClasses, "right-11"),
              children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-4" })
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "button",
            {
              ref: toggleRef,
              type: "button",
              disabled,
              "aria-label": picker.buttonLabel,
              "aria-haspopup": "dialog",
              "aria-expanded": shown,
              onClick: (event) => setOpen({ open: !shown, instant: event.detail === 0 }),
              className: _chunkBD3QLCOTcjs.cx.call(void 0, actionClasses, "right-2"),
              children: picker.icon
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.FieldHelper, { id: helperId, tone: invalid ? "error" : "default", className: "mt-1 ml-3.5", children: content }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      Popover,
      {
        open: shown,
        instant: open.instant,
        onClose: handleClose,
        anchorRef: fieldRef,
        label: picker.label,
        initialFocus: {
          get current() {
            var _a2, _b2;
            return (_b2 = (_a2 = contentRef.current) == null ? void 0 : _a2.querySelector("[data-autofocus]")) != null ? _b2 : null;
          }
        },
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ref: contentRef, children: picker.content(close) })
      }
    )
  ] });
}

// src/ui/datepicker/useParts.ts

function useParts({
  value,
  onChange,
  parse,
  compose,
  split,
  blank,
  key,
  format
}) {
  const [parts, setParts] = _react.useState.call(void 0, () => {
    const initial = parse(value);
    return initial ? split(initial) : blank();
  });
  const composed = compose(parts);
  const keyOf = (data) => data ? key(data) : "";
  _react.useEffect.call(void 0, () => {
    const incoming = parse(value);
    if (keyOf(incoming) === keyOf(composed)) return;
    if (incoming) setParts(split(incoming));
    else if (!value) setParts(blank());
  }, [value]);
  const apply = (next) => {
    setParts(next);
    const data = compose(next);
    if (data) {
      if (keyOf(data) !== keyOf(parse(value))) onChange(format(data));
    } else if (value && Object.values(next).every((part) => !part)) {
      onChange("");
    }
  };
  return { parts, composed, apply, clear: () => apply(blank()) };
}

// src/ui/datepicker/DatePicker.tsx

var SECTIONS = [
  { key: "day", placeholder: "DD", name: "D\xEDa", min: 1, max: 31 },
  { key: "month", placeholder: "MM", name: "Mes", min: 1, max: 12 },
  { key: "year", placeholder: "AAAA", name: "A\xF1o", min: MIN_YEAR, max: MAX_YEAR }
];
function DateField({
  value,
  onChange,
  outputFormat = "iso",
  disableFuture,
  disablePast,
  minDate,
  maxDate,
  isDateDisabled,
  holidays,
  compact = false,
  autoDefaultToday = false,
  size,
  hideLabel,
  buttonLabel = "Elegir fecha",
  clearLabel = "Borrar la fecha",
  range,
  onPick,
  ...field
}) {
  const { parts, composed, apply, clear } = useParts({
    value,
    onChange,
    parse: parseValue,
    compose: composeParts,
    split: partsFromYmd,
    blank: emptyParts,
    key: (day) => String(ymdKey(day)),
    format: (day) => formatOutput(day, outputFormat)
  });
  _react.useEffect.call(void 0, () => {
    if (!value && autoDefaultToday) onChange(formatOutput(today(), outputFormat));
  }, []);
  const limits = { disableFuture, disablePast, minDate, maxDate, isDateDisabled };
  const problem = (day) => dateError(formatOutput(day, "date"), limits);
  const bounds = dateBounds(limits);
  const date = composed ? formatOutput(composed, "date") : "";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    SectionField,
    {
      ...field,
      size: size != null ? size : compact ? "sm" : void 0,
      hideLabel: hideLabel != null ? hideLabel : compact,
      sections: SECTIONS.map((section) => ({ ...section, value: parts[section.key] })),
      separator: "-",
      onType: (index, key, buffer) => {
        if (!/^\d$/.test(key)) return null;
        const result = typeDigit(parts, SECTIONS[index].key, buffer, key);
        apply(result.parts);
        return result;
      },
      onStep: (index, direction) => apply(stepSection(parts, SECTIONS[index].key, direction, today())),
      onClearSection: (index) => apply({ ...parts, [SECTIONS[index].key]: "" }),
      onClear: clear,
      onPaste: (text) => {
        const day = parsePastedDate(text);
        if (day) apply(partsFromYmd(day));
      },
      copyText: composed ? `${parts.day}-${parts.month}-${parts.year}` : "",
      hiddenValue: composed ? formatOutput(composed, outputFormat) : "",
      clearLabel,
      reason: dateError(date, limits),
      incomplete: incompleteDate(parts),
      picker: {
        label: "Calendario",
        buttonLabel,
        icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CalendarIcon, {}),
        content: (close) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          Calendar,
          {
            selected: composed != null ? composed : parseValue(value),
            isDisabled: (day) => problem(day) !== null,
            min: bounds.min,
            max: bounds.max,
            range: range && { from: parseValue(range.from), to: parseValue(range.to) },
            holidays,
            onEscape: close,
            onSelect: (day) => {
              apply(partsFromYmd(day));
              close();
              onPick == null ? void 0 : onPick();
            }
          }
        )
      }
    }
  );
}
function DatePicker(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DateField, { ...props });
}

// src/ui/datepicker/RangeGroup.tsx


function RangeGroup({
  label,
  hideLabel = false,
  helperText,
  error,
  className,
  first,
  second,
  footer
}) {
  const labelId = `${_react.useId.call(void 0, )}-label`;
  const group = _chunkBD3QLCOTcjs.useGroupMessages.call(void 0, { helperText, error });
  const secondRef = _react.useRef.call(void 0, null);
  const state = {
    describedBy: group.invalid ? group.describedBy : void 0,
    invalid: group.invalid,
    focusSecond: () => {
      var _a, _b;
      return (_b = (_a = secondRef.current) == null ? void 0 : _a.querySelector('[role="spinbutton"]')) == null ? void 0 : _b.focus();
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      role: "group",
      "aria-labelledby": labelId,
      "aria-describedby": group.describedBy,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-w-0 font-deva", className),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: labelId, className: hideLabel ? "sr-only" : "mb-2 block text-sm font-semibold text-deva-ink", children: label }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-start gap-3", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "min-w-0 flex-[1_1_12rem]", children: first(state) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ref: secondRef, className: "min-w-0 flex-[1_1_12rem]", children: second(state) })
        ] }),
        group.messages,
        footer
      ]
    }
  );
}
function RangePresets({
  presets,
  disabled,
  onPick
}) {
  if (!(presets == null ? void 0 : presets.length)) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-2 flex flex-wrap gap-2", children: presets.map((preset) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _chunkBD3QLCOTcjs.Button,
    {
      size: "sm",
      variant: "outline",
      tone: "neutral",
      disabled,
      onClick: () => onPick(preset.range()),
      children: preset.label
    },
    preset.label
  )) });
}

// src/ui/datepicker/DateRangeField.tsx

function DateRangeField({
  value,
  onChange,
  error,
  fromLabel = "Desde",
  toLabel = "Hasta",
  maxDays,
  presets,
  outputFormat = "date",
  size,
  disabled,
  required,
  disableFuture,
  minDate,
  maxDate,
  holidays,
  ...group
}) {
  const shared = { size, disabled, required, disableFuture, minDate, maxDate, holidays, outputFormat, range: value };
  const convert = (text) => {
    const day = parseValue(text);
    return day ? formatOutput(day, outputFormat) : "";
  };
  const field = (side, label) => ({
    ...shared,
    label,
    value: value[side],
    onChange: (next) => onChange({ ...value, [side]: next }),
    buttonLabel: `Elegir fecha, ${label}`,
    clearLabel: `Borrar la fecha, ${label}`
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    RangeGroup,
    {
      ...group,
      error: error || dateRangeError(value.from, value.to, { maxDays }),
      first: ({ describedBy, invalid, focusSecond }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        DateField,
        {
          ...field("from", fromLabel),
          groupError: invalid,
          describedBy,
          onPick: () => {
            if (!value.to) focusSecond();
          }
        }
      ),
      second: ({ describedBy, invalid }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DateField, { ...field("to", toLabel), groupError: invalid, describedBy }),
      footer: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        RangePresets,
        {
          presets,
          disabled,
          onPick: ({ from, to }) => onChange({ from: convert(from), to: convert(to) })
        }
      )
    }
  );
}

// src/ui/datepicker/TimeField.tsx


// src/ui/datepicker/timeUtils.ts
var emptyTime = () => ({ hour: "", minute: "" });
function parseTime(value) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value != null ? value : "");
  return match ? { hour: match[1], minute: match[2] } : null;
}
var composeTime = ({ hour, minute }) => hour && minute ? `${hour}:${minute}` : null;
function parsePastedTime(text) {
  const match = /^(\d{1,2})[:.]?(\d{2})$/.exec(text.trim());
  return match ? parseTime(`${pad(Number(match[1]))}:${match[2]}`) : null;
}
function timeError(value, { min, max }) {
  if (!value || !parseTime(value)) return null;
  if (min && value < min) return `Tiene que ser desde las ${min}`;
  if (max && value > max) return `Tiene que ser hasta las ${max}`;
  return null;
}
var toMinutes = ({ hour, minute }) => Number(hour) * 60 + Number(minute);
function hoursLabel(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (rest === 0) return `${hours} h`;
  return hours === 0 ? `${rest} min` : `${hours} h ${rest} min`;
}
function timeRangeInfo(start, end) {
  const first = parseTime(start);
  const last = parseTime(end);
  if (!first || !last) return null;
  const from = toMinutes(first);
  const to = toMinutes(last);
  const crossesMidnight = to <= from;
  const minutes = crossesMidnight ? to + 24 * 60 - from : to - from;
  const text = `Dura ${hoursLabel(minutes)}${crossesMidnight ? " y termina al d\xEDa siguiente" : ""}`;
  return { minutes, crossesMidnight, text };
}

// src/ui/datepicker/TimeField.tsx

var SECTIONS2 = [
  { key: "hour", name: "Hora", placeholder: "HH", min: 0, max: 23 },
  { key: "minute", name: "Minutos", placeholder: "mm", min: 0, max: 59 }
];
var now = () => {
  const date = /* @__PURE__ */ new Date();
  return { hour: date.getHours(), minute: date.getMinutes() };
};
function TimeInput({
  value,
  onChange,
  min,
  max,
  minuteStep = 5,
  buttonLabel = "Elegir hora",
  clearLabel = "Borrar la hora",
  ...field
}) {
  const { parts, composed, apply, clear } = useParts({
    value,
    onChange,
    parse: (text) => parseTime(text) ? text : null,
    compose: composeTime,
    split: (time) => parseTime(time),
    blank: emptyTime,
    key: (time) => time,
    format: (time) => time
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    SectionField,
    {
      ...field,
      sections: SECTIONS2.map((section) => ({ ...section, value: parts[section.key] })),
      separator: ":",
      onType: (index, key, buffer) => {
        if (key === ":" && index === 0) return { buffer: "", advance: true };
        if (!/^\d$/.test(key)) return null;
        const section = SECTIONS2[index];
        const result = typeNumber(buffer, key, section.max);
        apply({ ...parts, [section.key]: result.value });
        return result;
      },
      onStep: (index, direction) => {
        const { key, max: top } = SECTIONS2[index];
        const next = parts[key] ? (Number(parts[key]) + direction + top + 1) % (top + 1) : now()[key];
        apply({ ...parts, [key]: pad(next) });
      },
      onClearSection: (index) => apply({ ...parts, [SECTIONS2[index].key]: "" }),
      onClear: clear,
      onPaste: (text) => {
        const time = parsePastedTime(text);
        if (time) apply(time);
      },
      copyText: composed != null ? composed : "",
      hiddenValue: composed != null ? composed : "",
      clearLabel,
      reason: timeError(composed, { min, max }),
      incomplete: !composed && (parts.hour || parts.minute) ? "La hora est\xE1 incompleta" : null,
      picker: {
        label: "Reloj",
        buttonLabel,
        icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ClockIcon, {}),
        content: (close) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          Clock,
          {
            parts,
            min,
            max,
            step: minuteStep,
            onHour: (time) => apply(time),
            onMinute: (time) => {
              apply(time);
              close();
            }
          }
        )
      }
    }
  );
}
function TimeField(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, TimeInput, { ...props });
}
var COLUMNS = ["hour", "minute"];
function Clock({ parts, min, max, step, onHour, onMinute }) {
  const rootRef = _react.useRef.call(void 0, null);
  const minutes = [.../* @__PURE__ */ new Set([...Array.from({ length: 60 }, (_, i) => i).filter((i) => i % step === 0)])];
  if (parts.minute && !minutes.includes(Number(parts.minute))) minutes.push(Number(parts.minute));
  minutes.sort((a, b) => a - b);
  const values = { hour: Array.from({ length: 24 }, (_, i) => pad(i)), minute: minutes.map((i) => pad(i)) };
  const [focus, setFocus] = _react.useState.call(void 0, () => ({
    hour: parts.hour || pad(now().hour),
    minute: parts.minute || pad(now().minute - now().minute % step)
  }));
  const outside = (time) => Boolean(min && time < min || max && time > max);
  const hourOf = parts.hour || pad(now().hour);
  const disabled = (column, option) => column === "minute" ? outside(`${hourOf}:${option}`) : Boolean(min && option < min.slice(0, 2) || max && option > max.slice(0, 2));
  const select = (column, option) => {
    if (disabled(column, option)) return;
    setFocus((current) => ({ ...current, [column]: option }));
    if (column === "minute") return onMinute({ hour: hourOf, minute: option });
    let time = `${option}:${parts.minute || "00"}`;
    if (min && time < min) time = min;
    if (max && time > max) time = max;
    return onHour(parseTime(time));
  };
  const list = (column) => {
    var _a;
    return (_a = rootRef.current) == null ? void 0 : _a.querySelector(`[data-column="${column}"]`);
  };
  const focusOption = (column, option) => {
    var _a, _b;
    setFocus((current) => ({ ...current, [column]: option }));
    (_b = (_a = list(column)) == null ? void 0 : _a.querySelector(`[data-option="${option}"]`)) == null ? void 0 : _b.focus();
  };
  _react.useLayoutEffect.call(void 0, () => {
    COLUMNS.forEach((column) => {
      const box = list(column);
      const option = box == null ? void 0 : box.querySelector('[tabindex="0"]');
      if (box && option) box.scrollTop = option.offsetTop - (box.clientHeight - option.offsetHeight) / 2;
    });
  }, []);
  const onKeyDown = (column) => (event) => {
    const options = values[column];
    const at = options.indexOf(focus[column]);
    const targets = {
      ArrowUp: at - 1,
      ArrowDown: at + 1,
      Home: 0,
      End: options.length - 1
    };
    if (event.key in targets) {
      event.preventDefault();
      focusOption(column, options[Math.min(options.length - 1, Math.max(0, targets[event.key]))]);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const other = event.key === "ArrowLeft" ? "hour" : "minute";
      focusOption(other, focus[other]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select(column, focus[column]);
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ref: rootRef, className: "flex gap-1 p-2 font-deva text-deva-ink", children: COLUMNS.map((column, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      role: "listbox",
      "aria-label": SECTIONS2[index].name,
      "data-column": column,
      onKeyDown: onKeyDown(column),
      className: "relative flex h-56 w-16 flex-col gap-0.5 overflow-y-auto overscroll-contain p-0.5",
      children: values[column].map((option) => {
        const selected = parts[column] === option;
        const off = disabled(column, option);
        return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            type: "button",
            role: "option",
            "data-option": option,
            "data-autofocus": column === "hour" && focus.hour === option ? "" : void 0,
            "aria-selected": selected,
            "aria-disabled": off || void 0,
            tabIndex: focus[column] === option ? 0 : -1,
            onClick: () => select(column, option),
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "h-8 shrink-0 rounded-full text-sm tabular-nums focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action",
              selected ? "bg-deva-action font-semibold text-deva-on-action" : !off && "hover:bg-deva-surface-2",
              off && "cursor-not-allowed opacity-40"
            ),
            children: option
          },
          option
        );
      })
    },
    column
  )) });
}

// src/ui/datepicker/TimeRangeField.tsx

function TimeRangeField({
  value,
  onChange,
  error,
  startLabel = "Desde",
  endLabel = "Hasta",
  allowOvernight = false,
  showDuration = false,
  required,
  endRequired = required,
  size,
  disabled,
  minuteStep,
  min,
  max,
  helperText,
  ...group
}) {
  const info = timeRangeInfo(value.start, value.end);
  const order = (info == null ? void 0 : info.crossesMidnight) && !allowOvernight ? "La hora de fin tiene que ser posterior a la de inicio" : void 0;
  const duration = showDuration && info && !order ? info.text : void 0;
  const field = (side, label) => ({
    size,
    disabled,
    minuteStep,
    min,
    max,
    label,
    value: value[side],
    onChange: (next) => onChange({ ...value, [side]: next }),
    buttonLabel: `Elegir hora, ${label}`,
    clearLabel: `Borrar la hora, ${label}`
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    RangeGroup,
    {
      ...group,
      error,
      helperText: duration && _chunkBD3QLCOTcjs.hasContent.call(void 0, helperText) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block", children: helperText }),
        duration
      ] }) : duration != null ? duration : helperText,
      first: ({ describedBy, invalid }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, TimeInput, { ...field("start", startLabel), required, groupError: invalid, describedBy }),
      second: ({ describedBy, invalid }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        TimeInput,
        {
          ...field("end", endLabel),
          required: endRequired,
          groupError: invalid,
          fieldError: invalid ? void 0 : order,
          describedBy
        }
      )
    }
  );
}

// src/ui/datepicker/MonthField.tsx


// src/ui/datepicker/monthUtils.ts
var emptyMonth = () => ({ month: "", year: "" });
var monthIndex = ({ y, m }) => y * 12 + m - 1;
var fromIndex = (index) => ({ y: Math.floor(index / 12), m: index % 12 + 1 });
var monthText = ({ y, m }) => `${MONTH_NAMES[m - 1]} de ${y}`;
var formatMonth = ({ y, m }) => `${pad(y, 4)}-${pad(m)}`;
function parseMonth(value) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(value != null ? value : "");
  return match ? { y: Number(match[1]), m: Number(match[2]) } : null;
}
var monthParts = ({ y, m }) => ({ month: pad(m), year: pad(y, 4) });
function composeMonth({ month, year }) {
  const result = { y: Number(year), m: Number(month) };
  if (result.m < 1 || result.m > 12 || result.y < MIN_YEAR || result.y > MAX_YEAR) return null;
  return result;
}
function incompleteMonth(parts) {
  if (composeMonth(parts) || !(parts.month || parts.year)) return null;
  const written = Number(parts.month) >= 1 && Number(parts.year) >= 1e3;
  return written ? "Ese mes no existe" : "El mes est\xE1 incompleto";
}
function parsePastedMonth(text) {
  const clean = text.trim();
  const iso = /^(\d{4})-(\d{1,2})$/.exec(clean);
  const local = /^(\d{1,2})[-/](\d{4})$/.exec(clean);
  if (iso) return composeMonth({ year: iso[1], month: iso[2] });
  return local ? composeMonth({ year: local[2], month: local[1] }) : null;
}
function monthBounds({ minMonth, maxMonth, disableFuture }) {
  const { y, m } = today();
  let max = parseMonth(maxMonth);
  if (disableFuture && (!max || monthIndex(max) >= monthIndex({ y, m }))) max = { y, m };
  return { min: parseMonth(minMonth), max };
}
function clampMonth(month, min, max) {
  if (min && monthIndex(month) < monthIndex(min)) return min;
  if (max && monthIndex(month) > monthIndex(max)) return max;
  return month;
}
function monthError(value, limits) {
  const month = parseMonth(value);
  if (!month) return null;
  const { min, max } = monthBounds(limits);
  if (min && monthIndex(month) < monthIndex(min)) return `Tiene que ser desde ${monthText(min)}`;
  if (max && monthIndex(month) > monthIndex(max)) {
    const { y, m } = today();
    return limits.disableFuture && monthIndex(max) === monthIndex({ y, m }) ? "Tiene que ser hasta el mes actual" : `Tiene que ser hasta ${monthText(max)}`;
  }
  return null;
}
function monthRangeError(from, to, { maxMonths } = {}) {
  const first = parseMonth(from);
  const last = parseMonth(to);
  if (!first || !last) return null;
  const months = monthIndex(last) - monthIndex(first) + 1;
  if (months < 1) return "El mes \xABhasta\xBB es anterior a \xABdesde\xBB";
  if (maxMonths && months > maxMonths) {
    return `El rango puede ser de hasta ${maxMonths} ${maxMonths === 1 ? "mes" : "meses"}.`;
  }
  return null;
}

// src/ui/datepicker/MonthField.tsx

function monthByLetter(letter, current, repeated) {
  const matches = MONTH_NAMES.map((name, index) => ({ name, m: index + 1 })).filter(
    ({ name }) => name.startsWith(letter)
  );
  if (matches.length === 0) return null;
  const next = repeated ? matches.find(({ m }) => m > Number(current)) : void 0;
  return pad((next != null ? next : matches[0]).m);
}
function MonthInput({
  value,
  onChange,
  minMonth,
  maxMonth,
  disableFuture,
  buttonLabel = "Elegir mes",
  clearLabel = "Borrar el mes",
  startAt,
  onPick,
  ...field
}) {
  const { parts, composed, apply, clear } = useParts({
    value,
    onChange,
    parse: parseMonth,
    compose: composeMonth,
    split: monthParts,
    blank: emptyMonth,
    key: formatMonth,
    format: formatMonth
  });
  const limits = { minMonth, maxMonth, disableFuture };
  const text = composed ? formatMonth(composed) : "";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    SectionField,
    {
      ...field,
      sections: [
        {
          key: "month",
          name: "Mes",
          placeholder: "Mes",
          value: parts.month,
          text: MONTH_NAMES[Number(parts.month) - 1],
          min: 1,
          max: 12
        },
        { key: "year", name: "A\xF1o", placeholder: "AAAA", value: parts.year, min: MIN_YEAR, max: MAX_YEAR }
      ],
      separator: " de ",
      onType: (index, key, buffer) => {
        const section = index === 0 ? "month" : "year";
        let result;
        if (/^\d$/.test(key)) {
          result = section === "month" ? typeNumber(buffer, key, 12, 1) : typeYear(buffer, key);
        } else {
          const letter = key.toLowerCase();
          const month = section === "month" ? monthByLetter(letter, parts.month, buffer === letter) : null;
          if (!month) return null;
          result = { value: month, buffer: letter, advance: false };
        }
        apply({ ...parts, [section]: result.value });
        return result;
      },
      onStep: (index, direction) => {
        const section = index === 0 ? "month" : "year";
        const next = stepSection({ day: "", ...parts }, section, direction, today());
        apply({ month: next.month, year: next.year });
      },
      onClearSection: (index) => apply({ ...parts, [index === 0 ? "month" : "year"]: "" }),
      onClear: clear,
      onPaste: (pasted) => {
        const month = parsePastedMonth(pasted);
        if (month) apply(monthParts(month));
      },
      copyText: composed ? `${parts.month}-${parts.year}` : "",
      hiddenValue: text,
      clearLabel,
      reason: monthError(text, limits),
      incomplete: incompleteMonth(parts),
      picker: {
        label: "Meses",
        buttonLabel,
        icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CalendarIcon, {}),
        content: (close) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          MonthGrid,
          {
            selected: composed != null ? composed : parseMonth(value),
            startAt: parseMonth(startAt),
            ...monthBounds(limits),
            onSelect: (month) => {
              apply(monthParts(month));
              close();
              onPick == null ? void 0 : onPick();
            }
          }
        )
      }
    }
  );
}
function MonthField(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, MonthInput, { ...props });
}
var COLUMNS2 = 3;
var short = (name) => name.charAt(0).toUpperCase() + name.slice(1, 3);
var yearButton = "flex size-8 items-center justify-center rounded-full text-deva-ink-soft focus-visible:outline-2 focus-visible:outline-deva-action";
function MonthGrid({ selected, startAt, min, max, onSelect }) {
  const { y, m } = today();
  const [focus, setFocus] = _react.useState.call(void 0, () => selected != null ? selected : clampMonth(startAt != null ? startAt : { y, m }, min, max));
  const rootRef = _react.useRef.call(void 0, null);
  const year = focus.y;
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    (_b = (_a = rootRef.current) == null ? void 0 : _a.querySelector('[tabindex="0"]')) == null ? void 0 : _b.focus();
  }, [focus]);
  const outside = (month) => monthIndex(clampMonth(month, min, max)) !== monthIndex(month);
  const move = (months) => setFocus(fromIndex(monthIndex(focus) + months));
  const onKeyDown = (event) => {
    const steps = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -COLUMNS2,
      ArrowDown: COLUMNS2,
      PageUp: -12,
      PageDown: 12,
      Home: 1 - focus.m,
      End: 12 - focus.m
    };
    if (!(event.key in steps)) return;
    event.preventDefault();
    move(steps[event.key]);
  };
  const yearButtons = [
    { label: "A\xF1o anterior", step: -1, off: min !== null && year - 1 < min.y, icon: "size-4 rotate-180" },
    { label: "A\xF1o siguiente", step: 1, off: max !== null && year + 1 > max.y, icon: "size-4" }
  ].map((button) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      type: "button",
      "aria-label": button.label,
      "aria-disabled": button.off || void 0,
      onClick: () => {
        if (!button.off) setFocus(clampMonth({ y: year + button.step, m: focus.m }, min, max));
      },
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        yearButton,
        button.off ? "cursor-not-allowed opacity-40" : "hover:bg-deva-surface-2 hover:text-deva-ink"
      ),
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronRightIcon, { className: button.icon })
    },
    button.label
  ));
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ref: rootRef, className: "w-64 p-3 font-deva text-deva-ink", children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "mb-2 flex items-center justify-between", children: [
      yearButtons[0],
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-live": "polite", className: "text-sm font-semibold tabular-nums", children: year }),
      yearButtons[1]
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "grid", "aria-label": `Meses de ${year}`, onKeyDown, className: "flex flex-col gap-1", children: [0, 1, 2, 3].map((row) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "row", className: "grid grid-cols-3 gap-1", children: [1, 2, 3].map((column) => {
      const month = { y: year, m: row * COLUMNS2 + column };
      const isSelected = Boolean(selected && monthIndex(selected) === monthIndex(month));
      const isCurrent = month.y === y && month.m === m;
      const isFocus = focus.m === month.m;
      const off = outside(month);
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "button",
        {
          type: "button",
          role: "gridcell",
          "aria-label": monthText(month),
          "aria-selected": isSelected,
          "aria-current": isCurrent ? "date" : void 0,
          "aria-disabled": off || void 0,
          "data-autofocus": isFocus ? "" : void 0,
          tabIndex: isFocus ? 0 : -1,
          onClick: () => {
            if (!off) onSelect(month);
          },
          className: _chunkBD3QLCOTcjs.cx.call(void 0, 
            "h-10 rounded-full text-sm focus-visible:outline-2 focus-visible:outline-deva-action",
            !off && !isSelected && "hover:bg-deva-surface-2",
            isCurrent && !isSelected && "border border-deva-ink-soft/50",
            isSelected && "bg-deva-action font-semibold text-deva-on-action",
            off && "cursor-not-allowed opacity-40"
          ),
          children: short(MONTH_NAMES[month.m - 1])
        },
        month.m
      );
    }) }, row)) })
  ] });
}

// src/ui/datepicker/MonthRangeField.tsx

function MonthRangeField({
  value,
  onChange,
  error,
  fromLabel = "Desde",
  toLabel = "Hasta",
  maxMonths,
  presets,
  size,
  disabled,
  required,
  disableFuture,
  minMonth,
  maxMonth,
  ...group
}) {
  const field = (side, label) => ({
    size,
    disabled,
    required,
    disableFuture,
    minMonth,
    maxMonth,
    label,
    value: value[side],
    onChange: (next) => onChange({ ...value, [side]: next }),
    buttonLabel: `Elegir mes, ${label}`,
    clearLabel: `Borrar el mes, ${label}`
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    RangeGroup,
    {
      ...group,
      error: error || monthRangeError(value.from, value.to, { maxMonths }),
      first: ({ describedBy, invalid, focusSecond }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        MonthInput,
        {
          ...field("from", fromLabel),
          startAt: value.to,
          groupError: invalid,
          describedBy,
          onPick: () => {
            if (!value.to) focusSecond();
          }
        }
      ),
      second: ({ describedBy, invalid }) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, MonthInput, { ...field("to", toLabel), startAt: value.from, groupError: invalid, describedBy }),
      footer: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, RangePresets, { presets, disabled, onPick: onChange })
    }
  );
}

// src/ui/autocomplete/MultiAutocompletes.tsx


// src/ui/autocomplete/MultiCombobox.tsx



var optionKey2 = (option) => option.kind ? `${option.kind}-${option.id}` : option.id;
function MultiCombobox({
  search,
  text,
  onInputChange,
  value,
  onChange,
  hideSelected = false,
  limitTags,
  showSecondary = false,
  onKeyDown,
  preventEnterWhileSearching = true,
  label,
  disabled = false,
  error = false,
  helperText,
  placeholder,
  size = "md",
  hideLabel = false,
  required,
  name,
  id,
  inputRef,
  autoFocus,
  loading = false,
  noOptionsText = "Sin resultados",
  loadingText = "Cargando\u2026",
  listboxMinWidth,
  className
}) {
  const autoId = _react.useId.call(void 0, );
  const baseId = id != null ? id : autoId;
  const listId = `${baseId}-listbox`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const helperId = `${baseId}-helper`;
  const small = size === "sm";
  const innerRef = _react.useRef.call(void 0, null);
  const anchorRef = _react.useRef.call(void 0, null);
  const listRef = _react.useRef.call(void 0, null);
  const chipButtons = _react.useRef.call(void 0, /* @__PURE__ */ new Map());
  const setRefs = _react.useCallback.call(void 0, 
    (node) => {
      innerRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) inputRef.current = node;
    },
    [inputRef]
  );
  const [open, setOpen] = _react.useState.call(void 0, false);
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const [highlightedKey, setHighlightedKey] = _react.useState.call(void 0, null);
  const valueKey = value.join("\0");
  const { getOptionById } = search;
  const selected = _react.useMemo.call(void 0, 
    () => (valueKey ? valueKey.split("\0") : []).map((optionIdValue) => getOptionById(optionIdValue)).filter((option) => Boolean(option)),
    [valueKey, getOptionById]
  );
  const selectedIds = _react.useMemo.call(void 0, () => new Set(selected.map((option) => option.id)), [selected]);
  const options = _react.useMemo.call(void 0, 
    () => hideSelected ? search.options.filter((option) => !selectedIds.has(option.id)) : search.options,
    [hideSelected, search.options, selectedIds]
  );
  const highlightedIndex = highlightedKey === null ? -1 : options.findIndex((option) => optionKey2(option) === highlightedKey);
  const textRef = _react.useRef.call(void 0, text);
  textRef.current = text;
  const onInputChangeRef = _react.useRef.call(void 0, onInputChange);
  onInputChangeRef.current = onInputChange;
  const previousValueKey = _react.useRef.call(void 0, void 0);
  _react.useEffect.call(void 0, () => {
    const changed = valueKey !== previousValueKey.current;
    previousValueKey.current = valueKey;
    if (changed && textRef.current !== "") onInputChangeRef.current("", "reset");
  }, [valueKey]);
  _react.useEffect.call(void 0, () => {
    if (highlightedKey !== null && highlightedIndex === -1) setHighlightedKey(null);
  }, [highlightedKey, highlightedIndex]);
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    if (!open || highlightedIndex < 0) return;
    (_b = (_a = document.getElementById(optionId(highlightedIndex))) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest" });
  }, [open, highlightedIndex]);
  const handleOpen = () => {
    if (open || disabled) return;
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setHighlightedKey(null);
  };
  const commit = (next) => {
    onChange(
      next.map((option) => option.id),
      next.map((option) => option.raw)
    );
  };
  const toggle = (option) => {
    onInputChange("", "reset");
    handleClose();
    commit(selectedIds.has(option.id) ? selected.filter((item) => item.id !== option.id) : [...selected, option]);
  };
  const removeAt = (index) => {
    var _a;
    if ((_a = innerRef.current) == null ? void 0 : _a.matches(":disabled")) return;
    commit(selected.filter((_, i) => i !== index));
  };
  const focusChip = (index) => {
    var _a, _b;
    const option = selected[index];
    if (!option) {
      (_a = innerRef.current) == null ? void 0 : _a.focus();
      return;
    }
    (_b = chipButtons.current.get(option.id)) == null ? void 0 : _b.focus();
  };
  const moveHighlight = (step) => {
    if (options.length === 0) return;
    const last = options.length - 1;
    let next;
    if (highlightedIndex === -1) next = step > 0 ? 0 : last;
    else next = highlightedIndex + step;
    if (Math.abs(step) === 1) next = (next + options.length) % options.length;
    else next = Math.min(last, Math.max(0, next));
    setHighlightedKey(optionKey2(options[next]));
  };
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (preventEnterWhileSearching && event.key === "Enter" && text.trim() !== "") event.preventDefault();
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveHighlight(1);
        handleOpen();
        break;
      case "ArrowUp":
        event.preventDefault();
        moveHighlight(-1);
        handleOpen();
        break;
      case "PageDown":
        event.preventDefault();
        moveHighlight(5);
        handleOpen();
        break;
      case "PageUp":
        event.preventDefault();
        moveHighlight(-5);
        handleOpen();
        break;
      case "Home":
        if (open && highlightedIndex !== -1 && options.length > 0) {
          event.preventDefault();
          setHighlightedKey(optionKey2(options[0]));
        }
        break;
      case "End":
        if (open && highlightedIndex !== -1 && options.length > 0) {
          event.preventDefault();
          setHighlightedKey(optionKey2(options[options.length - 1]));
        }
        break;
      case "Enter":
        if (highlightedIndex !== -1 && open) {
          event.preventDefault();
          toggle(options[highlightedIndex]);
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          handleClose();
        }
        break;
      case "Backspace":
        if (text === "" && selected.length > 0) removeAt(selected.length - 1);
        break;
      case "ArrowLeft":
        if (text === "" && selected.length > 0) {
          event.preventDefault();
          focusChip(selected.length - 1);
        }
        break;
      default:
    }
  };
  const handleChipKeyDown = (index) => (event) => {
    var _a;
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        if (index > 0) focusChip(index - 1);
        break;
      case "ArrowRight":
        event.preventDefault();
        focusChip(index + 1);
        break;
      case "Backspace":
      case "Delete":
        event.preventDefault();
        removeAt(index);
        (_a = innerRef.current) == null ? void 0 : _a.focus();
        break;
      default:
    }
  };
  const handleBlur = (event) => {
    var _a, _b;
    if (listRef.current && document.activeElement && listRef.current.contains(document.activeElement)) {
      (_a = innerRef.current) == null ? void 0 : _a.focus();
      return;
    }
    if ((_b = anchorRef.current) == null ? void 0 : _b.contains(event.relatedTarget)) return;
    setFocused(false);
    if (text !== "") onInputChange("", "reset");
    handleClose();
  };
  const handleClear = () => {
    var _a;
    onInputChange("", "clear");
    if (selected.length > 0) onChange([], []);
    (_a = innerRef.current) == null ? void 0 : _a.focus();
  };
  const showClear = !disabled && (selected.length > 0 || text.length > 0);
  const limited = !focused && limitTags !== void 0 && limitTags >= 0 && selected.length > limitTags;
  const visibleChips = limited ? selected.slice(0, limitTags) : selected;
  const hidden = selected.length - visibleChips.length;
  const floated = focused || selected.length > 0 || text !== "";
  const rect = _chunkBD3QLCOTcjs.useAnchorRect.call(void 0, open, anchorRef);
  const showPopup = open && !disabled && (loading && options.length === 0 || options.length > 0 || !loading);
  const below = rect ? window.innerHeight - rect.bottom : 0;
  const above = rect ? rect.top : 0;
  const placeBelow = !rect || below >= 200 || below >= above;
  const listStyle = rect ? {
    position: "fixed",
    left: rect.left,
    width: rect.width,
    minWidth: listboxMinWidth,
    maxWidth: "90vw",
    maxHeight: Math.max(120, Math.min(window.innerHeight * 0.4, (placeBelow ? below : above) - 12)),
    ...placeBelow ? { top: rect.bottom + 4 } : { bottom: window.innerHeight - rect.top + 4 }
  } : { position: "fixed", visibility: "hidden" };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "group", !_chunkBD3QLCOTcjs.sets.call(void 0, className, "w") && "w-full", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: anchorRef,
        onFocus: () => setFocused(true),
        onBlur: handleBlur,
        onClick: () => {
          var _a;
          if (!disabled) (_a = innerRef.current) == null ? void 0 : _a.focus();
        },
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "relative flex flex-wrap items-center gap-1 rounded-deva border has-[>input:disabled]:opacity-60 bg-deva-surface pr-[5.25rem] pl-2.5 text-deva-ink transition-[border-color,box-shadow] duration-150",
          // En `md` hay más aire arriba: la etiqueta asoma dentro del campo y tocaba las fichas.
          small ? "min-h-10 py-1 text-sm" : _chunkBD3QLCOTcjs.cx.call(void 0, "min-h-14 pb-1.5 text-base", hideLabel ? "pt-1.5" : "pt-3"),
          error ? "border-deva-danger focus-within:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus-within:border-deva-action focus-within:shadow-[inset_0_0_0_1px_var(--deva-action)]"
        ),
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "label",
            {
              htmlFor: baseId,
              className: hideLabel ? "sr-only" : _chunkBD3QLCOTcjs.cx.call(void 0, 
                _chunkBD3QLCOTcjs.FLOATING_LABEL,
                floated ? "-top-px left-3 -translate-y-1/2 text-xs" : _chunkBD3QLCOTcjs.cx.call(void 0, _chunkBD3QLCOTcjs.LABEL_REST[size], "left-3.5"),
                floated && focused && !error ? "text-deva-action" : "text-deva-ink-soft"
              ),
              children: [
                label,
                required && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.RequiredMark, {})
              ]
            }
          ),
          visibleChips.map((option, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "span",
            {
              className: "inline-flex max-w-full items-center gap-1 rounded-full bg-deva-chip-bg py-0.5 pr-1 pl-3 text-sm text-deva-chip-ink has-[button:disabled]:pr-3",
              children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "truncate", children: option.label }),
                !disabled && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "button",
                  {
                    ref: (node) => {
                      if (node) chipButtons.current.set(option.id, node);
                      else chipButtons.current.delete(option.id);
                    },
                    type: "button",
                    tabIndex: -1,
                    "aria-label": `Quitar ${option.label}`,
                    onClick: (event) => {
                      event.stopPropagation();
                      removeAt(index);
                    },
                    onKeyDown: handleChipKeyDown(index),
                    className: "flex size-5 items-center justify-center rounded-full hover:bg-deva-ink-soft/20 disabled:hidden",
                    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-3.5" })
                  }
                ),
                disabled && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "pr-2" })
              ]
            },
            optionKey2(option)
          )),
          hidden > 0 && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "px-1 text-sm text-deva-ink-soft", children: [
            "+",
            hidden
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "input",
            {
              ref: setRefs,
              id: baseId,
              name,
              required: required && selected.length === 0,
              "aria-required": required || void 0,
              disabled,
              autoFocus,
              autoComplete: "off",
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-expanded": showPopup,
              "aria-controls": showPopup ? listId : void 0,
              "aria-activedescendant": open && highlightedIndex >= 0 ? optionId(highlightedIndex) : void 0,
              "aria-invalid": error || void 0,
              "aria-describedby": _chunkBD3QLCOTcjs.hasContent.call(void 0, helperText) ? helperId : void 0,
              placeholder: hideLabel || floated && selected.length === 0 ? placeholder : void 0,
              value: text,
              onChange: (event) => {
                const next = event.target.value;
                if (next !== text) onInputChange(next, "input");
                if (next !== "") handleOpen();
              },
              onKeyDown: handleKeyDown,
              onMouseDown: () => {
                if (!disabled && (text === "" || !open)) {
                  if (open) handleClose();
                  else handleOpen();
                }
              },
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "flex-1 bg-transparent py-1 outline-none placeholder:text-deva-ink-soft disabled:cursor-not-allowed",
                // En `sm` pide menos: con 96 px una sola ficha ya lo mandaba a otro renglón.
                small ? "min-w-[3rem]" : "min-w-[6rem]"
              )
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "absolute top-1/2 right-2 flex -translate-y-1/2 items-center", children: [
            showClear && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "button",
              {
                type: "button",
                tabIndex: -1,
                "aria-label": "Borrar",
                onMouseDown: (event) => event.preventDefault(),
                onClick: (event) => {
                  event.stopPropagation();
                  handleClear();
                },
                className: "invisible flex size-8 items-center justify-center rounded-full text-deva-ink-soft group-focus-within:visible group-hover:visible hover:bg-deva-surface-2 hover:text-deva-ink",
                children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-4" })
              }
            ),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "button",
              {
                type: "button",
                tabIndex: -1,
                disabled,
                "aria-label": open ? "Cerrar lista" : "Abrir lista",
                onMouseDown: (event) => event.preventDefault(),
                onClick: (event) => {
                  var _a;
                  event.stopPropagation();
                  (_a = innerRef.current) == null ? void 0 : _a.focus();
                  if (open) handleClose();
                  else handleOpen();
                },
                className: "flex size-8 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
                children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, { className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-4 transition-transform duration-150", open && "rotate-180") })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.FieldHelper, { id: helperId, tone: error ? "error" : "default", className: "mt-1 ml-3.5", children: helperText }),
    showPopup && _reactdom.createPortal.call(void 0, 
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          style: listStyle,
          className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
          onMouseDown: (event) => event.preventDefault(),
          children: options.length === 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { role: "status", className: "px-4 py-3 text-sm text-deva-ink-soft", children: loading ? loadingText : noOptionsText }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { ref: listRef, id: listId, role: "listbox", "aria-label": label, "aria-multiselectable": "true", children: options.map((option, index) => {
            const isSelected = selectedIds.has(option.id);
            return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
              "li",
              {
                id: optionId(index),
                role: "option",
                "aria-selected": isSelected,
                onMouseMove: () => setHighlightedKey(optionKey2(option)),
                onClick: () => toggle(option),
                className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "cursor-pointer px-4 py-2 text-sm",
                  index === highlightedIndex && "bg-deva-surface-2",
                  isSelected && "font-semibold text-deva-action"
                ),
                children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: option.label }),
                  showSecondary && option.secondary ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "ml-2 font-normal text-deva-ink-soft", children: option.secondary }) : null
                ]
              },
              optionKey2(option)
            );
          }) })
        }
      ),
      document.body
    )
  ] });
}

// src/ui/autocomplete/MultiAutocompletes.tsx

var INSURANCE_MULTI_NO_OPTIONS_TEXT = "Sin obras sociales";
var INSURANCE_MULTI_LOADING_TEXT = "Cargando obras sociales\u2026";
function InsuranceMultiAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, insurances, suspendedCodes, getLabel, hideSelected, limitTags, ...field } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useInsuranceSearch.call(void 0, {
    source: { items: insurances },
    suspendedCodes,
    toOption: getLabel ? (insurance) => ({
      id: _chunkLQWXOLNUcjs.entityId.call(void 0, insurance),
      label: getLabel(insurance),
      raw: insurance
    }) : void 0,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MultiCombobox,
    {
      ...field,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      hideSelected,
      limitTags,
      showSecondary: true,
      loading: (_a = field.loading) != null ? _a : !insurances,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : INSURANCE_MULTI_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : INSURANCE_MULTI_LOADING_TEXT
    }
  );
}
var STUDY_MULTI_NO_OPTIONS_TEXT = "Sin resultados";
var STUDY_MULTI_LOADING_TEXT = "Cargando estudios\u2026";
function StudyMultiAutocomplete(props) {
  var _a;
  const {
    value,
    onChange,
    studies,
    includeSubItems,
    excludeIds,
    filter,
    getLabel,
    labelDeps,
    hideSelected,
    limitTags,
    onEnter,
    noOptionsText,
    ...field
  } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useStudySearch.call(void 0, {
    source: { items: studies },
    includeSubItems,
    excludeIds,
    filter,
    toOption: getLabel ? (study) => ({
      id: _chunkLQWXOLNUcjs.entityId.call(void 0, study),
      label: getLabel(study),
      raw: study,
      kind: "study"
    }) : void 0,
    deps: labelDeps,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const tools = _react.useMemo.call(void 0, 
    () => ({
      findByExactCode: search.findByExactCode,
      resolveExact: search.resolveExact,
      reset: search.reset
    }),
    [search.findByExactCode, search.resolveExact, search.reset]
  );
  const handleKeyDown = (event) => {
    if (event.key !== "Enter" || !onEnter) return;
    event.preventDefault();
    if (event.currentTarget.getAttribute("aria-activedescendant")) return;
    onEnter(skin.text, tools);
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MultiCombobox,
    {
      ...field,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      hideSelected,
      limitTags,
      onKeyDown: onEnter ? handleKeyDown : void 0,
      preventEnterWhileSearching: !onEnter,
      loading: (_a = field.loading) != null ? _a : !studies,
      noOptionsText: noOptionsText != null ? noOptionsText : STUDY_MULTI_NO_OPTIONS_TEXT,
      loadingText: STUDY_MULTI_LOADING_TEXT
    }
  );
}
var WORKSHEET_MULTI_NO_OPTIONS_TEXT = "Sin planillas";
var WORKSHEET_MULTI_LOADING_TEXT = "Cargando planillas\u2026";
function WorksheetMultiAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, worksheets, ...field } = props;
  const skin = useComboboxText();
  const search = _chunkLQWXOLNUcjs.useWorksheetSearch.call(void 0, {
    source: { items: worksheets },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    MultiCombobox,
    {
      ...field,
      search,
      text: skin.text,
      onInputChange: skin.onInputChange,
      value,
      onChange,
      loading: (_a = field.loading) != null ? _a : !worksheets,
      noOptionsText: (_b = field.noOptionsText) != null ? _b : WORKSHEET_MULTI_NO_OPTIONS_TEXT,
      loadingText: (_c = field.loadingText) != null ? _c : WORKSHEET_MULTI_LOADING_TEXT
    }
  );
}

// src/ui/components/Dialog.tsx


// src/ui/primitives/backdrop.ts
var BACKDROP = "fixed inset-0 z-[1400] flex bg-black/40";

// src/ui/components/Dialog.tsx

var SIZES3 = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-3xl",
  xl: "max-w-6xl",
  full: "max-w-[calc(100vw-2rem)]"
};
function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  dismissible = true,
  showClose = true,
  className
}) {
  const { id, panelRef, onKeyDown, backdropProps } = useModalBehavior({ open, dismissible, onClose });
  if (!open) return null;
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-testid": "dialog-backdrop", className: _chunkBD3QLCOTcjs.cx.call(void 0, BACKDROP, "items-center justify-center p-4"), ...backdropProps, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: panelRef,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${id}-title`,
        "aria-describedby": description ? `${id}-description` : void 0,
        tabIndex: -1,
        onKeyDown,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "flex max-h-[calc(100vh-2rem)] w-full flex-col rounded-xl bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none",
          SIZES3[size],
          className
        ),
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3", children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h2", { id: `${id}-title`, className: "text-lg font-semibold tracking-[-0.01em]", children: title }),
              description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${id}-description`, className: "mt-1 text-sm text-deva-ink-soft", children: description })
            ] }),
            dismissible && showClose && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "button",
              {
                type: "button",
                "data-dialog-close": true,
                "aria-label": "Cerrar",
                onClick: () => onClose("close"),
                className: "-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action",
                children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-5" })
              }
            )
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-testid": "dialog-body", className: _chunkBD3QLCOTcjs.cx.call(void 0, "overflow-y-auto px-6 text-sm", footer ? "py-2" : "pt-2 pb-6"), children }),
          footer && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "footer", { className: "flex flex-wrap justify-end gap-2 rounded-b-xl border-t border-deva-line bg-deva-bg px-6 py-3", children: footer })
        ]
      }
    ) }),
    document.body
  );
}

// src/ui/components/ConfirmDialog.tsx

function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = "Volver",
  tone = "danger",
  busy = false,
  busyLabel = "Procesando",
  onConfirm,
  onClose
}) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Dialog,
    {
      open,
      title,
      size: "sm",
      showClose: false,
      dismissible: !busy,
      onClose: () => onClose(),
      footer: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Button, { variant: "quiet", onClick: onClose, disabled: busy, children: cancelLabel }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _chunkBD3QLCOTcjs.Button,
          {
            tone: tone === "danger" ? "danger" : "default",
            loading: busy,
            loadingLabel: busyLabel,
            onClick: onConfirm,
            children: confirmLabel
          }
        )
      ] }),
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "pb-2 text-deva-ink-soft", children })
    }
  );
}

// src/ui/components/Sheet.tsx


var SIZES4 = {
  right: { sm: "max-w-sm", md: "max-w-md", lg: "max-w-2xl" },
  left: { sm: "max-w-sm", md: "max-w-md", lg: "max-w-2xl" },
  bottom: { sm: "max-h-[40vh]", md: "max-h-[60vh]", lg: "max-h-[85vh]" }
};
var SIDES = {
  right: "ml-auto h-full w-full rounded-l-xl starting:translate-x-full",
  left: "mr-auto h-full w-full rounded-r-xl starting:-translate-x-full",
  bottom: "mt-auto w-full rounded-t-xl starting:translate-y-full"
};
function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = "right",
  size = "md",
  dismissible = true,
  className
}) {
  const { id, panelRef, onKeyDown, backdropProps } = useModalBehavior({ open, dismissible, onClose });
  if (!open) return null;
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-testid": "sheet-backdrop", className: _chunkBD3QLCOTcjs.cx.call(void 0, BACKDROP, side === "bottom" && "flex-col"), ...backdropProps, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: panelRef,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${id}-title`,
        "aria-describedby": description ? `${id}-description` : void 0,
        "data-side": side,
        tabIndex: -1,
        onKeyDown,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "flex flex-col bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none transition duration-200 motion-reduce:transition-none",
          SIDES[side],
          SIZES4[side][size],
          className
        ),
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3", children: [
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h2", { id: `${id}-title`, className: "text-lg font-semibold tracking-[-0.01em]", children: title }),
              description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: `${id}-description`, className: "mt-1 text-sm text-deva-ink-soft", children: description })
            ] }),
            dismissible && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "button",
              {
                type: "button",
                "data-dialog-close": true,
                "aria-label": "Cerrar",
                onClick: () => onClose("close"),
                className: "-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action",
                children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-5" })
              }
            )
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "div",
            {
              "data-testid": "sheet-body",
              className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex-1 overflow-y-auto px-6 text-sm", footer ? "py-2" : "pt-2 pb-6"),
              children
            }
          ),
          footer && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "footer", { className: "flex flex-wrap justify-end gap-2 border-t border-deva-line bg-deva-bg px-6 py-3", children: footer })
        ]
      }
    ) }),
    document.body
  );
}

// src/ui/components/Toast.tsx



var ToastContext = _react.createContext.call(void 0, null);
var TONES = {
  info: "bg-deva-chip-bg text-deva-chip-ink",
  success: "bg-deva-ok-bg text-deva-ok",
  warn: "bg-deva-warn-bg text-deva-warn",
  danger: "bg-deva-danger-bg text-deva-danger"
};
var PLACEMENTS = {
  "top-right": "top-4 right-4 flex-col-reverse items-end",
  "top-left": "top-4 left-4 flex-col-reverse items-start",
  "top-center": "top-4 left-1/2 -translate-x-1/2 flex-col-reverse items-center",
  "bottom-right": "bottom-4 right-4 flex-col items-end",
  "bottom-left": "bottom-4 left-4 flex-col items-start",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 flex-col items-center"
};
var DEFAULT_DURATION = 5e3;
function ToastItem({ entry, onDismiss }) {
  var _a;
  const { id, version, tone = "info", title, message: message2, action } = entry;
  const duration = (_a = entry.duration) != null ? _a : DEFAULT_DURATION;
  const [hover, setHover] = _react.useState.call(void 0, false);
  const [focus, setFocus] = _react.useState.call(void 0, false);
  const paused = hover || focus;
  const remaining = _react.useRef.call(void 0, duration);
  const seenVersion = _react.useRef.call(void 0, -1);
  _react.useEffect.call(void 0, () => {
    if (seenVersion.current !== version) {
      seenVersion.current = version;
      remaining.current = duration;
    }
    if (paused || !Number.isFinite(duration) || duration <= 0) return void 0;
    const startedAt = Date.now();
    const timer = setTimeout(() => onDismiss(id), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - startedAt;
    };
  }, [paused, version, duration, id, onDismiss]);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      role: tone === "danger" ? "alert" : "status",
      "aria-live": tone === "danger" ? "assertive" : "polite",
      "data-tone": tone,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
      },
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-deva border border-deva-line px-4 py-3 font-deva text-sm shadow-deva-md transition duration-200 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none",
        TONES[tone]
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0 flex-1", children: [
          title && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { "data-toast-title": true, className: "font-semibold", children: title }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { children: message2 }),
          action && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "button",
            {
              type: "button",
              onClick: () => {
                action.onClick();
                onDismiss(id);
              },
              className: "mt-2 rounded-deva px-1 font-semibold underline underline-offset-2 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-deva-action",
              children: action.label
            }
          )
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            type: "button",
            "aria-label": "Cerrar aviso",
            onClick: () => onDismiss(id),
            className: "-mt-1 -mr-2 flex size-7 shrink-0 items-center justify-center rounded-full opacity-70 hover:bg-black/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-deva-action",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-4" })
          }
        )
      ]
    }
  );
}
function ToastProvider({ children, placement = "bottom-right", limit = 4 }) {
  const [entries, setEntries] = _react.useState.call(void 0, []);
  const counter = _react.useRef.call(void 0, 0);
  const limitRef = _react.useRef.call(void 0, limit);
  limitRef.current = limit;
  const dismiss = _react.useCallback.call(void 0, (id) => {
    setEntries((current) => id === void 0 ? [] : current.filter((entry) => entry.id !== id));
  }, []);
  const toast = _react.useCallback.call(void 0, (options) => {
    var _a;
    counter.current += 1;
    const id = (_a = options.id) != null ? _a : `toast-${counter.current}`;
    setEntries((current) => {
      const existing = current.find((entry) => entry.id === id);
      if (existing) {
        return current.map((entry) => entry === existing ? { ...options, id, version: entry.version + 1 } : entry);
      }
      return [...current, { ...options, id, version: 0 }].slice(-limitRef.current);
    });
    return id;
  }, []);
  const api = _react.useMemo.call(void 0, () => ({ toast, dismiss }), [toast, dismiss]);
  const region = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      role: "region",
      "aria-label": "Avisos",
      "data-placement": placement,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "pointer-events-none fixed z-[1600] flex gap-2", PLACEMENTS[placement]),
      children: entries.map((entry) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ToastItem, { entry, onDismiss: dismiss }, entry.id))
    }
  );
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, ToastContext.Provider, { value: api, children: [
    children,
    _reactdom.createPortal.call(void 0, region, document.body)
  ] });
}
function useToast() {
  const api = _react.useContext.call(void 0, ToastContext);
  if (!api) throw new Error("useToast debe usarse dentro de un <ToastProvider>");
  return api;
}

// src/ui/primitives/Switch.tsx


function Switch({
  checked,
  onChange,
  label,
  description,
  ariaLabel,
  disabled = false,
  name,
  id,
  className
}) {
  const autoId = _react.useId.call(void 0, );
  const inputId = id != null ? id : autoId;
  const descriptionId = `${inputId}-description`;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "label",
    {
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "inline-flex items-start gap-3",
        "cursor-pointer has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60",
        className
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "relative inline-flex shrink-0", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "input",
            {
              id: inputId,
              type: "checkbox",
              role: "switch",
              name,
              checked,
              disabled,
              "aria-label": label ? void 0 : ariaLabel,
              "aria-describedby": description ? descriptionId : void 0,
              onChange: (event) => {
                if (!disabled) onChange(event.target.checked);
              },
              className: "peer sr-only"
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              "data-switch-track": true,
              "aria-hidden": true,
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "h-6 w-11 rounded-full transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                checked ? "bg-deva-action" : "bg-deva-ink-soft/40"
              )
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              "aria-hidden": true,
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-deva-surface shadow-deva-sm transition-transform duration-150",
                checked && "translate-x-5"
              )
            }
          )
        ] }),
        (label || description) && // El relleno deja el renglón tan alto como el interruptor (24 px): la primera línea queda a su altura.
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "py-0.5 text-sm", children: [
          label && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block font-medium text-deva-ink", children: label }),
          description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: descriptionId, className: "block text-deva-ink-soft", children: description })
        ] })
      ]
    }
  );
}

// src/ui/primitives/Textarea.tsx


var SIZES5 = {
  md: { box: "px-3.5 py-4 text-base leading-6", rest: "top-4 text-base", line: 24, padding: 32 },
  sm: { box: "px-3.5 py-[9px] text-sm leading-5", rest: "top-2.5 text-sm", line: 20, padding: 18 }
};
function Textarea({
  label,
  value,
  onChange,
  rows = 3,
  autoGrow = false,
  maxRows = 8,
  showCount = false,
  maxLength,
  error = false,
  helperText,
  size = "md",
  hideLabel = false,
  placeholder,
  required,
  "aria-describedby": describedBy,
  wrapperClassName,
  className,
  id,
  ...props
}) {
  const autoId = _react.useId.call(void 0, );
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const ref = _react.useRef.call(void 0, null);
  const resize = () => {
    const area = ref.current;
    if (!area || !autoGrow) return;
    area.style.height = "auto";
    const max = maxRows * SIZES5[size].line + SIZES5[size].padding;
    area.style.height = `${Math.min(area.scrollHeight, max)}px`;
    area.style.overflowY = area.scrollHeight > max ? "auto" : "hidden";
  };
  _react.useLayoutEffect.call(void 0, resize, [value, autoGrow, maxRows, size]);
  const atLimit = maxLength !== void 0 && value.length >= maxLength;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: wrapperClassName, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "relative has-[>textarea:disabled]:opacity-60", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "textarea",
        {
          ref,
          id: inputId,
          rows,
          value,
          maxLength,
          placeholder: hideLabel ? placeholder : " ",
          required,
          "aria-invalid": error || void 0,
          "aria-describedby": [describedBy, _chunkBD3QLCOTcjs.hasContent.call(void 0, helperText) && helperId].filter(Boolean).join(" ") || void 0,
          onChange: (event) => {
            onChange(event.target.value);
            resize();
          },
          className: _chunkBD3QLCOTcjs.cx.call(void 0, 
            "peer block w-full rounded-deva border bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none",
            SIZES5[size].box,
            hideLabel && "placeholder:text-deva-ink-soft",
            error ? "border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]",
            autoGrow ? "resize-none" : "resize-y",
            className
          ),
          ...props
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "label",
        {
          htmlFor: inputId,
          className: hideLabel ? "sr-only" : _chunkBD3QLCOTcjs.cx.call(void 0, 
            _chunkBD3QLCOTcjs.FLOATING_LABEL,
            "left-3.5 origin-left text-deva-ink-soft",
            SIZES5[size].rest,
            !error && "peer-focus:text-deva-action",
            "peer-focus:top-0 peer-focus:left-3 peer-focus:-translate-y-1/2 peer-focus:text-xs",
            "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs"
          ),
          children: [
            label,
            required && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.RequiredMark, {})
          ]
        }
      )
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "mt-1 flex justify-between gap-3 px-3.5 text-xs", children: [
      _chunkBD3QLCOTcjs.hasContent.call(void 0, helperText) ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.FieldHelper, { id: helperId, tone: error ? "error" : "default", children: helperText }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", {}),
      showCount && maxLength !== void 0 && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "tabular-nums", atLimit ? "text-deva-warn" : "text-deva-ink-soft"), children: [
        value.length,
        " / ",
        maxLength
      ] })
    ] })
  ] });
}

// src/ui/primitives/Badge.tsx

var TONES2 = {
  neutral: {
    soft: "bg-deva-surface-2 text-deva-ink-soft",
    solid: "bg-deva-ink-soft text-deva-surface",
    outline: "border-deva-ink-soft/50 text-deva-ink-soft",
    dot: "bg-deva-ink-soft"
  },
  info: {
    soft: "bg-deva-chip-bg text-deva-chip-ink",
    solid: "bg-deva-action text-deva-on-action",
    outline: "border-deva-action text-deva-chip-ink",
    dot: "bg-deva-action"
  },
  success: {
    soft: "bg-deva-ok-bg text-deva-ok",
    solid: "bg-deva-ok text-deva-surface",
    outline: "border-deva-ok text-deva-ok",
    dot: "bg-deva-ok"
  },
  warn: {
    soft: "bg-deva-warn-bg text-deva-warn",
    solid: "bg-deva-warn text-deva-surface",
    outline: "border-deva-warn text-deva-warn",
    dot: "bg-deva-warn"
  },
  danger: {
    soft: "bg-deva-danger-bg text-deva-danger",
    solid: "bg-deva-danger text-deva-surface",
    outline: "border-deva-danger text-deva-danger",
    dot: "bg-deva-danger"
  }
};
var SIZES6 = {
  sm: "gap-1 px-2 py-0.5 text-xs",
  md: "gap-1.5 px-2.5 py-1 text-sm"
};
function Badge({
  children,
  tone = "neutral",
  size = "md",
  variant = "soft",
  icon,
  dot = false,
  onRemove,
  removeLabel = "Quitar",
  className,
  ...rest
}) {
  const palette = TONES2[tone];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      ...rest,
      "data-tone": tone,
      "data-variant": variant,
      "data-size": size,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "inline-flex items-center rounded-full border font-medium whitespace-nowrap",
        variant === "outline" ? `bg-transparent ${palette.outline}` : `border-transparent ${palette[variant]}`,
        SIZES6[size],
        className
      ),
      children: [
        dot && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-badge-dot": true, "aria-hidden": "true", className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-1.5 shrink-0 rounded-full", palette.dot) }),
        icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-4", children: icon }),
        children,
        onRemove && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            type: "button",
            "aria-label": removeLabel,
            onClick: (event) => {
              event.stopPropagation();
              onRemove();
            },
            className: "-mr-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full opacity-70 hover:bg-black/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-deva-action",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, { className: "size-3" })
          }
        )
      ]
    }
  );
}

// src/ui/components/Tabs.tsx









// src/ui/components/navigation/boxed.ts
var BOXED_LIST = "flex flex-col gap-0.5 rounded-deva border border-deva-line bg-deva-surface p-1";
var BOXED_ITEM = {
  item: "min-h-10 rounded-[6px] px-3 py-2 text-left",
  active: "bg-deva-action font-semibold text-deva-on-action",
  idle: "text-deva-ink hover:bg-deva-surface-2"
};

// src/ui/components/Tabs.tsx

var TabsContext = _react.createContext.call(void 0, null);
function TabPanel({ value, children, className }) {
  const context = _react.useContext.call(void 0, TabsContext);
  if (!context) throw new Error("<TabPanel> tiene que estar dentro de <Tabs>.");
  if (value !== context.value || !context.known(value)) return null;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      role: "tabpanel",
      id: context.panelId(value),
      "aria-labelledby": context.tabId(value),
      tabIndex: 0,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "outline-none focus-visible:outline-2 focus-visible:outline-deva-action",
        context.vertical ? "min-w-0 flex-1" : "mt-4",
        className
      ),
      children
    }
  );
}
function Tabs({
  label,
  tabs,
  value,
  onChange,
  activation = "auto",
  orientation = "horizontal",
  variant = "line",
  renderPanel,
  children,
  className
}) {
  const baseId = _react.useId.call(void 0, );
  const tabId = (id) => `${baseId}-tab-${id}`;
  const panelId = (id) => `${baseId}-panel-${id}`;
  const listRef = _react.useRef.call(void 0, null);
  const [focusedId, setFocusedId] = _react.useState.call(void 0, null);
  const vertical = orientation === "vertical";
  const boxed = variant === "boxed";
  const disabledFlags = tabs.map((tab) => Boolean(tab.disabled));
  const selected = tabs.find((tab) => tab.id === value);
  const hasPanels = Boolean(renderPanel) || _react.Children.count(children) > 0;
  const focusedTab = tabs.find((tab) => tab.id === focusedId && !tab.disabled);
  const stopTab = focusedTab != null ? focusedTab : selected && !selected.disabled ? selected : tabs[_chunkBD3QLCOTcjs.firstEnabled.call(void 0, disabledFlags)];
  const select = (id) => {
    if (id !== value) onChange(id);
  };
  const moveTo = (index) => {
    var _a, _b;
    const target = tabs[index];
    if (!target) return;
    (_b = (_a = listRef.current) == null ? void 0 : _a.querySelector(`[id="${tabId(target.id)}"]`)) == null ? void 0 : _b.focus();
    if (activation === "auto") select(target.id);
  };
  const handleKeyDown = (event) => {
    const current = tabs.findIndex((tab) => tabId(tab.id) === event.target.id);
    const forward = vertical ? "ArrowDown" : "ArrowRight";
    const backward = vertical ? "ArrowUp" : "ArrowLeft";
    switch (event.key) {
      case forward:
        event.preventDefault();
        moveTo(_chunkBD3QLCOTcjs.nextEnabled.call(void 0, disabledFlags, current, 1));
        break;
      case backward:
        event.preventDefault();
        moveTo(_chunkBD3QLCOTcjs.nextEnabled.call(void 0, disabledFlags, current, -1));
        break;
      case "Home":
        event.preventDefault();
        moveTo(_chunkBD3QLCOTcjs.firstEnabled.call(void 0, disabledFlags));
        break;
      case "End":
        event.preventDefault();
        moveTo(_chunkBD3QLCOTcjs.lastEnabled.call(void 0, disabledFlags));
        break;
      case "Enter":
      case " ":
        if (activation === "manual" && current >= 0 && !tabs[current].disabled) select(tabs[current].id);
        break;
      default:
    }
  };
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusedId(null);
  };
  const context = {
    value,
    tabId,
    panelId,
    known: (id) => tabs.some((tab) => tab.id === id),
    vertical
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, TabsContext.Provider, { value: context, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, vertical && "flex gap-4", className), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        ref: listRef,
        role: "tablist",
        "aria-label": label,
        "aria-orientation": orientation,
        "data-variant": variant,
        onKeyDown: handleKeyDown,
        onBlur: handleBlur,
        className: boxed ? vertical ? _chunkBD3QLCOTcjs.cx.call(void 0, BOXED_LIST, "sticky top-0 w-[210px] shrink-0 self-start") : "flex flex-wrap gap-0.5 rounded-deva border border-deva-line bg-deva-surface p-1" : _chunkBD3QLCOTcjs.cx.call(void 0, "flex", vertical ? "flex-col border-r border-deva-line" : "flex-wrap border-b border-deva-line"),
        children: tabs.map((tab) => {
          const isSelected = tab.id === value;
          return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "button",
            {
              id: tabId(tab.id),
              type: "button",
              role: "tab",
              "aria-selected": isSelected,
              "aria-controls": hasPanels ? panelId(tab.id) : void 0,
              tabIndex: (stopTab == null ? void 0 : stopTab.id) === tab.id ? 0 : -1,
              disabled: tab.disabled,
              onFocus: () => setFocusedId(tab.id),
              onClick: () => select(tab.id),
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "inline-flex items-center gap-2 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-50",
                boxed ? _chunkBD3QLCOTcjs.cx.call(void 0, BOXED_ITEM.item, isSelected ? BOXED_ITEM.active : BOXED_ITEM.idle) : _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "px-4 py-2.5 font-medium whitespace-nowrap",
                  vertical ? "-mr-px justify-start border-r-2" : "-mb-px border-b-2",
                  isSelected ? "border-deva-action text-deva-action" : "border-transparent text-deva-ink-soft hover:text-deva-ink"
                )
              ),
              children: [
                tab.icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-5", children: tab.icon }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: boxed ? "min-w-0 flex-1" : void 0, children: tab.label }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CounterBadge, { count: tab.count, tone: "warn" }),
                tab.badge !== void 0 && tab.badge !== null && tab.badge !== false && !(boxed && tab.badge === 0) && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Badge, { size: "sm", tone: boxed ? "warn" : isSelected ? "info" : "neutral", children: tab.badge })
              ]
            },
            tab.id
          );
        })
      }
    ),
    selected && renderPanel && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        role: "tabpanel",
        id: panelId(selected.id),
        "aria-labelledby": tabId(selected.id),
        tabIndex: 0,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "outline-none focus-visible:outline-2 focus-visible:outline-deva-action",
          vertical ? "min-w-0 flex-1" : "mt-4"
        ),
        children: renderPanel(selected)
      }
    ),
    children
  ] }) });
}

// src/ui/components/Menu.tsx






// src/ui/components/MenuList.tsx









var PADDING2 = 12;
var MAX_CONTENT_WIDTH2 = 360;
var ORIGINS2 = {
  bottom: { start: "origin-top-left", center: "origin-top", end: "origin-top-right" },
  top: { start: "origin-bottom-left", center: "origin-bottom", end: "origin-bottom-right" }
};
var ICON_TONES = { danger: "", warn: "text-deva-warn", ok: "text-deva-ok" };
function sections(entries) {
  const result = [];
  let group = null;
  let index = 0;
  for (const entry of entries) {
    if (entry === "separator") {
      result.push("separator");
      group = null;
    } else if ("type" in entry) {
      group = { label: entry.label, items: [] };
      result.push(group);
    } else {
      if (!group) {
        group = { items: [] };
        result.push(group);
      }
      group.items.push({ entry, index });
      index += 1;
    }
  }
  return result;
}
function MenuList({
  id,
  items,
  header,
  width,
  rect,
  align = "start",
  offset = 4,
  initial = "first",
  instant,
  label,
  labelledBy,
  listRef,
  onClose,
  onBlurOutside
}) {
  var _a, _b, _c;
  const baseId = _react.useId.call(void 0, );
  const headerId = `${baseId}-header`;
  const headerRef = _react.useRef.call(void 0, null);
  const typeahead = _chunkBD3QLCOTcjs.useTypeahead.call(void 0, );
  const [size, setSize] = _react.useState.call(void 0, null);
  const actions = items.filter((entry) => entry !== "separator" && !("type" in entry));
  const disabledFlags = actions.map((action) => Boolean(action.disabled));
  _react.useLayoutEffect.call(void 0, () => {
    var _a2, _b2;
    const list = listRef.current;
    if (!list) return;
    const next = {
      width: list.offsetWidth,
      height: Math.max(list.scrollHeight, list.offsetHeight),
      header: (_b2 = (_a2 = headerRef.current) == null ? void 0 : _a2.offsetHeight) != null ? _b2 : 0
    };
    setSize(
      (last) => (last == null ? void 0 : last.width) === next.width && last.height === next.height && last.header === next.header ? last : next
    );
  });
  const view = { width: window.innerWidth, height: window.innerHeight };
  const maxHeight = view.height - PADDING2 * 2;
  let position = null;
  if (rect && size) {
    const placed = _chunkBD3QLCOTcjs.placeFloating.call(void 0, rect, size, view, {
      side: "bottom",
      align,
      offset,
      padding: PADDING2
    });
    const top = Math.max(PADDING2, Math.min(placed.top, view.height - PADDING2 - size.height));
    position = { ...placed, top };
    if (rect.height > 0 && top < rect.top + rect.height && top + size.height > rect.top) {
      const beside = _chunkBD3QLCOTcjs.placeFloating.call(void 0, rect, size, view, { side: "right", align: "start", offset, padding: PADDING2 });
      if (beside.left >= PADDING2 && beside.left + size.width <= view.width - PADDING2) position = beside;
    }
  }
  const ready = position !== null;
  const side = (_a = position == null ? void 0 : position.side) != null ? _a : "bottom";
  const origin = side === "left" ? "origin-right" : side === "right" ? "origin-left" : ORIGINS2[side][align];
  const nodes = () => {
    var _a2, _b2;
    return Array.from((_b2 = (_a2 = listRef.current) == null ? void 0 : _a2.querySelectorAll('[role^="menuitem"]')) != null ? _b2 : []);
  };
  const currentIndex = () => nodes().indexOf(document.activeElement);
  const focusItem = (index) => {
    var _a2;
    return (_a2 = nodes()[index]) == null ? void 0 : _a2.focus();
  };
  _react.useEffect.call(void 0, () => {
    var _a2;
    if (!ready) return;
    const index = initial === "last" ? _chunkBD3QLCOTcjs.lastEnabled.call(void 0, disabledFlags) : _chunkBD3QLCOTcjs.firstEnabled.call(void 0, disabledFlags);
    (_a2 = index >= 0 ? nodes()[index] : listRef.current) == null ? void 0 : _a2.focus();
  }, [ready]);
  const activate = (index) => {
    const action = actions[index];
    if (!action || action.disabled) return;
    onClose("select");
    action.onSelect();
  };
  const handleKeyDown = (event) => {
    const current = currentIndex();
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusItem(_chunkBD3QLCOTcjs.nextEnabled.call(void 0, disabledFlags, current, 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        focusItem(_chunkBD3QLCOTcjs.nextEnabled.call(void 0, disabledFlags, current, -1));
        break;
      case "Home":
        event.preventDefault();
        focusItem(_chunkBD3QLCOTcjs.firstEnabled.call(void 0, disabledFlags));
        break;
      case "End":
        event.preventDefault();
        focusItem(_chunkBD3QLCOTcjs.lastEnabled.call(void 0, disabledFlags));
        break;
      case "Enter":
        event.preventDefault();
        activate(current);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        onClose("escape");
        break;
      case "Tab":
        onClose("tab");
        break;
      default:
        if (event.key === " " && !typeahead.active()) {
          event.preventDefault();
          activate(current);
        } else if (_chunkBD3QLCOTcjs.isTypeaheadKey.call(void 0, event)) {
          event.preventDefault();
          const match = _chunkBD3QLCOTcjs.matchTypeahead.call(void 0, 
            actions.map((action) => action.label),
            disabledFlags,
            current,
            typeahead.type(event.key)
          );
          focusItem(match);
        }
    }
  };
  const handleBlur = (event) => {
    var _a2;
    const next = event.relatedTarget;
    if (!((_a2 = listRef.current) == null ? void 0 : _a2.contains(next))) onBlurOutside(next);
  };
  const item = ({ entry, index }) => {
    const labelId = `${baseId}-label-${index}`;
    const descriptionId = `${baseId}-description-${index}`;
    const marked = entry.selected !== void 0;
    const dim = entry.disabled && "opacity-50";
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        role: marked ? "menuitemradio" : "menuitem",
        tabIndex: -1,
        "aria-labelledby": labelId,
        "aria-describedby": entry.description ? descriptionId : void 0,
        "aria-keyshortcuts": entry.shortcut,
        "aria-checked": marked ? entry.selected : void 0,
        "aria-disabled": entry.disabled || void 0,
        onClick: (event) => {
          if (event.detail <= 1) activate(index);
        },
        onMouseMove: (event) => {
          if (!entry.disabled && document.activeElement !== event.currentTarget) event.currentTarget.focus();
        },
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "flex min-h-8 w-full items-center gap-2 px-3 py-1 text-sm outline-none focus:bg-deva-surface-2",
          entry.tone === "danger" ? "text-deva-danger" : "text-deva-ink",
          entry.disabled ? "cursor-not-allowed" : "cursor-pointer"
        ),
        children: [
          entry.icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              "aria-hidden": "true",
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "inline-flex shrink-0 [&>svg]:size-4",
                entry.tone ? ICON_TONES[entry.tone] : "text-deva-ink-soft",
                dim
              ),
              children: entry.icon
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: labelId, className: _chunkBD3QLCOTcjs.cx.call(void 0, "block", dim), children: entry.label }),
            entry.description && // No se atenúa: en una apagada es la explicación.
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: descriptionId, className: "block text-xs text-deva-ink-soft", children: entry.description })
          ] }),
          entry.shortcut && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: _chunkBD3QLCOTcjs.cx.call(void 0, "shrink-0 pl-3 text-xs text-deva-ink-soft", dim), children: entry.shortcut }),
          marked && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-check": true, "aria-hidden": "true", className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex w-4 shrink-0 text-deva-action", dim), children: entry.selected && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CheckIcon, { className: "size-4" }) })
        ]
      },
      entry.id
    );
  };
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: listRef,
        id,
        role: "menu",
        "aria-label": label,
        "aria-labelledby": labelledBy,
        "aria-describedby": header ? headerId : void 0,
        tabIndex: -1,
        "data-side": side,
        "data-instant": instant ? "" : void 0,
        onKeyDown: handleKeyDown,
        onBlur: handleBlur,
        onContextMenu: (event) => event.preventDefault(),
        style: {
          position: "fixed",
          top: (_b = position == null ? void 0 : position.top) != null ? _b : 0,
          left: (_c = position == null ? void 0 : position.left) != null ? _c : 0,
          visibility: position ? void 0 : "hidden",
          width: width === void 0 ? "max-content" : Math.min(width, view.width - PADDING2 * 2),
          minWidth: width === void 0 ? "11rem" : void 0,
          maxWidth: Math.min(width != null ? width : MAX_CONTENT_WIDTH2, view.width - PADDING2 * 2),
          maxHeight,
          scrollPaddingTop: header ? size == null ? void 0 : size.header : void 0
        },
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface font-deva text-deva-ink shadow-deva-md outline-none",
          header ? "pb-1" : "py-1",
          origin,
          !instant && "transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0"
        ),
        children: [
          header && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "div",
            {
              ref: headerRef,
              id: headerId,
              role: "presentation",
              className: "sticky top-0 z-10 mb-1 border-b border-deva-line bg-deva-surface px-3 py-2 text-sm",
              children: header
            }
          ),
          sections(items).map((section, at) => {
            if (section === "separator") {
              return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "separator", className: "my-1 h-px bg-deva-line" }, `separator-${at}`);
            }
            if (section.label === void 0) return section.items.map(item);
            const groupId = `${baseId}-group-${at}`;
            return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { role: "group", "aria-labelledby": groupId, children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { id: groupId, role: "presentation", className: "px-3 pt-2 pb-1 text-xs font-semibold text-deva-ink-soft", children: section.label }),
              section.items.map(item)
            ] }, groupId);
          })
        ]
      }
    ),
    document.body
  );
}

// src/ui/components/Menu.tsx

function Menu({
  trigger,
  renderTrigger,
  triggerLabel,
  items,
  header,
  align = "start",
  width,
  disabled = false,
  triggerClassName
}) {
  const baseId = _react.useId.call(void 0, );
  const triggerId = `${baseId}-trigger`;
  const menuId = `${baseId}-menu`;
  const triggerRef = _react.useRef.call(void 0, null);
  const listRef = _react.useRef.call(void 0, null);
  const [state, setState] = _react.useState.call(void 0, { open: false, initial: "first", instant: false });
  const open = state.open && !disabled;
  const rect = _chunkBD3QLCOTcjs.useAnchorRect.call(void 0, open, triggerRef);
  const openAt = (initial, instant) => setState({ open: true, initial, instant });
  const close = () => setState((last) => ({ ...last, open: false }));
  _chunkBD3QLCOTcjs.useClickOutside.call(void 0, open, [triggerRef, listRef], close);
  const triggerProps = {
    ref: triggerRef,
    id: triggerId,
    "aria-haspopup": "menu",
    "aria-expanded": open,
    "aria-controls": open ? menuId : void 0,
    disabled,
    onClick: (event) => {
      if (open) close();
      else openAt("first", event.detail === 0);
    },
    onKeyDown: (event) => {
      if (disabled) return;
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault();
        openAt("first", true);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        openAt("last", true);
      }
    },
    onKeyUp: (event) => {
      if (event.key === " ") event.preventDefault();
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    renderTrigger ? renderTrigger(triggerProps) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "button",
      {
        ...triggerProps,
        type: "button",
        "aria-label": triggerLabel,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "inline-flex items-center gap-2 rounded-deva px-3 py-2 text-sm font-medium text-deva-ink transition-colors duration-150 hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-60",
          triggerClassName
        ),
        children: trigger
      }
    ),
    open && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      MenuList,
      {
        id: menuId,
        items,
        header,
        width,
        rect,
        align,
        initial: state.initial,
        instant: state.instant,
        labelledBy: triggerId,
        listRef,
        onClose: () => {
          var _a;
          close();
          (_a = triggerRef.current) == null ? void 0 : _a.focus();
        },
        onBlurOutside: (next) => {
          if (triggerRef.current !== next) close();
        }
      }
    )
  ] });
}

// src/ui/components/ContextMenu.tsx


var FOCUSABLE2 = "a[href],button,input,select,textarea,[tabindex]";
function ContextMenu({
  items,
  label,
  header,
  width,
  disabled = false,
  onOpenChange,
  children
}) {
  const menuId = _react.useId.call(void 0, );
  const listRef = _react.useRef.call(void 0, null);
  const opener = _react.useRef.call(void 0, null);
  const [state, setState] = _react.useState.call(void 0, null);
  const open = state !== null && !disabled;
  const close = () => setState(null);
  _chunkBD3QLCOTcjs.useClickOutside.call(void 0, open, [listRef], close);
  const notify = _react.useRef.call(void 0, onOpenChange);
  notify.current = onOpenChange;
  _react.useEffect.call(void 0, () => {
    var _a;
    if (!open) return void 0;
    (_a = notify.current) == null ? void 0 : _a.call(notify, true);
    return () => {
      var _a2;
      return (_a2 = notify.current) == null ? void 0 : _a2.call(notify, false);
    };
  }, [open]);
  const ours = (event) => !disabled && event.currentTarget.contains(event.target);
  const openAt = (target, rect, instant) => {
    var _a;
    opener.current = (_a = target.closest(FOCUSABLE2)) != null ? _a : document.activeElement;
    setState({ rect, instant });
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      className: "contents",
      onContextMenu: (event) => {
        if (!ours(event)) return;
        event.preventDefault();
        event.stopPropagation();
        openAt(event.target, { left: event.clientX, top: event.clientY, width: 0, height: 0 }, false);
      },
      onKeyDown: (event) => {
        if (!ours(event) || !(event.key === "ContextMenu" || event.shiftKey && event.key === "F10")) return;
        event.preventDefault();
        event.stopPropagation();
        const target = event.target;
        openAt(target, target.getBoundingClientRect(), true);
      },
      children: [
        children,
        open && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          MenuList,
          {
            id: menuId,
            items,
            header,
            width,
            rect: state.rect,
            offset: 0,
            instant: state.instant,
            label,
            listRef,
            onClose: () => {
              var _a;
              close();
              (_a = opener.current) == null ? void 0 : _a.focus();
            },
            onBlurOutside: close
          }
        )
      ]
    }
  );
}

// src/ui/primitives/Divider.tsx

var Line = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "h-px min-w-4 flex-1 bg-deva-line" });
function Divider({
  orientation = "horizontal",
  headingLevel,
  align = "center",
  className,
  children,
  ...props
}) {
  if (orientation === "vertical") {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        role: "separator",
        "aria-orientation": "vertical",
        className: _chunkBD3QLCOTcjs.cx.call(void 0, "w-px shrink-0 self-stretch bg-deva-line", className),
        ...props
      }
    );
  }
  const width = !_chunkBD3QLCOTcjs.sets.call(void 0, className, "w") && "w-full";
  if (!children) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "hr", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "m-0 shrink-0 border-t border-deva-line", width, className), ...props });
  }
  const Text = headingLevel ? `h${headingLevel}` : "span";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex items-center gap-3 font-deva", width, className), ...props, children: [
    align === "center" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Line, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      Text,
      {
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "m-0 min-w-0",
          headingLevel ? "text-center text-xl font-bold text-deva-ink" : "text-sm text-deva-ink-soft"
        ),
        children
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Line, {})
  ] });
}

// src/ui/primitives/ProgressBar.tsx


// src/ui/primitives/useLoopAnimation.ts

function useLoopAnimation(ref, keyframes, { duration, delay = 0, easing = "linear" }) {
  const running = _react.useRef.call(void 0, { node: null, key: "" });
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    const node = ref.current;
    const key = JSON.stringify([keyframes, duration, delay, easing]);
    if (running.current.node === node && running.current.key === key) return;
    (_a = running.current.animation) == null ? void 0 : _a.cancel();
    const still = (_b = window.matchMedia) == null ? void 0 : _b.call(window, "(prefers-reduced-motion: reduce)").matches;
    const animation = still || !(node == null ? void 0 : node.animate) ? void 0 : node.animate(keyframes, { duration, delay, easing, iterations: Infinity });
    running.current = { node, key, animation };
  });
  _react.useEffect.call(void 0, 
    () => () => {
      var _a;
      (_a = running.current.animation) == null ? void 0 : _a.cancel();
      running.current = { node: null, key: "" };
    },
    []
  );
}

// src/ui/primitives/ProgressBar.tsx

var tones2 = {
  action: ["bg-deva-action/20", "bg-deva-action"],
  ok: ["bg-deva-ok/20", "bg-deva-ok"],
  warn: ["bg-deva-warn/20", "bg-deva-warn"],
  danger: ["bg-deva-danger/20", "bg-deva-danger"]
};
var sizes = { xs: "h-0.5", sm: "h-1", md: "h-2" };
var CROSS = [{ transform: "translateX(-100%)" }, { transform: "translateX(250%)" }];
function Segment({ color }) {
  const ref = _react.useRef.call(void 0, null);
  useLoopAnimation(ref, CROSS, { duration: 1400 });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ref,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "h-full w-2/5 rounded-full motion-reduce:translate-x-3/4 motion-reduce:animate-pulse", color)
    }
  );
}
function ProgressBar({
  label,
  showLabel = false,
  value,
  max = 100,
  valueText,
  tone = "action",
  size = "sm",
  className,
  ...props
}) {
  const labelId = _react.useId.call(void 0, );
  const [track, fill] = tones2[tone];
  const validMax = max > 0 && Number.isFinite(max);
  const top = validMax ? max : 100;
  const now2 = value === void 0 ? void 0 : validMax ? Math.min(Math.max(value || 0, 0), top) : 0;
  const text = valueText !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "text-xs whitespace-nowrap text-deva-ink-soft tabular-nums", children: valueText });
  const bar = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      role: "progressbar",
      "aria-label": showLabel ? void 0 : label,
      "aria-labelledby": showLabel ? labelId : void 0,
      "aria-valuemin": 0,
      "aria-valuemax": top,
      "aria-valuenow": now2,
      "aria-valuetext": valueText,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "relative overflow-hidden rounded-full", !showLabel && "min-w-0 flex-1", sizes[size], track),
      children: now2 === void 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Segment, { color: fill }) : (
        // Con `translateX` y no con `scaleX` (deforma las puntas) ni `width` (más lento).
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            style: { transform: `translateX(-${100 - now2 / top * 100}%)` },
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "h-full w-full rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none",
              fill
            )
          }
        )
      )
    }
  );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "font-deva", className), ...props, children: showLabel ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "mb-1 flex items-baseline justify-between gap-3", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: labelId, className: "min-w-0 text-xs font-medium text-deva-ink", children: label }),
      text
    ] }),
    bar
  ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center gap-3", children: [
    bar,
    text
  ] }) });
}

// src/ui/primitives/Avatar.tsx


var sizes2 = {
  sm: "size-7 text-xs [&>svg]:size-4",
  md: "size-9 text-sm",
  lg: "size-12 text-base [&>svg]:size-6"
};
var colors = [
  "bg-deva-chip-bg text-deva-chip-ink",
  "bg-deva-action text-deva-on-action",
  "bg-deva-ink-soft text-deva-surface",
  // En oscuro casi no se distingue de la tarjeta: lleva borde.
  "border border-deva-ink-soft/50 bg-deva-surface-2 text-deva-ink-soft"
];
var FIRST_LETTER = /^(\p{RI}{2}|\P{M}(\p{M}|\p{Emoji_Modifier}|\u200D\P{M})*)/u;
function initialsOf(words) {
  const chosen = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return chosen.map((word) => {
    var _a, _b;
    return (_b = (_a = word.match(FIRST_LETTER)) == null ? void 0 : _a[0]) != null ? _b : "";
  }).join("").toLocaleUpperCase("es");
}
function colorOf(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = hash * 31 + text.charCodeAt(i) >>> 0;
  return colors[hash % colors.length];
}
function Picture({ src, fallback }) {
  const [failed, setFailed] = _react.useState.call(void 0, false);
  if (failed) return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _jsxruntime.Fragment, { children: fallback });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src, alt: "", className: "size-full object-cover", onError: () => setFailed(true) });
}
function Avatar({ name, src, size = "md", decorative = false, className, ...props }) {
  const words = name.normalize("NFC").split(/\s+/).filter(Boolean);
  const fallback = words.length > 0 ? initialsOf(words) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.UserIcon, {});
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "span",
    {
      role: decorative ? void 0 : "img",
      "aria-label": decorative ? void 0 : words.length > 0 ? name : "Sin nombre",
      "aria-hidden": decorative || void 0,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-deva leading-none font-semibold select-none",
        sizes2[size],
        colorOf(words.join(" ")),
        className
      ),
      ...props,
      children: src ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Picture, { src, fallback }, src) : fallback
    }
  );
}

// src/ui/primitives/Kbd.tsx


var KEY = "rounded-[3px] border border-current px-1 py-0.5 font-deva text-[10px] leading-none font-semibold opacity-70";
var Kbd = _react.forwardRef.call(void 0, function Kbd2({ keys, className, children, ...props }, ref) {
  if (!keys) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "kbd", { ref, className: _chunkBD3QLCOTcjs.cx.call(void 0, KEY, className), ...props, children });
  }
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "kbd", { ref, className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex items-center gap-0.5 font-deva", className), ...props, children: keys.map((key, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _react.Fragment, { children: [
    index > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "text-[10px] leading-none opacity-70", children: "+" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "kbd", { className: KEY, children: key })
  ] }, index)) });
});

// src/ui/primitives/DevaLoader.tsx


var DOTS_MAX_SIZE = 24;
var tones3 = {
  action: "bg-deva-action",
  ok: "bg-deva-ok",
  warn: "bg-deva-warn",
  danger: "bg-deva-danger",
  inherit: "bg-current"
};
var PULSE = [
  { opacity: 0.3, offset: 0, easing: "ease-out" },
  { opacity: 1, offset: 0.35, easing: "ease-out" },
  { opacity: 0.3, offset: 0.7, easing: "ease-out" },
  { opacity: 0.3, offset: 1 }
];
var BREATH = [
  { opacity: 0.75, easing: "ease-in-out" },
  { opacity: 1, easing: "ease-in-out" },
  { opacity: 0.75 }
];
function Dot({ size, color, delay }) {
  const ref = _react.useRef.call(void 0, null);
  useLoopAnimation(ref, PULSE, { duration: 1400, delay });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "span",
    {
      ref,
      "data-dot": true,
      style: { width: size, height: size },
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "rounded-full opacity-30 motion-reduce:opacity-65", color)
    }
  );
}
function Dots({ size, gap, color }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "inline-flex items-center", style: { gap }, children: [0, 200, 400].map((delay) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Dot, { size, color, delay }, delay)) });
}
function Logo({ width, blue, white }) {
  const ref = _react.useRef.call(void 0, null);
  useLoopAnimation(ref, BREATH, { duration: 2800 });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { ref, style: { width }, className: "inline-block max-w-full select-none", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src: blue, alt: "", draggable: false, className: "block h-auto w-full [[data-theme=dark]_&]:hidden" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { src: white, alt: "", draggable: false, className: "hidden h-auto w-full [[data-theme=dark]_&]:block" })
  ] });
}
var DevaLoader = _react.forwardRef.call(void 0, function DevaLoader2({ size = 40, tone = "action", label = "Cargando", logos, className, style, ...props }, ref) {
  const small = size <= DOTS_MAX_SIZE;
  const logo = small ? void 0 : logos;
  const dot = small ? Math.max(3, Math.round(size / 4)) : Math.max(5, Math.round(size / 6));
  const gap = small ? Math.max(2, Math.round(dot / 2)) : Math.max(4, Math.round(size / 8));
  const dots2 = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Dots, { size: dot, gap, color: tones3[tone] });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      ref,
      role: "progressbar",
      "aria-label": label,
      "data-variant": logo ? "logo" : "dots",
      style: logo ? { gap: Math.round(size / 3), ...style } : { width: size, height: size, ...style },
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex items-center justify-center align-middle", logo && "flex-col", className),
      ...props,
      children: [
        logo && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Logo, { width: size * 3, blue: logo.blue, white: logo.white }),
        dots2
      ]
    }
  );
});

// src/ui/primitives/LoadingOverlay.tsx



function useDelayed(active, delay) {
  const [elapsed, setElapsed] = _react.useState.call(void 0, false);
  _react.useEffect.call(void 0, () => {
    if (!active) return void 0;
    const timer = setTimeout(() => setElapsed(true), delay);
    return () => {
      clearTimeout(timer);
      setElapsed(false);
    };
  }, [active, delay]);
  return active && (delay <= 0 || elapsed);
}
function LoadingOverlay({
  active,
  label = "Cargando",
  logos,
  delay = 150,
  fullScreen = false,
  className,
  children,
  ...props
}) {
  const shown = useDelayed(active, delay);
  const contentRef = _react.useRef.call(void 0, null);
  const modal = useModalBehavior({ open: fullScreen && active, dismissible: false, onClose: () => {
  } });
  _react.useLayoutEffect.call(void 0, () => {
    const content = contentRef.current;
    if (!active || !content) return void 0;
    const focused = content.contains(document.activeElement) ? document.activeElement : null;
    content.setAttribute("inert", "");
    return () => {
      content.removeAttribute("inert");
      const now2 = document.activeElement;
      if (now2 === document.body || content.contains(now2)) focused == null ? void 0 : focused.focus();
    };
  }, [active]);
  const loader = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DevaLoader, { label, logos });
  if (fullScreen) {
    if (!active) return null;
    return _reactdom.createPortal.call(void 0, 
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          className: _chunkBD3QLCOTcjs.cx.call(void 0, "fixed inset-0 z-[1500] flex items-center justify-center p-4", shown && "bg-black/40"),
          onKeyDown: (event) => {
            modal.onKeyDown(event);
            if (event.key === "Tab" || event.key === "Escape") event.stopPropagation();
          },
          children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "div",
            {
              ref: modal.panelRef,
              role: "dialog",
              "aria-modal": "true",
              "aria-label": label,
              "aria-busy": "true",
              tabIndex: -1,
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "flex max-h-full w-full flex-col items-center gap-4 overflow-auto rounded-xl bg-deva-surface p-6 font-deva text-sm text-deva-ink shadow-deva-lg outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none",
                !shown && "opacity-0",
                !_chunkBD3QLCOTcjs.sets.call(void 0, className, "max-w") && "max-w-md",
                className
              ),
              ...props,
              children: [
                loader,
                children
              ]
            }
          )
        }
      ),
      document.body
    );
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "relative", className), "aria-busy": active || void 0, ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        ref: contentRef,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, "transition-opacity duration-150 ease-out motion-reduce:transition-none", shown && "opacity-50"),
        children
      }
    ),
    shown && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "absolute inset-0 flex items-center justify-center", children: loader })
  ] });
}

// src/ui/components/SplitButton.tsx


var heights = { sm: "h-9", md: "h-11", lg: "h-12" };
function SplitButton({
  label,
  options,
  value,
  onValueChange,
  loading = false,
  loadingLabel,
  disabled = false,
  variant = "solid",
  tone = "default",
  size = "md",
  className
}) {
  var _a, _b;
  const reasonId = _react.useId.call(void 0, );
  const usable2 = (_a = options.find((option) => !option.disabled)) != null ? _a : options[0];
  const [own, setOwn] = _react.useState.call(void 0, usable2 == null ? void 0 : usable2.id);
  const current = (_b = options.find((option) => option.id === (value != null ? value : own))) != null ? _b : usable2;
  if (!current) return null;
  const reason = current.disabled ? current.disabledReason : void 0;
  const resolved = tone === "default" ? variant === "quiet" ? "neutral" : "action" : tone;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { role: "group", "aria-label": label, className: _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex font-deva", className), children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Tooltip, { content: reason, decorative: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _chunkBD3QLCOTcjs.Button,
      {
        variant,
        tone,
        size,
        loading,
        loadingLabel,
        disabled: disabled || current.disabled,
        "aria-describedby": reason ? reasonId : void 0,
        onClick: current.onAction,
        className: "relative rounded-r-none focus-visible:z-10",
        children: current.label
      }
    ) }),
    reason && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: reasonId, className: "sr-only", children: reason }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      Menu,
      {
        align: "end",
        disabled: disabled || loading,
        items: options.map((option) => ({
          id: option.id,
          label: option.label,
          selected: option.id === current.id,
          disabled: option.disabled,
          description: option.disabled ? option.disabledReason : void 0,
          shortcut: option.shortcut,
          onSelect: () => {
            if (option.id === current.id) return;
            setOwn(option.id);
            onValueChange == null ? void 0 : onValueChange(option.id);
          }
        })),
        renderTrigger: (props) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            ...props,
            type: "button",
            "aria-label": `Elegir: ${label}`,
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "relative inline-flex shrink-0 items-center justify-center rounded-deva rounded-l-none px-2 focus-visible:z-10",
              heights[size],
              _chunkBD3QLCOTcjs.toneClasses[variant][resolved],
              _chunkBD3QLCOTcjs.pressableClasses.call(void 0, tone === "inherit"),
              // Con borde, se superponen y la línea es el borde; sin borde, se dibuja.
              variant === "outline" ? "-ml-px" : "border-l border-current/40"
            ),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, {})
          }
        )
      }
    )
  ] });
}

// src/ui/components/StatCard.tsx


// src/ui/components/Variation.tsx

var inks = { ok: "text-deva-ok", danger: "text-deva-danger", neutral: "text-deva-ink-soft" };
function Variation({
  value,
  unit = "%",
  invert = false,
  label,
  decimals = 1,
  className,
  ...props
}) {
  const known = typeof value === "number" && Number.isFinite(value);
  const amount = known ? new Intl.NumberFormat("es-AR", { maximumFractionDigits: decimals }).format(Math.abs(value)) : "";
  const still = amount === "0";
  const up = known && value > 0;
  const tone = !known || still ? "neutral" : up !== invert ? "ok" : "danger";
  const visible = !known ? "\u2014" : `${still ? "" : up ? "\u25B2 " : "\u25BC "}${amount} ${unit}`;
  const word = unit === "%" ? "%" : amount === "1" ? "punto" : "puntos";
  const spoken2 = !known ? "sin datos para comparar" : still ? "sin cambios" : `${up ? "subi\xF3" : "baj\xF3"} ${amount} ${word}`;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "data-tone": tone, className: _chunkBD3QLCOTcjs.cx.call(void 0, "font-deva text-sm", className), ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: _chunkBD3QLCOTcjs.cx.call(void 0, "font-semibold whitespace-nowrap", inks[tone]), children: visible }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: spoken2 }),
    label && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
      " ",
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-xs text-deva-ink-soft", children: label })
    ] })
  ] });
}

// src/ui/components/StatCard.tsx

var iconTones = {
  action: "bg-deva-action/15 text-deva-action",
  ok: "bg-deva-ok-bg text-deva-ok",
  warn: "bg-deva-warn-bg text-deva-warn",
  danger: "bg-deva-danger-bg text-deva-danger",
  neutral: "border border-deva-ink-soft/50 bg-deva-surface-2 text-deva-ink-soft"
};
function StatCard({
  title,
  value,
  hint,
  footnote,
  variations = [],
  icon,
  tone = "action",
  size = "md",
  highlighted,
  loading = false,
  error,
  onClick,
  className,
  children,
  ...props
}) {
  const titleId = _react.useId.call(void 0, );
  const bone = (height, width) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Skeleton, { variant: "rect", height, width, className: "mt-1" });
  const number = value === null || value === void 0 ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: "\u2014" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: "sin datos" })
  ] }) : value;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _chunkBD3QLCOTcjs.Card,
    {
      role: onClick ? void 0 : "group",
      "aria-labelledby": onClick ? void 0 : titleId,
      "aria-busy": loading || void 0,
      padding: size === "sm" ? "sm" : "md",
      onClick,
      highlighted,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-w-0", className),
      ...props,
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-start gap-3", children: [
        icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "span",
          {
            "aria-hidden": "true",
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "flex size-9 shrink-0 items-center justify-center rounded-deva [&>svg]:size-5",
              iconTones[tone]
            ),
            children: icon
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "text-deva-ink-soft", size === "sm" ? "text-xs" : "text-sm"), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: titleId, children: title }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: ": " })
          ] }),
          loading ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: "Cargando" }),
            bone(size === "sm" ? 25 : 35, "60%"),
            hint && bone(20, "40%"),
            variations.map((_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: bone(20, "80%") }, index))
          ] }) : error ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "mt-1 flex items-start gap-1.5 text-sm text-deva-danger", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ErrorIcon, { className: "mt-0.5 size-4 shrink-0" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: error })
          ] }) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "div",
              {
                className: _chunkBD3QLCOTcjs.cx.call(void 0, "mt-1 font-bold break-words", size === "sm" ? "text-xl" : "text-[28px] leading-tight"),
                children: number
              }
            ),
            hint && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-1 text-sm text-deva-ink-soft", children: hint }),
            variations.map((variation, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: index === 0 ? "mt-2" : "mt-0.5", children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: ", " }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Variation, { ...variation })
            ] }, index))
          ] }),
          children,
          footnote && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-2 text-xs text-deva-ink-soft", children: footnote })
        ] })
      ] })
    }
  );
}

// src/ui/components/StatGrid.tsx

function StatGrid({ label, minWidth = 150, className, style, ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      role: label ? "group" : void 0,
      "aria-label": label,
      style: { gridTemplateColumns: `repeat(auto-fit, minmax(min(${minWidth}px, 100%), 1fr))`, ...style },
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "grid gap-4", className),
      ...props
    }
  );
}

// src/ui/components/SettingsCard.tsx


var FIELDS = 'input:not([type="hidden"]),select,textarea,[role="combobox"],[role="switch"],[role="radio"],[role="checkbox"]';
var usable = (node) => node.tabIndex >= 0 && !node.matches(":disabled");
function SettingsCard({
  icon,
  title,
  description,
  onStartEdit,
  editing = false,
  actions,
  headingLevel = 2,
  children,
  ...props
}) {
  const titleId = _react.useId.call(void 0, );
  const bodyRef = _react.useRef.call(void 0, null);
  const pencilRef = _react.useRef.call(void 0, null);
  const was = _react.useRef.call(void 0, editing);
  const Heading = `h${headingLevel}`;
  _react.useEffect.call(void 0, () => {
    var _a, _b;
    if (was.current === editing) return;
    was.current = editing;
    const now2 = document.activeElement;
    if (now2 && now2 !== document.body && !now2.matches(":disabled")) return;
    if (!editing) return (_a = pencilRef.current) == null ? void 0 : _a.focus();
    const body = bodyRef.current;
    const field = Array.from(body.querySelectorAll(FIELDS)).find(usable);
    (_b = field != null ? field : focusables(body).find(usable)) == null ? void 0 : _b.focus();
  }, [editing]);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkBD3QLCOTcjs.Card, { as: "section", "aria-labelledby": titleId, ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-start gap-3", children: [
      icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "mt-0.5 inline-flex shrink-0 text-deva-action [&>svg]:size-5", children: icon }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Heading, { id: titleId, className: "m-0 text-base font-semibold", children: title }),
        description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "m-0 mt-0.5 text-sm text-deva-ink-soft", children: description })
      ] }),
      actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex shrink-0 items-center gap-2", children: actions }),
      onStartEdit && !editing && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _chunkBD3QLCOTcjs.IconButton,
        {
          ref: pencilRef,
          size: "sm",
          label: `Editar ${title}`,
          icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.EditIcon, {}),
          onClick: onStartEdit,
          className: "-my-1 shrink-0"
        }
      )
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ref: bodyRef, className: "mt-5", children })
  ] });
}

// src/ui/components/List.tsx


var ListContext = _react.createContext.call(void 0, { dense: false, dividers: false });
function List({
  label,
  dense = false,
  dividers = false,
  empty: empty2,
  maxHeight,
  children,
  className,
  style,
  ...props
}) {
  const ref = _react.useRef.call(void 0, null);
  const [focusable, setFocusable] = _react.useState.call(void 0, false);
  const scrolls = maxHeight !== void 0;
  _react.useLayoutEffect.call(void 0, () => {
    const list = ref.current;
    setFocusable(scrolls && !!list && !focusables(list).some((node) => node.tabIndex >= 0));
  });
  if (empty2 && _react.Children.toArray(children).length === 0) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "px-3 py-6 text-center font-deva text-sm text-deva-ink-soft", className), children: empty2 });
  }
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ListContext.Provider, { value: { dense, dividers }, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "ul",
    {
      ref,
      role: "list",
      "aria-label": label,
      tabIndex: focusable ? 0 : void 0,
      style: { maxHeight, ...style },
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "m-0 list-none p-0 font-deva text-deva-ink",
        scrolls && "overflow-auto focus-visible:outline-2 focus-visible:outline-deva-brand",
        className
      ),
      ...props,
      children
    }
  ) });
}

// src/ui/components/ListItem.tsx





var titleOf = (noWrap, node) => noWrap && (typeof node === "string" || typeof node === "number") ? String(node) : void 0;
function ListItem({
  primary,
  secondary,
  start,
  end,
  actions,
  selected = false,
  disabled = false,
  onClick,
  href,
  renderLink,
  checked,
  onCheckedChange,
  indeterminate,
  noWrap = false,
  className,
  ...props
}) {
  const { dense, dividers } = _react.useContext.call(void 0, ListContext);
  const id = _react.useId.call(void 0, );
  const primaryId = `${id}-primary`;
  const secondaryId = `${id}-secondary`;
  const endId = `${id}-end`;
  const checkable = checked !== void 0;
  const link = !checkable && !disabled && (href !== void 0 || !!renderLink);
  const button = !checkable && !link && href === void 0 && !!onClick;
  const interactive = checkable || link || button;
  const wrap = noWrap ? "truncate" : "break-words";
  const hasSecondary = secondary !== void 0 && secondary !== null && secondary !== false;
  const content = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    start && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex shrink-0 items-center text-deva-ink-soft [&>svg]:size-5", children: start }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "span",
        {
          id: primaryId,
          title: titleOf(noWrap, primary),
          className: _chunkBD3QLCOTcjs.cx.call(void 0, "block text-sm", wrap, selected && "font-semibold"),
          children: primary
        }
      ),
      hasSecondary && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "span",
        {
          id: secondaryId,
          title: titleOf(noWrap, secondary),
          className: _chunkBD3QLCOTcjs.cx.call(void 0, "block text-xs text-deva-ink-soft", wrap),
          children: secondary
        }
      )
    ] }),
    end && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: endId, className: "shrink-0 text-sm text-deva-ink-soft", children: end })
  ] });
  const row = _chunkBD3QLCOTcjs.cx.call(void 0, "flex min-w-0 flex-1 items-center gap-3 px-3 text-left", dense ? "min-h-8 py-1" : "min-h-12 py-2.5");
  const focus = "rounded-deva focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-brand";
  let body;
  if (checkable) {
    body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _chunkBD3QLCOTcjs.Checkbox,
      {
        checked,
        onChange: (next) => onCheckedChange == null ? void 0 : onCheckedChange(next),
        indeterminate,
        disabled,
        label: content,
        labelledBy: primaryId,
        describedBy: _chunkBD3QLCOTcjs.cx.call(void 0, hasSecondary && secondaryId, !!end && endId) || void 0,
        labelClassName: _chunkBD3QLCOTcjs.cx.call(void 0, row, "w-full"),
        className: "flex min-w-0 flex-1"
      }
    );
  } else if (link) {
    const linkProps = {
      href,
      onClick,
      "aria-current": selected ? "page" : void 0,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, row, focus),
      children: content
    };
    body = renderLink ? renderLink(linkProps) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { ...linkProps });
  } else if (button) {
    body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "button",
      {
        type: "button",
        disabled,
        onClick,
        "aria-current": selected ? "true" : void 0,
        className: _chunkBD3QLCOTcjs.cx.call(void 0, row, focus, disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"),
        children: content
      }
    );
  } else {
    body = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, row, disabled && "opacity-60"), children: content });
  }
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "li",
    {
      "aria-current": selected && !button && !link ? "true" : void 0,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "flex items-center",
        dividers && "border-b border-deva-line last:border-b-0",
        selected ? "bg-deva-action/10" : interactive && !disabled && "hover:bg-deva-surface-2",
        className
      ),
      ...props,
      children: [
        body,
        actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex shrink-0 items-center gap-1 pr-2", children: actions })
      ]
    }
  );
}

// src/ui/components/ListGroup.tsx


function ListGroup({ label, children, ...props }) {
  const id = _react.useId.call(void 0, );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { ...props, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { role: "group", "aria-labelledby": id, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        id,
        className: "sticky top-0 z-10 bg-deva-surface px-3 pt-2 pb-1 text-xs font-semibold text-deva-ink-soft",
        children: label
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { role: "list", className: "m-0 list-none p-0", children })
  ] }) });
}

// src/ui/components/Accordion.tsx


// src/ui/components/AccordionGroup.tsx


var AccordionGroupContext = _react.createContext.call(void 0, false);
function AccordionGroup({ className, ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, AccordionGroupContext.Provider, { value: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "divide-y divide-deva-line rounded-deva border border-deva-line bg-deva-surface", className),
      ...props
    }
  ) });
}

// src/ui/components/Accordion.tsx

function Accordion({
  title,
  description,
  defaultOpen = false,
  open,
  onOpenChange,
  variant = "card",
  keepMounted = false,
  headingLevel,
  disabled = false,
  children,
  className,
  ...props
}) {
  const id = _react.useId.call(void 0, );
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const panelId = `${id}-panel`;
  const grouped = _react.useContext.call(void 0, AccordionGroupContext);
  const [own, setOwn] = _react.useState.call(void 0, defaultOpen);
  const [animate, setAnimate] = _react.useState.call(void 0, false);
  const isOpen = open != null ? open : own;
  const card = variant === "card";
  const toggle = (event) => {
    setAnimate(event.detail !== 0);
    setOwn(!isOpen);
    onOpenChange == null ? void 0 : onOpenChange(!isOpen);
  };
  const button = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "button",
    {
      type: "button",
      disabled,
      "aria-expanded": isOpen,
      "aria-controls": panelId,
      "aria-labelledby": titleId,
      "aria-describedby": description ? descriptionId : void 0,
      onClick: toggle,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "rounded-deva text-left font-deva text-sm not-disabled:cursor-pointer disabled:cursor-not-allowed",
        card ? "flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150 not-disabled:hover:bg-deva-surface-2 focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-deva-brand disabled:opacity-60" : _chunkBD3QLCOTcjs.cx.call(void 0, "inline-flex items-center gap-1.5 p-1 font-medium text-deva-action", _chunkBD3QLCOTcjs.pressableClasses.call(void 0, false))
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-w-0", card && "flex flex-1 flex-wrap items-baseline gap-x-3"), children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: titleId, className: card ? "font-semibold" : void 0, children: title }),
          description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: descriptionId, className: _chunkBD3QLCOTcjs.cx.call(void 0, "font-normal text-deva-ink-soft", !card && "ml-2"), children: description })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "span",
          {
            "data-arrow": true,
            "aria-hidden": "true",
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "inline-flex shrink-0 transition-transform duration-150 ease-out motion-reduce:transition-none",
              isOpen && "rotate-180"
            ),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, { className: "size-4" })
          }
        )
      ]
    }
  );
  const Heading = headingLevel ? `h${headingLevel}` : null;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "font-deva text-deva-ink",
        card && !grouped && "rounded-deva border border-deva-line bg-deva-surface",
        className
      ),
      ...props,
      children: [
        Heading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Heading, { className: "m-0 text-sm", children: button }) : button,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { id: panelId, role: "region", "aria-labelledby": titleId, hidden: !isOpen, children: (isOpen || keepMounted) && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "text-sm",
              card ? "px-4 pt-1 pb-4" : "pt-2",
              animate && "transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0"
            ),
            children
          }
        ) })
      ]
    }
  );
}

// src/ui/components/Stepper.tsx

var circles = {
  done: "bg-deva-action text-deva-on-action",
  current: "border-2 border-deva-action bg-deva-surface text-deva-action ring-4 ring-deva-action/20",
  pending: "border border-deva-ink-soft/50 bg-deva-surface text-deva-ink-soft",
  error: "bg-deva-danger text-deva-surface"
};
var labels = {
  done: "text-deva-ink",
  current: "text-deva-ink",
  pending: "text-deva-ink-soft",
  error: "text-deva-danger"
};
var spoken = { done: " (completado)", current: "", pending: "", error: " (con error)" };
function Stepper({ steps, active, label, className, ...props }) {
  const number = Math.min(active + 1, steps.length);
  const shown = steps[number - 1];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "@container font-deva text-deva-ink", className), ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ol", { "aria-label": label, className: "m-0 flex list-none items-start p-0 @max-[480px]:sr-only", children: steps.map((step, index) => {
      var _a;
      const state = step.error ? "error" : index < active ? "done" : index === active ? "current" : "pending";
      return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "li",
        {
          "data-state": state,
          "aria-current": index === active ? "step" : void 0,
          className: "relative flex min-w-0 flex-1 flex-col items-center gap-1.5 px-1 pt-1 text-center",
          children: [
            index > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "span",
              {
                "data-line": true,
                "aria-hidden": "true",
                className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "absolute top-[19px] right-[calc(50%+22px)] left-[calc(-50%+22px)] h-0.5",
                  index <= active ? "bg-deva-action" : "bg-deva-line"
                )
              }
            ),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "span",
              {
                "data-circle": true,
                "aria-hidden": "true",
                className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "flex size-8 items-center justify-center rounded-full text-sm font-bold [&>svg]:size-4",
                  circles[state]
                ),
                children: state === "error" ? "!" : (_a = step.icon) != null ? _a : state === "done" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CheckIcon, {}) : index + 1
              }
            ),
            /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "text-xs", index === active && "font-bold", labels[state]), children: [
              step.label,
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: spoken[state] })
            ] }),
            step.description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-xs text-deva-ink-soft", children: step.description })
          ]
        },
        step.id
      );
    }) }),
    shown && // Sólo a la vista: el lector de pantalla sigue leyendo la lista.
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { "data-testid": "stepper-compact", "aria-hidden": "true", className: "@min-[480px]:hidden", children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "p",
        {
          className: _chunkBD3QLCOTcjs.cx.call(void 0, 
            "m-0 mb-1.5 flex items-center gap-1.5 text-sm font-semibold",
            shown.error && "text-deva-danger"
          ),
          children: [
            shown.error && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ErrorIcon, { className: "size-4 shrink-0" }),
            "Paso ",
            number,
            " de ",
            steps.length,
            " \xB7 ",
            shown.label
          ]
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ProgressBar, { label, value: number, max: steps.length, size: "xs" })
    ] })
  ] });
}

// src/ui/components/Banner.tsx

var placements = {
  top: "relative w-full shrink-0",
  bottom: "fixed inset-x-0 bottom-0 transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0",
  floating: "fixed bottom-4 left-1/2 w-[min(760px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-deva shadow-deva-lg transition-opacity duration-150 ease-out motion-reduce:transition-none starting:opacity-0"
};
var progressTones = {
  info: "action",
  ok: "ok",
  warn: "warn",
  error: "danger"
};
function Banner({
  tone = "info",
  variant,
  title,
  children,
  actions,
  onClose,
  closeLabel,
  placement = "top",
  progress,
  className,
  ...props
}) {
  const bar = progress && // Fuera del mensaje: así el porcentaje no lo vuelve a anunciar.
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "bg-deva-surface", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ProgressBar, { label: progress.label, value: progress.value, tone: progressTones[tone], size: "xs" }) });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { "data-placement": placement, className: _chunkBD3QLCOTcjs.cx.call(void 0, "z-[1300]", placements[placement], className), ...props, children: [
    placement === "bottom" && bar,
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _chunkBD3QLCOTcjs.Alert,
      {
        tone,
        variant: variant != null ? variant : placement === "floating" ? "solid" : "soft",
        title,
        action: actions,
        onClose,
        closeLabel,
        square: true,
        dense: placement === "bottom",
        "aria-atomic": progress ? false : void 0,
        children
      }
    ),
    placement !== "bottom" && bar
  ] });
}

// src/ui/components/Section.tsx


var PADDING3 = { none: "", sm: "p-4", md: "p-6" };
function Section({
  title,
  description,
  actions,
  headingLevel = 2,
  padding = "md",
  className,
  children,
  ...props
}) {
  const titleId = _react.useId.call(void 0, );
  const Heading = `h${headingLevel}`;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "section",
    {
      ...props,
      "aria-labelledby": title ? titleId : void 0,
      "data-padding": padding,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "rounded-xl border border-deva-line bg-deva-surface font-deva text-deva-ink",
        PADDING3[padding],
        className
      ),
      children: [
        (title || actions) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "header",
          {
            className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex items-start justify-between gap-4", padding === "none" ? "px-6 pt-5 pb-3" : "mb-5"),
            children: [
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
                title && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Heading, { id: titleId, className: "m-0 text-[1.0625rem] leading-[1.3] font-semibold", children: title }),
                description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-1 text-sm text-deva-ink-soft", children: description })
              ] }),
              actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "ml-auto flex shrink-0 items-center gap-2", children: actions })
            ]
          }
        ),
        children
      ]
    }
  );
}

// src/ui/components/FilterBar.tsx


var FIELD = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="file"]),[role="spinbutton"]';
var SLOT = "flex h-10 items-center gap-2 whitespace-nowrap";
function FilterBar({
  children,
  changedFilters = 0,
  onClear,
  primaryAction,
  actions,
  onSubmit,
  onKeyDown,
  className,
  ...props
}) {
  const clearable = changedFilters > 0 && Boolean(onClear);
  const rowRef = _react.useRef.call(void 0, null);
  const onFocusLost = useRescueFocus(() => {
    const row2 = rowRef.current;
    const field = firstField(row2);
    if (field) return field.focus();
    const bar = row2.parentElement;
    if (!bar.hasAttribute("tabindex")) bar.tabIndex = -1;
    bar.focus();
  });
  const classes = _chunkBD3QLCOTcjs.cx.call(void 0, 
    "rounded-xl border border-deva-line bg-deva-surface p-4 font-deva text-deva-ink",
    !_chunkBD3QLCOTcjs.sets.call(void 0, className, "mb") && "mb-4",
    className
  );
  const row = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ref: rowRef, "data-filter-row": "", className: "flex flex-wrap items-start gap-3", children: [
    children,
    (primaryAction || clearable) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { "data-filter-slot": "", className: SLOT, children: [
      primaryAction,
      clearable && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ClearFiltersButton, { onClick: onClear, onFocusLost, children: `Limpiar filtros (${changedFilters})` })
    ] }),
    actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-filter-slot": "", className: _chunkBD3QLCOTcjs.cx.call(void 0, SLOT, "ml-auto"), children: actions })
  ] });
  if (!onSubmit) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...props, onKeyDown, className: classes, children: row });
  }
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    const target = event.target;
    if (event.key !== "Enter" || event.defaultPrevented || event.nativeEvent.isComposing) return;
    if (!target.matches(FIELD) || !event.currentTarget.contains(target)) return;
    event.preventDefault();
    event.currentTarget.requestSubmit();
  };
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "form",
    {
      ...props,
      role: "search",
      className: classes,
      onKeyDown: handleKeyDown,
      onSubmit: (event) => {
        event.preventDefault();
        onSubmit(event);
      },
      children: row
    }
  );
}

// src/ui/components/DetailDrawer.tsx







// src/ui/components/DetailHeader.tsx



function DetailHeader({
  title,
  subtitle,
  titleAdornment,
  actions,
  navigation,
  onPrevious,
  onNext,
  onClose,
  titleRef,
  titleId,
  className,
  ...props
}) {
  const previous = _react.useRef.call(void 0, null);
  const next = _react.useRef.call(void 0, null);
  const step = (go, self, other) => () => {
    var _a, _b;
    _reactdom.flushSync.call(void 0, () => go == null ? void 0 : go());
    if ((_a = self.current) == null ? void 0 : _a.disabled) (_b = other.current) == null ? void 0 : _b.focus();
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { ...props, className: _chunkBD3QLCOTcjs.cx.call(void 0, "px-5 pt-4 pb-3", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-start gap-2", children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "h2",
            {
              id: titleId,
              ref: titleRef,
              tabIndex: titleRef ? -1 : void 0,
              className: "m-0 min-w-0 text-xl leading-[1.3] font-bold break-words outline-none",
              children: title
            }
          ),
          titleAdornment
        ] }),
        subtitle && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-0.5 text-sm text-deva-ink-soft", children: subtitle })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "-mr-2 flex shrink-0 items-center gap-0.5", children: [
        navigation,
        (onPrevious || onNext) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            _chunkBD3QLCOTcjs.IconButton,
            {
              ref: previous,
              size: "sm",
              "data-dialog-close": "",
              label: "Ficha anterior",
              icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronLeftIcon, {}),
              disabled: !onPrevious,
              onClick: step(onPrevious, previous, next)
            }
          ),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            _chunkBD3QLCOTcjs.IconButton,
            {
              ref: next,
              size: "sm",
              "data-dialog-close": "",
              label: "Ficha siguiente",
              icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronRightIcon, {}),
              disabled: !onNext,
              onClick: step(onNext, next, previous)
            }
          )
        ] }),
        onClose && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.IconButton, { size: "sm", "data-dialog-close": "", label: "Cerrar", icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CloseIcon, {}), onClick: onClose })
      ] })
    ] }),
    actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-2 -ml-1 flex flex-wrap items-center gap-1", children: actions })
  ] });
}

// src/ui/components/DetailDrawer.tsx

var PANEL = "flex w-full flex-col bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none transition-transform duration-200 ease-out starting:translate-x-full motion-reduce:transition-none sm:w-[min(var(--deva-drawer-w),100vw)]";
var FLOATING = '[role="dialog"],[role="menu"],[role="listbox"]';
var widthVar = (width) => ({ "--deva-drawer-w": `${width}px` });
function Content({
  titleId,
  onClose,
  loading = false,
  footer,
  contentKey,
  children,
  title,
  subtitle,
  titleAdornment,
  actions,
  navigation,
  onPrevious,
  onNext,
  titleRef
}) {
  const body = _react.useRef.call(void 0, null);
  _react.useLayoutEffect.call(void 0, () => {
    body.current.scrollTop = 0;
  }, [contentKey]);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      DetailHeader,
      {
        ...{ title, subtitle, titleAdornment, actions, navigation, onPrevious, onNext, titleRef, titleId },
        onClose: () => onClose("close")
      }
    ),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ref: body, "data-testid": "detail-body", className: "min-h-0 flex-1 overflow-y-auto px-5 pb-5 text-sm", children: loading ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkBD3QLCOTcjs.SkeletonGroup, { children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.SkeletonText, { lines: 4, className: "mb-6" }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.SkeletonText, { lines: 3 })
    ] }) : children }),
    footer && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "footer", { className: "flex flex-wrap justify-end gap-2 border-t border-deva-line bg-deva-bg px-5 py-3", children: footer })
  ] });
}
function Temporary({ width = 460, className, topOffset: _topOffset, ...props }) {
  const { id, panelRef, onKeyDown, backdropProps } = useModalBehavior({
    open: true,
    dismissible: true,
    onClose: props.onClose
  });
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: BACKDROP, ...backdropProps, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        ref: panelRef,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": `${id}-title`,
        tabIndex: -1,
        onKeyDown,
        style: widthVar(width),
        className: _chunkBD3QLCOTcjs.cx.call(void 0, PANEL, "ml-auto h-full rounded-l-xl", className),
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Content, { ...props, titleId: `${id}-title` })
      }
    ) }),
    document.body
  );
}
function Persistent({ width = 460, topOffset = 0, className, ...props }) {
  const titleId = _react.useId.call(void 0, );
  const panelRef = _react.useRef.call(void 0, null);
  const back = _react.useRef.call(void 0, null);
  _react.useLayoutEffect.call(void 0, () => {
    const panel = panelRef.current;
    return () => {
      var _a;
      if (panel.contains(document.activeElement)) (_a = back.current) == null ? void 0 : _a.focus();
    };
  }, []);
  const onFocus = (event) => {
    const from = event.relatedTarget;
    if (from && !panelRef.current.contains(from) && !from.closest(FLOATING)) back.current = from;
  };
  const onKeyDown = (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (!panelRef.current.contains(event.target)) return;
    event.preventDefault();
    event.stopPropagation();
    props.onClose("escape");
  };
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "aside",
      {
        ref: panelRef,
        role: "complementary",
        "aria-labelledby": titleId,
        tabIndex: -1,
        onFocus,
        onKeyDown,
        style: { ...widthVar(width), top: topOffset },
        className: _chunkBD3QLCOTcjs.cx.call(void 0, PANEL, "fixed right-0 bottom-0 z-[1200] border-l border-deva-line", className),
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Content, { ...props, titleId })
      }
    ),
    document.body
  );
}
function DetailDrawer({ open, variant = "temporary", ...props }) {
  if (!open) return null;
  return variant === "persistent" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Persistent, { ...props }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Temporary, { ...props });
}

// src/ui/components/DetailSection.tsx


function DetailSection({ title, action, children, className, ...props }) {
  const titleId = _react.useId.call(void 0, );
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "section", { ...props, "aria-labelledby": titleId, className: _chunkBD3QLCOTcjs.cx.call(void 0, "mb-4", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "mb-1.5 flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h3", { id: titleId, className: "m-0 text-sm font-bold", children: title }),
      action
    ] }),
    children
  ] });
}

// src/ui/components/DetailList.tsx

var empty = (value) => value === void 0 || value === null || value === "" || value === false;
function DetailList({ items, columns = 2, className, ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "dl",
    {
      ...props,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "m-0 mb-4 grid gap-x-4 gap-y-3", columns === 2 ? "grid-cols-2" : "grid-cols-1", className),
      children: items.map((item) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-w-0", item.wide && "col-span-full"), children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "dt", { className: "text-xs text-deva-ink-soft", children: item.label }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "dd", { className: "m-0 text-sm break-words", children: empty(item.value) ? "\u2014" : item.value })
      ] }, item.label))
    }
  );
}

// src/ui/components/navigation/SideNav.tsx









// src/ui/components/navigation/GroupFlyout.tsx








function GroupFlyout({ id, label, anchor, held, instant, onClose, children }) {
  var _a, _b, _c;
  const boxRef = _react.useRef.call(void 0, null);
  const rect = _chunkBD3QLCOTcjs.useAnchorRect.call(void 0, true, anchor);
  const [size, setSize] = _react.useState.call(void 0, null);
  _chunkBD3QLCOTcjs.useClickOutside.call(void 0, true, [boxRef, anchor], () => {
    if (!held.current) onClose(false);
  });
  _react.useLayoutEffect.call(void 0, () => {
    const box = boxRef.current;
    if (!box) return;
    const width = box.offsetWidth;
    const height = box.offsetHeight;
    setSize((last) => (last == null ? void 0 : last.width) === width && last.height === height ? last : { width, height });
  });
  const position = rect && size ? _chunkBD3QLCOTcjs.placeFloating.call(void 0, 
    rect,
    size,
    { width: window.innerWidth, height: window.innerHeight },
    { side: "right", align: "start", offset: 8 }
  ) : null;
  const ready = position !== null;
  _react.useEffect.call(void 0, () => {
    var _a2, _b2;
    if (!ready) return;
    const box = boxRef.current;
    (_b2 = (_a2 = box.querySelector('[aria-current="page"]')) != null ? _a2 : box.querySelector("a[href]")) == null ? void 0 : _b2.focus();
  }, [ready]);
  const handleKeyDown = (event) => {
    if (!event.currentTarget.contains(event.target)) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose(true);
    } else if (event.key === "Tab") {
      onClose(true);
    }
  };
  const handleBlur = (event) => {
    var _a2, _b2;
    const next = event.relatedTarget;
    if (held.current || !next || ((_a2 = boxRef.current) == null ? void 0 : _a2.contains(next)) || ((_b2 = anchor.current) == null ? void 0 : _b2.contains(next))) return;
    onClose(false);
  };
  return _reactdom.createPortal.call(void 0, 
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "div",
      {
        ref: boxRef,
        id,
        role: "group",
        "aria-label": label,
        "data-side": (_a = position == null ? void 0 : position.side) != null ? _a : "right",
        onKeyDown: handleKeyDown,
        onBlur: handleBlur,
        style: {
          position: "fixed",
          top: (_b = position == null ? void 0 : position.top) != null ? _b : 0,
          left: (_c = position == null ? void 0 : position.left) != null ? _c : 0,
          visibility: position ? void 0 : "hidden",
          maxHeight: window.innerHeight - 16
        },
        className: _chunkBD3QLCOTcjs.cx.call(void 0, 
          "z-[1450] w-60 origin-left overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
          !instant && "transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0"
        ),
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "aria-hidden": "true", className: "px-3 pt-1 pb-1.5 text-xs font-semibold text-deva-ink-soft", children: label }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { className: "flex flex-col", children })
        ]
      }
    ),
    document.body
  );
}

// src/ui/components/navigation/navItems.tsx

var isGroup = (entry) => "items" in entry;
var nameWithBadge = (label, badge, badgeLabel) => badge > 0 ? `${label}, ${badgeLabel != null ? badgeLabel : badge}` : void 0;
function groupBadge({ items }) {
  const pending = items.filter((item) => {
    var _a;
    return ((_a = item.badge) != null ? _a : 0) > 0;
  });
  const count2 = pending.reduce((total, item) => total + item.badge, 0);
  const label = pending.every((item) => item.badgeLabel) ? pending.map((item) => item.badgeLabel).join(", ") : void 0;
  return { count: count2, label };
}
function renderNavLink(renderLink, item, props) {
  return renderLink ? renderLink(item, props) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { ...props });
}
function NavIcon({ icon, label, badge = 0 }) {
  var _a;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CounterBadge, { count: badge, decorative: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-nav-icon": true, "aria-hidden": "true", className: "inline-flex size-6 items-center justify-center [&>svg]:size-6", children: icon != null ? icon : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-base font-bold", children: (_a = Array.from(label)[0]) == null ? void 0 : _a.toLocaleUpperCase("es") }) }) });
}
function rowClasses(active, narrow) {
  return _chunkBD3QLCOTcjs.cx.call(void 0, 
    "flex h-11 shrink-0 items-center rounded-r-lg border-l-[3px] text-left text-sm text-deva-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action",
    narrow ? "w-16" : "mr-2",
    active ? "border-deva-action bg-deva-action/10 font-semibold" : "border-transparent font-medium hover:bg-deva-action/10 hover:text-deva-action"
  );
}
function reveal(root, axis) {
  const box = root == null ? void 0 : root.querySelector("[data-nav-scroll]");
  const item = box == null ? void 0 : box.querySelector('[aria-current="page"]');
  if (!box || !item) return;
  const outer = box.getBoundingClientRect();
  const inner = item.getBoundingClientRect();
  const [start, end, scroll] = axis === "x" ? ["left", "right", "scrollLeft"] : ["top", "bottom", "scrollTop"];
  if (inner[start] < outer[start]) box[scroll] -= outer[start] - inner[start];
  else if (inner[end] > outer[end]) box[scroll] += inner[end] - outer[end];
}

// src/ui/components/navigation/SideNav.tsx

var NARROW = 72;
var WIDE = 270;
var OPEN_DELAY_MS = 80;
var CLOSE_DELAY_MS = 200;
function isFocusVisible(element) {
  try {
    return element.matches(":focus-visible");
  } catch (e) {
    return true;
  }
}
var SideNav = _react.forwardRef.call(void 0, function SideNav2({
  label,
  entries,
  activeId,
  renderLink,
  header,
  footer,
  mode = "hover",
  width = 224,
  pinned,
  onPinnedChange,
  pinnedPushes = false,
  openGroups,
  onOpenGroupsChange,
  className,
  ...rest
}, ref) {
  var _a, _b;
  const baseId = _react.useId.call(void 0, );
  const panelRef = _react.useRef.call(void 0, null);
  const [ownPinned, setOwnPinned] = _react.useState.call(void 0, false);
  const [hover, setHover] = _react.useState.call(void 0, false);
  const [keyboard, setKeyboard] = _react.useState.call(void 0, false);
  const [dismissed, setDismissed] = _react.useState.call(void 0, false);
  const [instant, setInstant] = _react.useState.call(void 0, false);
  const enterTimer = _react.useRef.call(void 0, void 0);
  const leaveTimer = _react.useRef.call(void 0, void 0);
  const menuOpen = _react.useRef.call(void 0, false);
  const menuByKeyboard = _react.useRef.call(void 0, false);
  const settleTimer = _react.useRef.call(void 0, void 0);
  const pointerDown = _react.useRef.call(void 0, false);
  const pointerType = _react.useRef.call(void 0, "");
  const isPinned = mode === "hover" && (pinned != null ? pinned : ownPinned);
  const expanded = mode === "fixed" || mode === "hover" && (isPinned || !dismissed && (hover || keyboard));
  const narrow = !expanded;
  const panelWidth = mode === "fixed" ? width : mode === "collapsed" ? NARROW : WIDE;
  const layoutWidth = mode === "fixed" ? width : isPinned && pinnedPushes ? WIDE : NARROW;
  const cancelLeave = () => {
    clearTimeout(leaveTimer.current);
    leaveTimer.current = void 0;
  };
  const clearTimers = () => {
    clearTimeout(enterTimer.current);
    enterTimer.current = void 0;
    cancelLeave();
  };
  _react.useEffect.call(void 0, 
    () => () => {
      clearTimers();
      clearTimeout(settleTimer.current);
    },
    []
  );
  const openByMouse = () => {
    enterTimer.current = void 0;
    setInstant(false);
    setDismissed(false);
    setHover(true);
  };
  const flyoutAnchor = _react.useRef.call(void 0, null);
  const [flyout, setFlyout] = _react.useState.call(void 0, null);
  _react.useEffect.call(void 0, () => {
    if (expanded) setFlyout(null);
  }, [expanded]);
  const initialActive = _react.useRef.call(void 0, activeId);
  const [toggled, setToggled] = _react.useState.call(void 0, {});
  const groups = entries.filter((entry) => entry !== "separator" && isGroup(entry));
  const isOpen = (group) => {
    var _a2;
    return openGroups ? openGroups.includes(group.id) : (_a2 = toggled[group.id]) != null ? _a2 : group.items.some((item) => item.id === initialActive.current);
  };
  const setGroup = (group, open) => {
    const current = openGroups != null ? openGroups : groups.filter(isOpen).map((other) => other.id);
    const others = current.filter((id) => id !== group.id);
    setToggled((last) => ({ ...last, [group.id]: open }));
    onOpenGroupsChange == null ? void 0 : onOpenGroupsChange(open ? [...others, group.id] : others);
  };
  const handleGroupClick = (group, event) => {
    if (event.detail > 1) return;
    if (expanded) return setGroup(group, !isOpen(group));
    if (mode === "hover" && event.detail > 0 && pointerType.current === "mouse") {
      clearTimers();
      openByMouse();
      return setGroup(group, true);
    }
    flyoutAnchor.current = event.currentTarget;
    setFlyout((last) => (last == null ? void 0 : last.id) === group.id ? null : { id: group.id, instant: event.detail === 0 });
  };
  const closable = mode === "hover" && !isPinned && expanded;
  _react.useEffect.call(void 0, () => {
    if (!closable) return void 0;
    const onKeyDown = (event) => {
      var _a2, _b2, _c;
      if (event.key !== "Escape" || event.defaultPrevented) return;
      clearTimers();
      const list = (_a2 = document.activeElement) == null ? void 0 : _a2.closest("[data-nav-group]");
      if (list && ((_b2 = panelRef.current) == null ? void 0 : _b2.contains(list))) {
        (_c = panelRef.current.querySelector(`[data-nav-id="${list.getAttribute("data-nav-group")}"]`)) == null ? void 0 : _c.focus();
      }
      setInstant(true);
      setHover(false);
      setDismissed(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closable]);
  const handlePointerEnter = (event) => {
    if (mode !== "hover" || event.pointerType === "touch") return;
    clearTimeout(enterTimer.current);
    if (!hover) enterTimer.current = setTimeout(openByMouse, OPEN_DELAY_MS);
  };
  const handlePointerLeave = () => {
    clearTimers();
    leaveTimer.current = setTimeout(() => {
      leaveTimer.current = void 0;
      if (menuOpen.current) return;
      setInstant(false);
      setHover(false);
    }, CLOSE_DELAY_MS);
  };
  const lastOver = _react.useRef.call(void 0, null);
  const pointerOutside = _react.useRef.call(void 0, (_event) => {
  });
  pointerOutside.current = (event) => {
    if (event === lastOver.current || leaveTimer.current) return;
    if (hover || enterTimer.current) handlePointerLeave();
  };
  _react.useEffect.call(void 0, () => {
    if (mode !== "hover") return void 0;
    const onOver = (event) => pointerOutside.current(event);
    document.addEventListener("pointerover", onOver);
    return () => document.removeEventListener("pointerover", onOver);
  }, [mode]);
  const handlePointerDown = (event) => {
    pointerType.current = event.pointerType;
    pointerDown.current = true;
    const events = ["pointerup", "pointercancel", "keydown", "contextmenu"];
    const release = () => {
      pointerDown.current = false;
      events.forEach((name) => document.removeEventListener(name, release, true));
    };
    events.forEach((name) => document.addEventListener(name, release, true));
  };
  const inPanel = (node) => {
    var _a2;
    return !!node && !!((_a2 = panelRef.current) == null ? void 0 : _a2.contains(node));
  };
  const handleFocus = (event) => {
    if (!inPanel(event.target) || pointerDown.current || !isFocusVisible(event.target)) return;
    setInstant(true);
    setKeyboard(true);
  };
  const handleBlur = (event) => {
    if (menuOpen.current || inPanel(event.relatedTarget)) return;
    setInstant(true);
    setKeyboard(false);
    setDismissed(false);
  };
  const handleMenuOpenChange = (open) => {
    menuOpen.current = open;
    clearTimeout(settleTimer.current);
    if (open) {
      menuByKeyboard.current = keyboard;
      return;
    }
    settleTimer.current = setTimeout(() => {
      const panel = panelRef.current;
      if (menuOpen.current || !panel) return;
      if (!panel.matches(":hover")) setHover(false);
      if (!menuByKeyboard.current || !panel.contains(document.activeElement)) setKeyboard(false);
    }, CLOSE_DELAY_MS);
  };
  const focused = _react.useRef.call(void 0, null);
  const navIds = () => {
    var _a2, _b2;
    return Array.from((_b2 = (_a2 = panelRef.current) == null ? void 0 : _a2.querySelectorAll("[data-nav-id]")) != null ? _b2 : [], (node) => node.dataset.navId);
  };
  const holder = ((_a = panelRef.current) == null ? void 0 : _a.contains(document.activeElement)) ? (_b = document.activeElement) == null ? void 0 : _b.closest("[data-nav-id]") : null;
  focused.current = holder ? { id: holder.dataset.navId, order: navIds() } : null;
  _react.useLayoutEffect.call(void 0, () => {
    var _a2;
    const last = focused.current;
    if (!last) return;
    const find = (id) => {
      var _a3;
      return (_a3 = panelRef.current) == null ? void 0 : _a3.querySelector(`[data-nav-id="${id}"]`);
    };
    if (find(last.id) || document.activeElement && document.activeElement !== document.body) return;
    const at = last.order.indexOf(last.id);
    const neighbours = [...last.order.slice(at + 1), ...last.order.slice(0, at).reverse()];
    (_a2 = neighbours.map(find).find(Boolean)) == null ? void 0 : _a2.focus();
  });
  _react.useLayoutEffect.call(void 0, () => reveal(panelRef.current, "y"), []);
  const labelClasses = _chunkBD3QLCOTcjs.cx.call(void 0, 
    "min-w-0 flex-1 truncate pr-2",
    narrow && "opacity-0",
    !instant && "transition-opacity duration-150 motion-reduce:transition-none"
  );
  const itemRow = (item, sub, inFlyout = false) => {
    var _a2, _b2;
    const active = item.id === activeId;
    const badge = (_a2 = item.badge) != null ? _a2 : 0;
    const thin = narrow && !inFlyout;
    const link = renderNavLink(renderLink, item, {
      href: item.href,
      "data-nav-id": item.id,
      "aria-current": active ? "page" : void 0,
      "aria-label": nameWithBadge(item.label, badge, item.badgeLabel),
      "aria-haspopup": item.menu ? "menu" : void 0,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, rowClasses(active, thin), !thin && "min-w-0 flex-1"),
      onClick: () => {
        if (inFlyout) closeFlyout(true);
      },
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "span",
          {
            className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex shrink-0 justify-center", sub ? "w-10 [&_[data-nav-icon]>svg]:size-5" : "w-[58px]"),
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NavIcon, { icon: item.icon, label: item.label, badge })
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: inFlyout ? "min-w-0 flex-1 truncate pr-2" : labelClasses, children: item.label })
      ] })
    });
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { className: "flex", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      ContextMenu,
      {
        label: item.label,
        items: (_b2 = item.menu) != null ? _b2 : [],
        disabled: !item.menu,
        onOpenChange: handleMenuOpenChange,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Tooltip, { content: thin ? item.label : void 0, decorative: true, placement: "right", className: "w-full", children: link })
      }
    ) }, item.id);
  };
  const closeFlyout = (focusAnchor) => {
    var _a2;
    if (focusAnchor) (_a2 = flyoutAnchor.current) == null ? void 0 : _a2.focus();
    setFlyout(null);
  };
  const groupRow = (group) => {
    const open = isOpen(group);
    const flying = (flyout == null ? void 0 : flyout.id) === group.id;
    const listId = `${baseId}-group-${group.id}`;
    const inline = open && !narrow;
    const holdsActive = !inline && group.items.some((item) => item.id === activeId);
    const sum = groupBadge(group);
    const count2 = inline ? 0 : sum.count;
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: "flex flex-col gap-0.5", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        _chunkBD3QLCOTcjs.Tooltip,
        {
          content: narrow && !flying ? group.label : void 0,
          decorative: true,
          placement: "right",
          className: "w-full",
          children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "button",
            {
              type: "button",
              "data-nav-id": group.id,
              "data-active": holdsActive ? "" : void 0,
              "aria-expanded": narrow ? flying : open,
              "aria-controls": inline || flying ? listId : void 0,
              "aria-label": nameWithBadge(group.label, count2, sum.label),
              onClick: (event) => handleGroupClick(group, event),
              className: _chunkBD3QLCOTcjs.cx.call(void 0, rowClasses(holdsActive, narrow), !narrow && "min-w-0 flex-1"),
              children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex w-[58px] shrink-0 justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NavIcon, { icon: group.icon, label: group.label, badge: count2 }) }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: labelClasses, children: group.label }),
                !narrow && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  _chunkBD3QLCOTcjs.ChevronDownIcon,
                  {
                    className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                      "mr-2 size-4 shrink-0 text-deva-ink-soft transition-transform duration-150 motion-reduce:transition-none",
                      open && "rotate-180"
                    )
                  }
                )
              ]
            }
          )
        }
      ) }),
      inline && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { id: listId, "aria-label": group.label, "data-nav-group": group.id, className: "flex flex-col gap-0.5 pl-4", children: group.items.map((item) => itemRow(item, true)) })
    ] }, group.id);
  };
  const flyoutGroup = flyout && narrow ? groups.find((group) => group.id === flyout.id) : void 0;
  const slot = (content) => typeof content === "function" ? content({ collapsed: narrow }) : content;
  const slotStyle = { width: narrow ? NARROW : panelWidth };
  const animated = !instant && "duration-160 ease-out motion-reduce:transition-none";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "nav",
    {
      ref,
      "aria-label": label,
      "data-state": expanded ? "expanded" : "collapsed",
      "data-instant": instant ? "" : void 0,
      "data-pinned": isPinned ? "" : void 0,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "relative h-full min-h-0 shrink-0 font-deva", className),
      ...rest,
      style: { width: layoutWidth, ...rest.style },
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "div",
          {
            ref: panelRef,
            "data-nav-panel": true,
            onPointerEnter: handlePointerEnter,
            onPointerOver: (event) => {
              lastOver.current = event.nativeEvent;
              cancelLeave();
            },
            onPointerLeave: handlePointerLeave,
            onPointerDown: handlePointerDown,
            onFocus: handleFocus,
            onBlur: handleBlur,
            style: {
              width: panelWidth,
              clipPath: mode === "hover" ? `inset(0 ${expanded ? 0 : WIDE - NARROW}px 0 0)` : void 0
            },
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "absolute inset-y-0 left-0 flex flex-col overflow-hidden bg-deva-surface text-deva-ink",
              mode === "hover" ? "z-[1099]" : "border-r border-deva-line",
              mode === "hover" && animated && _chunkBD3QLCOTcjs.cx.call(void 0, "transition-[clip-path]", animated)
            ),
            children: [
              mode === "hover" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex h-12 shrink-0 items-center pl-4", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _chunkBD3QLCOTcjs.IconButton,
                {
                  label: isPinned ? "Dejar de fijar" : "Fijar el men\xFA abierto",
                  pressed: isPinned,
                  icon: narrow ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.MenuIcon, {}) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.FirstPageIcon, {}),
                  tooltipPlacement: "right",
                  onClick: () => {
                    setOwnPinned(!isPinned);
                    onPinnedChange == null ? void 0 : onPinnedChange(!isPinned);
                  }
                }
              ) }),
              header !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0 overflow-hidden", style: slotStyle, children: slot(header) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "ul",
                {
                  "data-nav-scroll": true,
                  className: "flex min-h-0 flex-1 flex-col gap-0.5 overflow-x-hidden overflow-y-auto py-1 pl-1 [scrollbar-width:thin]",
                  children: entries.map(
                    (entry, index) => entry === "separator" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                      "li",
                      {
                        role: "separator",
                        className: _chunkBD3QLCOTcjs.cx.call(void 0, "my-1 h-px shrink-0 bg-deva-line", narrow ? "w-16" : "mr-2")
                      },
                      `separator-${index}`
                    ) : isGroup(entry) ? groupRow(entry) : itemRow(entry, false)
                  )
                }
              ),
              footer !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0 overflow-hidden", style: slotStyle, children: slot(footer) })
            ]
          }
        ),
        mode === "hover" && // El borde y la sombra acompañan al recorte. Lo que sobra a la izquierda no se ve.
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-y-0 left-0 z-[1099]",
            style: { width: WIDE, clipPath: "inset(0 -24px 0 0)" },
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "div",
              {
                className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                  "size-full border-r border-deva-line",
                  expanded ? "shadow-deva-md" : "shadow-deva-sm",
                  !instant && _chunkBD3QLCOTcjs.cx.call(void 0, "transition-transform", animated)
                ),
                style: { transform: expanded ? void 0 : `translateX(-${WIDE - NARROW}px)` }
              }
            )
          }
        ),
        flyoutGroup && flyout && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          GroupFlyout,
          {
            id: `${baseId}-group-${flyoutGroup.id}`,
            label: flyoutGroup.label,
            anchor: flyoutAnchor,
            held: menuOpen,
            instant: flyout.instant,
            onClose: closeFlyout,
            children: flyoutGroup.items.map((item) => itemRow(item, true, true))
          }
        )
      ]
    }
  );
});

// src/ui/components/navigation/MobileNav.tsx


function MobileNav({
  open,
  onClose,
  label = "Men\xFA",
  entries,
  activeId,
  renderLink,
  header,
  footer
}) {
  const baseId = _react.useId.call(void 0, );
  const slot = (content) => typeof content === "function" ? content({ collapsed: false }) : content;
  const ignoreSecondClick = (event) => {
    if (event.detail <= 1) return;
    event.preventDefault();
    event.stopPropagation();
  };
  const row = (item) => {
    var _a;
    const active = item.id === activeId;
    const badge = (_a = item.badge) != null ? _a : 0;
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { className: "flex", children: renderNavLink(renderLink, item, {
      href: item.href,
      "data-nav-id": item.id,
      "aria-current": active ? "page" : void 0,
      "aria-label": nameWithBadge(item.label, badge, item.badgeLabel),
      className: _chunkBD3QLCOTcjs.cx.call(void 0, rowClasses(active, false), "min-w-0 flex-1"),
      onClick: () => onClose("select"),
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "flex w-[52px] shrink-0 justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, NavIcon, { icon: item.icon, label: item.label, badge }) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "min-w-0 flex-1 truncate pr-2", children: item.label })
      ] })
    }) }, item.id);
  };
  return (
    // El panel cuelga del body, pero en React es hijo de este contenedor: sus clics pasan por acá.
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        className: "contents",
        onClickCapture: ignoreSecondClick,
        onMouseDownCapture: (event) => {
          if (event.detail > 1) event.preventDefault();
        },
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          Sheet,
          {
            open,
            onClose,
            side: "left",
            size: "sm",
            title: label,
            footer: footer === void 0 ? void 0 : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "w-full", children: slot(footer) }),
            children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "-mx-6", children: [
              header !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "pb-2", children: slot(header) }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "nav", { "aria-label": label, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { className: "flex flex-col gap-0.5 pl-1", children: entries.map(
                (entry, index) => entry === "separator" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { role: "separator", className: "my-1 h-px bg-deva-line" }, `separator-${index}`) : isGroup(entry) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                    "div",
                    {
                      id: `${baseId}-${entry.id}`,
                      className: "px-4 pt-2 pb-1 text-xs font-semibold text-deva-ink-soft",
                      children: entry.label
                    }
                  ),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { "aria-labelledby": `${baseId}-${entry.id}`, className: "flex flex-col gap-0.5", children: entry.items.map(row) })
                ] }, entry.id) : row(entry)
              ) }) })
            ] })
          }
        )
      }
    )
  );
}

// src/ui/components/navigation/NavTabs.tsx


var BASE = "inline-flex shrink-0 items-center gap-2 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action";
var VARIANTS = {
  pill: {
    list: "flex gap-1 overflow-x-auto p-1 [scrollbar-width:thin]",
    item: "h-9 rounded-[6px] px-3 font-semibold whitespace-nowrap max-md:h-11",
    active: "bg-deva-chip-bg text-deva-chip-ink",
    idle: "text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink"
  },
  underline: {
    list: "flex gap-1 overflow-x-auto px-1 [scrollbar-width:thin]",
    item: "h-11 border-b-2 px-3 font-semibold whitespace-nowrap",
    active: "border-deva-action text-deva-action",
    idle: "border-transparent text-deva-ink-soft hover:text-deva-ink"
  },
  boxed: { list: BOXED_LIST, ...BOXED_ITEM }
};
function NavTabs({
  label,
  items,
  activeId,
  renderLink,
  collapseLabels = "never",
  variant = "pill",
  orientation = "horizontal",
  className,
  ...rest
}) {
  const ref = _react.useRef.call(void 0, null);
  const vertical = orientation === "vertical";
  const look = vertical ? "boxed" : variant;
  const styles = VARIANTS[look];
  _react.useLayoutEffect.call(void 0, () => reveal(ref.current, "x"), [activeId]);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "nav",
    {
      ref,
      "aria-label": label,
      "data-variant": look,
      "data-orientation": orientation,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "font-deva", vertical ? "w-[210px] shrink-0 self-start" : "min-w-0", className),
      ...rest,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { "data-nav-scroll": true, className: styles.list, children: items.map((item) => {
        var _a;
        const active = item.id === activeId;
        const badge = (_a = item.badge) != null ? _a : 0;
        const collapses = collapseLabels === "mobile" && !!item.icon;
        return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { className: "flex shrink-0", children: renderNavLink(renderLink, item, {
          href: item.href,
          "data-nav-id": item.id,
          "aria-current": active ? "page" : void 0,
          "aria-label": nameWithBadge(item.label, badge, item.badgeLabel),
          title: collapses ? item.label : void 0,
          className: _chunkBD3QLCOTcjs.cx.call(void 0, BASE, styles.item, active ? styles.active : styles.idle, vertical && "w-full"),
          children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            item.icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-4", children: item.icon }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, vertical && "min-w-0 flex-1", collapses && "max-md:sr-only"), children: item.label }),
            badge > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CounterBadge, { count: badge, tone: vertical ? "warn" : "action", decorative: true })
          ] })
        }) }, item.id);
      }) })
    }
  );
}

// src/ui/components/navigation/TopBar.tsx


var TONES3 = {
  brand: "bg-deva-bar text-deva-on-bar",
  surface: "border-b border-deva-line bg-deva-surface text-deva-ink"
};
var TopBar = _react.forwardRef.call(void 0, function TopBar2({ brand, children, actions, onMenuClick, height = 56, tone = "brand", className, style, ...rest }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "header",
    {
      ref,
      "data-tone": tone,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "sticky top-0 z-[1100] flex w-full min-w-0 shrink-0 items-center gap-2 px-3 font-deva shadow-deva-sm sm:gap-3 sm:px-6",
        TONES3[tone],
        className
      ),
      style: { height, ...style },
      ...rest,
      children: [
        onMenuClick && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _chunkBD3QLCOTcjs.IconButton,
          {
            label: "Abrir el men\xFA",
            icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.MenuIcon, {}),
            tone: "inherit",
            tooltip: false,
            onClick: onMenuClick,
            className: "md:hidden"
          }
        ),
        brand,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex min-w-0 flex-1 items-center justify-center gap-2", children }),
        actions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex min-w-0 items-center gap-2 sm:gap-3", children: actions })
      ]
    }
  );
});
var TopBarButton = _react.forwardRef.call(void 0, function TopBarButton2({ startIcon, children, className, type = "button", ...rest }, ref) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "button",
    {
      ref,
      type,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "inline-flex h-9 shrink-0 items-center gap-2 rounded-deva bg-deva-on-bar px-3 text-sm font-bold whitespace-nowrap text-deva-bar-button-ink transition-[opacity,scale] duration-150 ease-out not-disabled:hover:opacity-90 not-disabled:active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-deva-on-bar disabled:opacity-60 motion-reduce:not-disabled:active:scale-100",
        className
      ),
      ...rest,
      children: [
        startIcon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-4", children: startIcon }),
        children
      ]
    }
  );
});

// src/ui/components/navigation/UserBadge.tsx


function userLabel({
  name,
  lastName,
  username,
  email
}) {
  const full = [name, lastName].map((part) => part == null ? void 0 : part.trim()).filter(Boolean).join(" ");
  return full || (username == null ? void 0 : username.trim()) || (email == null ? void 0 : email.trim()) || "Usuario";
}
var TONES4 = {
  bar: {
    box: "bg-deva-on-bar text-deva-bar-button-ink",
    role: "opacity-80",
    focus: "focus-visible:outline-deva-on-bar"
  },
  surface: {
    box: "border border-deva-ink-soft/50 bg-deva-surface text-deva-ink",
    role: "text-deva-ink-soft",
    focus: "focus-visible:outline-deva-action"
  }
};
function setRef(ref, node) {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
}
var UserBadge = _react.forwardRef.call(void 0, function UserBadge2({ name, role, src, onClick, menu, tone = "bar", compact = false, className, ...rest }, ref) {
  const menuRef = _react.useRef.call(void 0, );
  const buttonRef = _react.useCallback.call(void 0, 
    (node) => {
      setRef(menuRef.current, node);
      setRef(ref, node);
    },
    [ref]
  );
  const label = role ? `Sesi\xF3n de ${name}, ${role}` : `Sesi\xF3n de ${name}`;
  const look = TONES4[tone];
  const interactive = !!menu || !!onClick;
  const classes = _chunkBD3QLCOTcjs.cx.call(void 0, 
    "inline-flex min-w-0 items-center gap-2 rounded-full text-left font-deva",
    compact ? "p-1" : "max-w-80 py-1 pr-3 pl-1",
    look.box,
    interactive && _chunkBD3QLCOTcjs.cx.call(void 0, 
      "cursor-pointer transition-opacity duration-150 hover:opacity-90 focus-visible:outline-3 focus-visible:outline-offset-2",
      look.focus
    ),
    className
  );
  const content = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Avatar, { name, src, size: "sm", decorative: true }),
    !compact && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex min-w-0 flex-col leading-tight", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { title: name, className: "truncate text-sm font-bold", children: name }),
      role && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { title: role, className: _chunkBD3QLCOTcjs.cx.call(void 0, "truncate text-xs", look.role), children: role })
    ] }),
    !compact && menu && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronDownIcon, { className: "size-4 shrink-0" })
  ] });
  const tip = compact ? name : void 0;
  const common = { ...rest, "data-tone": tone, "aria-label": label, className: classes };
  if (menu) {
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      Menu,
      {
        items: menu,
        align: "end",
        renderTrigger: (trigger) => {
          menuRef.current = trigger.ref;
          return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Tooltip, { content: tip, decorative: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { ...common, ...trigger, ref: buttonRef, type: "button", children: content }) });
        }
      }
    );
  }
  const badge = onClick ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { ...common, ref, type: "button", onClick, children: content }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { ...common, ref, role: "status", children: content });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Tooltip, { content: tip, decorative: true, children: badge });
});

// src/ui/components/navigation/AppShell.tsx








var AppShell = _react.forwardRef.call(void 0, function AppShell2({
  topBar,
  banner,
  secondaryBar,
  sideNav,
  mobileNav,
  aside,
  footer,
  scroll = "content",
  mainRef,
  mainId,
  resetScrollKey,
  contentPadding = 16,
  maxWidth,
  children,
  className,
  ...rest
}, ref) {
  const generatedId = _react.useId.call(void 0, );
  const id = mainId != null ? mainId : `${generatedId}-main`;
  const page = scroll === "page";
  const main = _react.useRef.call(void 0, null);
  const header = _react.useRef.call(void 0, null);
  const [headerHeight, setHeaderHeight] = _react.useState.call(void 0, 0);
  const setMain = (node) => {
    main.current = node;
    if (typeof mainRef === "function") mainRef(node);
    else if (mainRef) mainRef.current = node;
  };
  _react.useLayoutEffect.call(void 0, () => {
    const node = header.current;
    if (!page || !node) return void 0;
    const measure = () => setHeaderHeight(node.offsetHeight);
    measure();
    if (typeof ResizeObserver === "undefined") return void 0;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [page]);
  const lastKey = _react.useRef.call(void 0, resetScrollKey);
  _react.useLayoutEffect.call(void 0, () => {
    if (Object.is(lastKey.current, resetScrollKey)) return;
    lastKey.current = resetScrollKey;
    if (page) return window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const node = main.current;
    node.scrollTop = 0;
    node.scrollLeft = 0;
  }, [resetScrollKey, page]);
  const skip = (event) => {
    var _a;
    event.preventDefault();
    (_a = main.current) == null ? void 0 : _a.focus();
  };
  const stuck = page ? { top: headerHeight, height: `calc(100dvh - ${headerHeight}px)` } : void 0;
  const side = (content, classes) => content && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-shell-side": true, className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex shrink-0", page && "sticky z-[1090] self-start", classes), style: stuck, children: content });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ref,
      "data-scroll": scroll,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "flex w-full flex-col bg-deva-bg font-deva text-deva-ink",
        page ? "min-h-dvh" : "h-dvh overflow-hidden",
        className
      ),
      ...rest,
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "a",
          {
            href: `#${id}`,
            onClick: skip,
            className: "fixed top-2 left-2 z-[1200] -translate-y-[200%] rounded-deva bg-deva-surface px-4 py-2 text-sm font-semibold text-deva-action shadow-deva-md focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-deva-action",
            children: "Saltar al contenido"
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ref: header, "data-shell-header": true, className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex shrink-0 flex-col", page && "sticky top-0 z-[1100]"), children: [
          topBar,
          banner,
          secondaryBar
        ] }),
        mobileNav,
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex flex-1", page ? "items-start" : "min-h-0"), children: [
          side(sideNav, "max-md:hidden"),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "main",
            {
              ref: setMain,
              id,
              tabIndex: -1,
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "min-w-0 flex-1 outline-none",
                !page && "min-h-0 overflow-auto [scrollbar-gutter:stable]",
                maxWidth !== void 0 && "*:mx-auto *:max-w-(--deva-content)"
              ),
              style: {
                padding: contentPadding,
                "--deva-content": typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth
              },
              children
            }
          ),
          side(aside)
        ] }),
        footer
      ]
    }
  );
});

// src/ui/components/EventCalendar.tsx









// src/ui/components/calendar/CalendarDay.tsx


// src/ui/components/calendar/calendarEvents.ts
var SOFT = { ..._chunkBD3QLCOTcjs.CATEGORY_SOFT, other: "bg-deva-surface-2" };
var BORDER = { ..._chunkBD3QLCOTcjs.CATEGORY_BORDER, other: "border-deva-ink-soft" };
var SOLID = { ..._chunkBD3QLCOTcjs.CATEGORY_SOLID, other: "bg-deva-ink-soft" };
var STRIPES = {
  blue: "bg-[repeating-linear-gradient(45deg,var(--deva-chart-1)_0_2px,transparent_2px_4px)]",
  orange: "bg-[repeating-linear-gradient(45deg,var(--deva-chart-2)_0_2px,transparent_2px_4px)]",
  teal: "bg-[repeating-linear-gradient(45deg,var(--deva-chart-3)_0_2px,transparent_2px_4px)]",
  amber: "bg-[repeating-linear-gradient(45deg,var(--deva-chart-4)_0_2px,transparent_2px_4px)]",
  violet: "bg-[repeating-linear-gradient(45deg,var(--deva-chart-5)_0_2px,transparent_2px_4px)]",
  pink: "bg-[repeating-linear-gradient(45deg,var(--deva-chart-6)_0_2px,transparent_2px_4px)]",
  other: "bg-[repeating-linear-gradient(45deg,var(--deva-ink-soft)_0_2px,transparent_2px_4px)]"
};
var capitalize2 = (text) => text.charAt(0).toUpperCase() + text.slice(1);
var dayKey = (day) => formatOutput(day, "date");
var parseDay = (value) => value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? parseValue(value) : null;
function span(event) {
  if (!parseDay(event.date)) return null;
  const last = parseDay(event.end) && event.end > event.date ? event.end : event.date;
  return [event.date, last];
}
function eventsOnDay(events, day) {
  return events.filter((event) => {
    const range = span(event);
    return range !== null && range[0] <= day && day <= range[1];
  });
}
function eventsByDay(events, first, last) {
  const days = /* @__PURE__ */ new Map();
  for (const event of events) {
    const range = span(event);
    if (!range) continue;
    const stop = range[1] < last ? range[1] : last;
    for (let key = range[0] > first ? range[0] : first; key <= stop; key = dayKey(addDays(parseDay(key), 1))) {
      const list = days.get(key);
      if (list) list.push(event);
      else days.set(key, [event]);
    }
  }
  return days;
}
var eventName = (event, category) => {
  var _a;
  return category ? `${(_a = category.singular) != null ? _a : category.label}: ${event.title}` : event.title;
};

// src/ui/components/calendar/CalendarDay.tsx

var count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
function dayName(day, events, categories) {
  const date = `${capitalize2(WEEKDAY_NAMES[weekdayIndex(day)])} ${day.d} de ${MONTH_NAMES[day.m - 1]} de ${day.y}`;
  if (events.length === 0) return date;
  const pending = events.filter((event) => event.pending).length;
  const head = [
    date,
    count(events.length, "evento", "eventos"),
    pending > 0 && count(pending, "pendiente", "pendientes")
  ].filter(Boolean).join(", ");
  const list = events.map((event) => `${eventName(event, categories.get(event.category))}${event.pending ? " (pendiente)" : ""}`).join("; ");
  return `${head}: ${list}`;
}
function EventChip({
  event,
  category,
  wrap
}) {
  var _a, _b;
  const tone = (_a = category == null ? void 0 : category.tone) != null ? _a : "other";
  const name = eventName(event, category);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      "data-event": "",
      "data-pending": event.pending ? "true" : "false",
      title: event.detail ? `${name} \xB7 ${event.detail}` : name,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "relative flex min-w-0 items-start gap-1 rounded-[4px] py-px pr-1 text-xs leading-4 text-deva-ink",
        SOFT[tone],
        event.pending ? "pl-2.5" : _chunkBD3QLCOTcjs.cx.call(void 0, "border-l-[3px] pl-1", BORDER[tone])
      ),
      children: [
        event.pending && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-stripe": "", "aria-hidden": "true", className: _chunkBD3QLCOTcjs.cx.call(void 0, "absolute inset-y-0 left-0 w-1.5", STRIPES[tone]) }),
        (category == null ? void 0 : category.icon) && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "mt-0.5 inline-flex shrink-0 [&>svg]:size-3", children: category.icon }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "relative min-w-0", wrap ? "break-words" : "truncate"), children: [
          category && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              className: category.icon ? "sr-only" : "font-semibold",
              children: `${(_b = category.singular) != null ? _b : category.label}: `
            }
          ),
          event.title,
          event.pending && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: " (pendiente)" })
        ] })
      ]
    }
  );
}
function CalendarDay({
  day,
  date,
  view,
  events,
  categories,
  outside,
  isToday,
  selected,
  tabStop,
  maxPerDay,
  collapse,
  renderEvent,
  onSelect,
  onFocus
}) {
  const month = view === "month";
  const entries = collapse && events.length > 0 ? collapse(events) : events;
  const shown = month ? entries.slice(0, maxPerDay) : entries;
  const hidden = entries.length - shown.length;
  const tones4 = [...new Set(events.map((event) => {
    var _a, _b;
    return (_b = (_a = categories.get(event.category)) == null ? void 0 : _a.tone) != null ? _b : "other";
  }))];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      role: "gridcell",
      "data-date": date,
      "data-outside": outside ? "true" : "false",
      tabIndex: tabStop ? 0 : -1,
      "aria-label": dayName(day, events, categories),
      "aria-current": isToday ? "date" : void 0,
      "aria-selected": selected,
      onClick: onSelect,
      onFocus,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "flex min-w-0 cursor-pointer flex-col gap-1 overflow-hidden p-1",
        month ? "min-h-14 @min-[640px]:min-h-28" : "min-h-14 @min-[640px]:min-h-64",
        selected ? "bg-[color-mix(in_srgb,var(--deva-action)_12%,var(--deva-surface))] shadow-[inset_0_0_0_2px_var(--deva-action)]" : outside ? "bg-deva-surface-2" : "bg-deva-surface hover:bg-deva-surface-2",
        "focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-deva-brand"
      ),
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "flex items-center gap-1.5", month && "justify-center @min-[640px]:justify-start"), children: [
          !month && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-xs font-semibold text-deva-ink-soft @min-[640px]:hidden", children: capitalize2(WEEKDAY_NAMES[weekdayIndex(day)].slice(0, 3)) }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              className: _chunkBD3QLCOTcjs.cx.call(void 0, 
                "inline-flex size-6 items-center justify-center rounded-full text-xs tabular-nums",
                isToday ? "bg-deva-action font-bold text-deva-on-action" : outside ? "font-medium text-deva-ink-soft" : "font-medium text-deva-ink"
              ),
              children: day.d
            }
          )
        ] }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "span",
          {
            className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-w-0 flex-col gap-0.5", month ? "hidden @min-[640px]:flex" : "flex", outside && "opacity-60"),
            children: [
              shown.map((event) => {
                const category = categories.get(event.category);
                return renderEvent ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _react.Fragment, { children: renderEvent(event, { category, view, date }) }, event.id) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, EventChip, { event, category, wrap: !month }, event.id);
              }),
              hidden > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "pl-1 text-xs text-deva-ink-soft", children: `+${hidden} m\xE1s` })
            ]
          }
        ),
        month && events.length > 0 && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "span",
          {
            "data-compact": "",
            "aria-hidden": "true",
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "flex flex-wrap items-center justify-center gap-0.5 @min-[640px]:hidden",
              outside && "opacity-60"
            ),
            children: [
              tones4.map((tone) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-dot": tone, className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-1.5 rounded-full", SOLID[tone]) }, tone)),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "pl-0.5 text-xs font-semibold text-deva-ink tabular-nums", children: events.length })
            ]
          }
        )
      ]
    }
  );
}

// src/ui/components/calendar/CategorySwatch.tsx

function CategorySwatch({ category }) {
  var _a, _b;
  const tone = (_a = category == null ? void 0 : category.tone) != null ? _a : "other";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "span",
    {
      "data-swatch": tone,
      "aria-hidden": "true",
      className: _chunkBD3QLCOTcjs.cx.call(void 0, 
        "inline-flex size-5 shrink-0 items-center justify-center rounded-[5px] border text-deva-ink [&>svg]:size-3.5",
        SOFT[tone],
        BORDER[tone]
      ),
      children: (_b = category == null ? void 0 : category.icon) != null ? _b : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: _chunkBD3QLCOTcjs.cx.call(void 0, "size-2 rounded-full", SOLID[tone]) })
    }
  );
}

// src/ui/components/EventCalendar.tsx

var VIEWS = [
  { value: "month", label: "Mes" },
  { value: "week", label: "Semana" }
];
var NARROW2 = 640;
function useToday() {
  const [key, setKey] = _react.useState.call(void 0, () => dayKey(today()));
  _react.useEffect.call(void 0, () => {
    const refresh = () => setKey(dayKey(today()));
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return key;
}
var shiftMonth = (day, delta) => {
  const { y, m } = addMonths(day.y, day.m, delta);
  return clampDay(y, m, day.d);
};
var sameMonth = (a, b) => a.slice(0, 7) === b.slice(0, 7);
function EventCalendar({
  view,
  onViewChange,
  date,
  onDateChange,
  events,
  categories,
  onSelectDay,
  selectedDay,
  loading = false,
  error,
  onRetry,
  maxPerDay = 3,
  collapse,
  activeCategories,
  onActiveCategoriesChange,
  headerActions,
  renderEvent,
  className,
  ...rest
}) {
  var _a, _b;
  const titleId = _react.useId.call(void 0, );
  const rootRef = _react.useRef.call(void 0, null);
  const todayKey = useToday();
  const anchor = (_a = parseDay(date)) != null ? _a : parseDay(todayKey);
  const anchorKey = dayKey(anchor);
  const month = view === "month";
  const first = weekStart(month ? { ...anchor, d: 1 } : anchor);
  const days = Array.from({ length: month ? 42 : 7 }, (_, i) => addDays(first, i));
  const keys = days.map(dayKey);
  const inPeriod = (key) => month ? sameMonth(key, anchorKey) : keys.includes(key);
  const byId = _react.useMemo.call(void 0, () => new Map(categories.map((category) => [category.id, category])), [categories]);
  const byDay = _react.useMemo.call(void 0, () => {
    const order = new Map(categories.map((category, i) => [category.id, i]));
    const rank = (event) => {
      var _a2;
      return (_a2 = order.get(event.category)) != null ? _a2 : categories.length;
    };
    const visible = events.filter(
      (event) => !activeCategories || !order.has(event.category) || activeCategories.includes(event.category)
    );
    return eventsByDay(
      visible.sort((a, b) => rank(a) - rank(b)),
      keys[0],
      keys[keys.length - 1]
    );
  }, [events, categories, activeCategories, keys[0], keys[keys.length - 1]]);
  const [cursor, setCursor] = _react.useState.call(void 0, null);
  const tabDay = cursor && keys.includes(cursor) ? cursor : (_b = [selectedDay, todayKey].find((key) => key && inPeriod(key))) != null ? _b : anchorKey;
  const cellOf = (key) => {
    var _a2;
    return (_a2 = rootRef.current) == null ? void 0 : _a2.querySelector(`[role="gridcell"][data-date="${key}"]`);
  };
  const pendingFocus = _react.useRef.call(void 0, null);
  _react.useLayoutEffect.call(void 0, () => {
    var _a2;
    const key = pendingFocus.current;
    if (!key || !inPeriod(key)) return;
    pendingFocus.current = null;
    (_a2 = cellOf(key)) == null ? void 0 : _a2.focus();
  });
  const moveTo = (day) => {
    var _a2;
    const key = dayKey(day);
    setCursor(key);
    if (inPeriod(key)) return (_a2 = cellOf(key)) == null ? void 0 : _a2.focus();
    pendingFocus.current = key;
    onDateChange(key);
  };
  const goTo = (key) => {
    pendingFocus.current = null;
    setCursor(null);
    onDateChange(key);
  };
  const step = (delta) => goTo(dayKey(month ? shiftMonth(anchor, delta) : addDays(anchor, delta * 7)));
  const changeView = (next) => {
    pendingFocus.current = null;
    setCursor(null);
    if (next === "week" && sameMonth(anchorKey, todayKey) && anchorKey !== todayKey) onDateChange(todayKey);
    onViewChange(next);
  };
  const onKeyDown = (event) => {
    const from = parseDay(event.target.dataset.date);
    if (!from || event.ctrlKey || event.metaKey || event.altKey) return;
    const width = rootRef.current.clientWidth;
    const vertical = !month && width > 0 && width < NARROW2 ? 1 : 7;
    const monday = weekStart(from);
    const targets = {
      ArrowLeft: () => addDays(from, -1),
      ArrowRight: () => addDays(from, 1),
      ArrowUp: () => addDays(from, -vertical),
      ArrowDown: () => addDays(from, vertical),
      Home: () => monday,
      End: () => addDays(monday, 6),
      PageUp: () => month ? shiftMonth(from, -1) : addDays(from, -7),
      PageDown: () => month ? shiftMonth(from, 1) : addDays(from, 7),
      t: today,
      T: today
    };
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectDay == null ? void 0 : onSelectDay(dayKey(from));
    } else if (Object.prototype.hasOwnProperty.call(targets, event.key)) {
      event.preventDefault();
      moveTo(targets[event.key]());
    }
  };
  const last = days[days.length - 1];
  const title = month ? `${capitalize2(MONTH_NAMES[anchor.m - 1])} de ${anchor.y}` : `${pad(first.d)}/${pad(first.m)} al ${pad(last.d)}/${pad(last.m)}/${last.y}`;
  const unit = month ? "Mes" : "Semana";
  const weeks = Array.from({ length: days.length / 7 }, (_, i) => days.slice(i * 7, i * 7 + 7));
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...rest,
      ref: rootRef,
      className: _chunkBD3QLCOTcjs.cx.call(void 0, "@container flex min-w-0 flex-col gap-3 font-deva text-deva-ink", _chunkBD3QLCOTcjs.chartVars, className),
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SegmentedControl, { label: "Vista", value: view, options: VIEWS, onChange: changeView }),
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.IconButton, { size: "sm", label: `${unit} anterior`, icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronLeftIcon, {}), onClick: () => step(-1) }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Button, { size: "sm", variant: "quiet", onClick: () => goTo(dayKey(today())), children: "Hoy" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.IconButton, { size: "sm", label: `${unit} siguiente`, icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ChevronRightIcon, {}), onClick: () => step(1) })
          ] }),
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "h2", { id: titleId, "aria-live": "polite", className: "text-lg font-semibold tracking-[-0.01em] tabular-nums", children: title }),
          headerActions && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "ml-auto flex flex-wrap items-center gap-2", children: headerActions })
        ] }),
        onActiveCategoriesChange ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _chunkBD3QLCOTcjs.ToggleGroup,
          {
            label: "Categor\xEDas",
            hideLabel: true,
            size: "sm",
            value: activeCategories != null ? activeCategories : categories.map((category) => category.id),
            onChange: onActiveCategoriesChange,
            options: categories.map((category) => ({
              value: category.id,
              label: category.label,
              adornment: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CategorySwatch, { category })
            }))
          }
        ) : (
          // Sin viñetas Safari deja de anunciarla como lista.
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { role: "list", "aria-label": "Categor\xEDas", className: "m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-sm", children: categories.map((category) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CategorySwatch, { category }),
            category.label
          ] }, category.id)) })
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "status", className: "sr-only", children: loading ? "Cargando\u2026" : "" }),
        error ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          _chunkBD3QLCOTcjs.Alert,
          {
            action: onRetry && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.Button, { size: "sm", variant: "outline", tone: "danger", onClick: onRetry, children: "Reintentar" }),
            children: error
          }
        ) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "div",
          {
            role: "grid",
            "aria-labelledby": titleId,
            "aria-busy": loading || void 0,
            onKeyDown,
            className: _chunkBD3QLCOTcjs.cx.call(void 0, 
              "flex min-w-0 flex-col gap-px overflow-hidden rounded-deva border border-deva-line bg-deva-line",
              "transition-opacity duration-150 ease-out motion-reduce:transition-none",
              loading && "opacity-50"
            ),
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { role: "row", className: _chunkBD3QLCOTcjs.cx.call(void 0, "grid-cols-7 gap-px", month ? "grid" : "hidden @min-[640px]:grid"), children: WEEKDAY_NAMES.map((name) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "div",
                {
                  role: "columnheader",
                  "aria-label": name,
                  className: "bg-deva-surface py-1.5 text-center text-xs font-semibold text-deva-ink-soft",
                  children: capitalize2(name.slice(0, 3))
                },
                name
              )) }),
              weeks.map((week) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "div",
                {
                  role: "row",
                  className: _chunkBD3QLCOTcjs.cx.call(void 0, "grid gap-px", month ? "grid-cols-7" : "grid-cols-1 @min-[640px]:grid-cols-7"),
                  children: week.map((day) => {
                    var _a2;
                    const key = dayKey(day);
                    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                      CalendarDay,
                      {
                        day,
                        date: key,
                        view,
                        events: (_a2 = byDay.get(key)) != null ? _a2 : [],
                        categories: byId,
                        outside: month && day.m !== anchor.m,
                        isToday: key === todayKey,
                        selected: key === selectedDay,
                        tabStop: key === tabDay,
                        maxPerDay,
                        collapse,
                        renderEvent,
                        onSelect: () => onSelectDay == null ? void 0 : onSelectDay(key),
                        onFocus: () => setCursor(key)
                      },
                      key
                    );
                  })
                },
                dayKey(week[0])
              ))
            ]
          }
        )
      ]
    }
  );
}

// src/ui/components/EventList.tsx

function EventList({
  events,
  categories,
  label = "Eventos del d\xEDa",
  renderActions,
  emptyTitle = "No hay nada cargado este d\xEDa",
  emptyDescription,
  emptyAction,
  className,
  ...rest
}) {
  const known = new Set(categories.map((category) => category.id));
  const groups = [
    ...categories.map((category) => ({
      id: category.id,
      label: category.label,
      category,
      events: events.filter((event) => event.category === category.id)
    })),
    { id: "", label: "Otros", category: void 0, events: events.filter((event) => !known.has(event.category)) }
  ].filter((group) => group.events.length > 0);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...rest, className: _chunkBD3QLCOTcjs.cx.call(void 0, "min-w-0 font-deva text-deva-ink", _chunkBD3QLCOTcjs.chartVars, className), children: events.length === 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    _chunkBD3QLCOTcjs.EmptyState,
    {
      size: "sm",
      icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.CalendarIcon, {}),
      title: emptyTitle,
      description: emptyDescription,
      action: emptyAction
    }
  ) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, List, { label, children: groups.map((group) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ListGroup, { label: group.label, children: group.events.map((event) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    ListItem,
    {
      start: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CategorySwatch, { category: group.category }),
      primary: event.title,
      secondary: (event.detail || event.pending) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
        event.detail && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block", children: event.detail }),
        event.pending && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex items-center gap-1 font-semibold text-deva-warn", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.ClockIcon, { className: "size-3.5 shrink-0" }),
          "Pendiente de aprobar"
        ] })
      ] }),
      actions: renderActions == null ? void 0 : renderActions(event)
    },
    event.id
  )) }, group.id)) }) });
}

// src/ui/components/BarList.tsx


var defaultFormat = (value) => _chunkDBJIDNIYcjs.formatLocaleNumber.call(void 0, value, { decimals: 2 });
function BarList({
  label,
  items,
  format = defaultFormat,
  max,
  limit,
  color = "blue",
  onSelect,
  empty: empty2 = "No hay datos para mostrar",
  className,
  ...rest
}) {
  const [all, setAll] = _react.useState.call(void 0, false);
  const top = max != null ? max : Math.max(0, ...items.map((item) => item.value));
  const extra = limit === void 0 ? 0 : Math.max(0, items.length - limit);
  const shown = extra && !all ? items.slice(0, limit) : items;
  const row = (item) => {
    const content = /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "min-w-0 text-sm break-words text-deva-ink", children: [
          item.label,
          item.detail && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "block text-xs text-deva-ink-soft", children: item.detail })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "shrink-0 text-sm font-semibold text-deva-ink tabular-nums", children: format(item.value) })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: "mt-1 block h-2", children: item.value > 0 && top > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "span",
        {
          "data-bar": "",
          style: { width: `${Math.min(100, item.value / top * 100)}%` },
          className: _chunkBD3QLCOTcjs.cx.call(void 0, "block h-full min-w-0.5 rounded-r", _chunkBD3QLCOTcjs.CATEGORY_SOLID[color])
        }
      ) })
    ] });
    const box = "block w-full rounded-deva px-2 py-1.5 text-left";
    const pressable = _chunkBD3QLCOTcjs.cx.call(void 0, box, "cursor-pointer hover:bg-deva-surface-2", _chunkBD3QLCOTcjs.pressableClasses.call(void 0, false));
    if (item.href !== void 0) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { href: item.href, onClick: onSelect && (() => onSelect(item)), className: pressable, children: content });
    }
    if (onSelect) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", onClick: () => onSelect(item), className: pressable, children: content });
    }
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: box, children: content });
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...rest, className: _chunkBD3QLCOTcjs.cx.call(void 0, _chunkBD3QLCOTcjs.chartVars, "font-deva", className), children: [
    items.length === 0 ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkBD3QLCOTcjs.EmptyState, { size: "sm", title: empty2, headingLevel: 6 }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { "aria-label": label, className: "flex flex-col gap-1", children: shown.map((item) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: row(item) }, item.id)) }),
    extra > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _chunkBD3QLCOTcjs.Button,
      {
        variant: "quiet",
        tone: "action",
        size: "sm",
        className: "mt-1",
        "aria-expanded": all,
        onClick: () => setAll(!all),
        children: all ? "Ver menos" : extra === 1 ? "Ver el restante" : `Ver los ${extra} restantes`
      }
    )
  ] });
}

































































































































































exports.Accordion = Accordion; exports.AccordionGroup = AccordionGroup; exports.Alert = _chunkBD3QLCOTcjs.Alert; exports.AppShell = AppShell; exports.ArrowLeftIcon = _chunkBD3QLCOTcjs.ArrowLeftIcon; exports.AuthLayout = AuthLayout; exports.Avatar = Avatar; exports.Badge = Badge; exports.Banner = Banner; exports.BarList = BarList; exports.BellIcon = _chunkBD3QLCOTcjs.BellIcon; exports.BiochemistAutocomplete = BiochemistAutocomplete; exports.BrandLockup = BrandLockup; exports.Button = _chunkBD3QLCOTcjs.Button; exports.CATEGORY_BORDER = _chunkBD3QLCOTcjs.CATEGORY_BORDER; exports.CATEGORY_SOFT = _chunkBD3QLCOTcjs.CATEGORY_SOFT; exports.CATEGORY_SOLID = _chunkBD3QLCOTcjs.CATEGORY_SOLID; exports.CATEGORY_TONES = _chunkBD3QLCOTcjs.CATEGORY_TONES; exports.Calendar = Calendar; exports.CalendarIcon = _chunkBD3QLCOTcjs.CalendarIcon; exports.Card = _chunkBD3QLCOTcjs.Card; exports.CardContent = _chunkBD3QLCOTcjs.CardContent; exports.CardFooter = _chunkBD3QLCOTcjs.CardFooter; exports.CardHeader = _chunkBD3QLCOTcjs.CardHeader; exports.Cell = _chunkBD3QLCOTcjs.Cell; exports.ChartCard = _chunkBD3QLCOTcjs.ChartCard; exports.CheckCircleIcon = _chunkBD3QLCOTcjs.CheckCircleIcon; exports.CheckIcon = _chunkBD3QLCOTcjs.CheckIcon; exports.Checkbox = _chunkBD3QLCOTcjs.Checkbox; exports.ChevronDownIcon = _chunkBD3QLCOTcjs.ChevronDownIcon; exports.ChevronLeftIcon = _chunkBD3QLCOTcjs.ChevronLeftIcon; exports.ChevronRightIcon = _chunkBD3QLCOTcjs.ChevronRightIcon; exports.ChevronUpIcon = _chunkBD3QLCOTcjs.ChevronUpIcon; exports.ClockIcon = _chunkBD3QLCOTcjs.ClockIcon; exports.CloseIcon = _chunkBD3QLCOTcjs.CloseIcon; exports.ColorModeSwitch = ColorModeSwitch; exports.Combobox = Combobox; exports.ConfirmDialog = ConfirmDialog; exports.ContextMenu = ContextMenu; exports.CounterBadge = CounterBadge; exports.DataTable = _chunkBD3QLCOTcjs.DataTable; exports.DatePicker = DatePicker; exports.DateRangeField = DateRangeField; exports.DetailDrawer = DetailDrawer; exports.DetailHeader = DetailHeader; exports.DetailList = DetailList; exports.DetailSection = DetailSection; exports.DevaLoader = DevaLoader; exports.DiagnosisAutocomplete = DiagnosisAutocomplete; exports.Dialog = Dialog; exports.Divider = Divider; exports.DoctorAutocomplete = DoctorAutocomplete; exports.DownloadIcon = _chunkBD3QLCOTcjs.DownloadIcon; exports.EditIcon = _chunkBD3QLCOTcjs.EditIcon; exports.EditableCell = EditableCell; exports.EmptyState = _chunkBD3QLCOTcjs.EmptyState; exports.ErrorIcon = _chunkBD3QLCOTcjs.ErrorIcon; exports.ErrorState = _chunkBD3QLCOTcjs.ErrorState; exports.EventCalendar = EventCalendar; exports.EventList = EventList; exports.EyeIcon = _chunkBD3QLCOTcjs.EyeIcon; exports.FieldGroup = _chunkBD3QLCOTcjs.FieldGroup; exports.FileDropzone = FileDropzone; exports.FilterBar = FilterBar; exports.FilterIcon = _chunkBD3QLCOTcjs.FilterIcon; exports.FilterToolbar = FilterToolbar; exports.FirstPageIcon = _chunkBD3QLCOTcjs.FirstPageIcon; exports.IconButton = _chunkBD3QLCOTcjs.IconButton; exports.InfoIcon = _chunkBD3QLCOTcjs.InfoIcon; exports.InsuranceAutocomplete = InsuranceAutocomplete; exports.InsuranceMultiAutocomplete = InsuranceMultiAutocomplete; exports.Kbd = Kbd; exports.LastPageIcon = _chunkBD3QLCOTcjs.LastPageIcon; exports.List = List; exports.ListGroup = ListGroup; exports.ListItem = ListItem; exports.ListPage = ListPage; exports.LoadingOverlay = LoadingOverlay; exports.LockIcon = _chunkBD3QLCOTcjs.LockIcon; exports.LoginForm = LoginForm; exports.Menu = Menu; exports.MenuIcon = _chunkBD3QLCOTcjs.MenuIcon; exports.MinusIcon = _chunkBD3QLCOTcjs.MinusIcon; exports.MobileNav = MobileNav; exports.MoneyField = MoneyField; exports.MonthField = MonthField; exports.MonthRangeField = MonthRangeField; exports.MoreIcon = _chunkBD3QLCOTcjs.MoreIcon; exports.MultiCombobox = MultiCombobox; exports.NavTabs = NavTabs; exports.NumberField = NumberField; exports.PageHeader = PageHeader; exports.Pagination = _chunkBD3QLCOTcjs.Pagination; exports.PasswordField = PasswordField; exports.PasswordInput = PasswordInput; exports.PatientDniAutocomplete = PatientDniAutocomplete; exports.PlusIcon = _chunkBD3QLCOTcjs.PlusIcon; exports.Popover = Popover; exports.PrintIcon = _chunkBD3QLCOTcjs.PrintIcon; exports.ProgressBar = ProgressBar; exports.RadioGroup = RadioGroup; exports.RefreshIcon = _chunkBD3QLCOTcjs.RefreshIcon; exports.RowActions = RowActions; exports.SearchField = SearchField; exports.SearchIcon = _chunkBD3QLCOTcjs.SearchIcon; exports.Section = Section; exports.SegmentedControl = SegmentedControl; exports.Select = _chunkBD3QLCOTcjs.Select; exports.SettingsCard = SettingsCard; exports.Sheet = Sheet; exports.SideNav = SideNav; exports.Skeleton = _chunkBD3QLCOTcjs.Skeleton; exports.SkeletonGroup = _chunkBD3QLCOTcjs.SkeletonGroup; exports.SkeletonText = _chunkBD3QLCOTcjs.SkeletonText; exports.Spinner = _chunkBD3QLCOTcjs.Spinner; exports.SplitButton = SplitButton; exports.StatCard = StatCard; exports.StatGrid = StatGrid; exports.StatusDot = StatusDot; exports.Stepper = Stepper; exports.StudyAutocomplete = StudyAutocomplete; exports.StudyMultiAutocomplete = StudyMultiAutocomplete; exports.Switch = Switch; exports.TabPanel = TabPanel; exports.Tabs = Tabs; exports.TextField = TextField; exports.Textarea = Textarea; exports.TimeField = TimeField; exports.TimeRangeField = TimeRangeField; exports.Tip = Tip; exports.ToastProvider = ToastProvider; exports.ToggleButton = _chunkBD3QLCOTcjs.ToggleButton; exports.ToggleGroup = _chunkBD3QLCOTcjs.ToggleGroup; exports.Tooltip = _chunkBD3QLCOTcjs.Tooltip; exports.TopBar = TopBar; exports.TopBarButton = TopBarButton; exports.TrashIcon = _chunkBD3QLCOTcjs.TrashIcon; exports.UploadIcon = _chunkBD3QLCOTcjs.UploadIcon; exports.UserBadge = UserBadge; exports.UserIcon = _chunkBD3QLCOTcjs.UserIcon; exports.Variation = Variation; exports.WarnIcon = _chunkBD3QLCOTcjs.WarnIcon; exports.WorksheetAutocomplete = WorksheetAutocomplete; exports.WorksheetMultiAutocomplete = WorksheetMultiAutocomplete; exports.buttonClasses = _chunkBD3QLCOTcjs.buttonClasses; exports.chartColor = _chunkBD3QLCOTcjs.chartColor; exports.chartVars = _chunkBD3QLCOTcjs.chartVars; exports.dateError = dateError; exports.dateRangeError = dateRangeError; exports.eventsOnDay = eventsOnDay; exports.formatLocaleNumber = _chunkDBJIDNIYcjs.formatLocaleNumber; exports.monthError = monthError; exports.monthRangeError = monthRangeError; exports.parseLocaleNumber = _chunkDBJIDNIYcjs.parseLocaleNumber; exports.timeError = timeError; exports.timeRangeInfo = timeRangeInfo; exports.useComboboxText = useComboboxText; exports.usePopover = usePopover; exports.useToast = useToast; exports.userLabel = userLabel;
