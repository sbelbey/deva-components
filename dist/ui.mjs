import {
  createExactCodeKeyDown,
  entityId,
  findExactCodeMatch,
  isDniScan,
  normalizeDiagnosisCode,
  parseDniScan,
  useBiochemistSearch,
  useDiagnosisSearch,
  useDoctorSearch,
  useInsuranceSearch,
  usePatientSearch,
  useStudySearch,
  useWorksheetSearch
} from "./chunk-3YQ7S72T.mjs";

// src/ui/primitives/cx.ts
function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

// src/ui/primitives/Alert.tsx
import { jsx } from "react/jsx-runtime";
var tones = {
  error: "bg-deva-danger-bg text-deva-danger",
  warn: "bg-deva-warn-bg text-deva-warn",
  ok: "bg-deva-ok-bg text-deva-ok"
};
function Alert({ tone = "error", children, className }) {
  return /* @__PURE__ */ jsx("p", { role: tone === "error" ? "alert" : "status", className: cx("rounded-deva px-4 py-3 text-sm", tones[tone], className), children });
}

// src/ui/primitives/Button.tsx
import { forwardRef } from "react";

// src/ui/primitives/Spinner.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function Spinner({ label = "Cargando", className }) {
  return /* @__PURE__ */ jsxs("svg", { role: "img", "aria-label": label, viewBox: "0 0 24 24", fill: "none", className: cx("size-5 animate-spin", className), children: [
    /* @__PURE__ */ jsx2("circle", { cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeOpacity: "0.25", strokeWidth: "3" }),
    /* @__PURE__ */ jsx2("path", { d: "M21 12a9 9 0 00-9-9", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] });
}

// src/ui/primitives/Button.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var variants = {
  solid: "bg-deva-action font-bold text-deva-on-action hover:brightness-110",
  quiet: "font-semibold text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink"
};
var Button = forwardRef(function Button2({
  variant = "solid",
  tone = "default",
  loading = false,
  loadingLabel = "Cargando",
  fullWidth = false,
  disabled,
  className,
  type = "button",
  children,
  ...props
}, ref) {
  return /* @__PURE__ */ jsx3(
    "button",
    {
      ref,
      type,
      disabled: disabled || loading,
      "aria-busy": loading || void 0,
      className: cx(
        "inline-flex h-12 items-center justify-center rounded-deva px-5 text-base transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-deva-brand disabled:opacity-60",
        variant === "solid" && tone === "danger" ? "bg-deva-danger font-bold text-deva-surface hover:brightness-110" : variants[variant],
        fullWidth && "w-full",
        className
      ),
      ...props,
      children: loading ? /* @__PURE__ */ jsx3(Spinner, { label: loadingLabel }) : children
    }
  );
});

// src/ui/primitives/ColorModeSwitch.tsx
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
function Sun() {
  return /* @__PURE__ */ jsxs2("svg", { viewBox: "0 0 24 24", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx4("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ jsx4("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
  ] });
}
function Moon() {
  return /* @__PURE__ */ jsx4("svg", { viewBox: "0 0 24 24", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, children: /* @__PURE__ */ jsx4("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" }) });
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
  return /* @__PURE__ */ jsxs2(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": dark,
      disabled,
      title: hideLabel ? dark ? "Modo claro" : "Modo oscuro" : void 0,
      onClick: () => onChange(dark ? "light" : "dark"),
      className: cx(
        "inline-flex items-center gap-2 rounded-full text-sm font-medium text-deva-ink-soft transition-colors hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action disabled:opacity-50",
        className
      ),
      children: [
        /* @__PURE__ */ jsx4(
          "span",
          {
            className: cx(
              "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-deva-line transition-colors duration-200",
              dark ? "bg-deva-chip-bg" : "bg-deva-surface-2"
            ),
            children: /* @__PURE__ */ jsx4(
              "span",
              {
                className: cx(
                  "absolute left-0.5 flex size-6 items-center justify-center rounded-full shadow-deva-sm transition-transform duration-200 ease-out motion-reduce:transition-none",
                  dark ? "translate-x-5 bg-deva-action text-deva-on-action" : "translate-x-0 bg-deva-surface text-deva-warn"
                ),
                children: dark ? /* @__PURE__ */ jsx4(Moon, {}) : /* @__PURE__ */ jsx4(Sun, {})
              }
            )
          }
        ),
        /* @__PURE__ */ jsx4("span", { className: cx(hideLabel && "sr-only"), children: label })
      ]
    }
  );
}

// src/ui/primitives/icons.tsx
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
function Icon({ children, ...props }) {
  return /* @__PURE__ */ jsx5(
    "svg",
    {
      viewBox: "0 0 24 24",
      className: "size-5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      ...props,
      children
    }
  );
}
function EyeIcon({ off, ...props }) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" }),
    /* @__PURE__ */ jsx5("circle", { cx: "12", cy: "12", r: "3" }),
    off && /* @__PURE__ */ jsx5("path", { d: "M3 3l18 18" })
  ] });
}
function UserIcon(props) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("circle", { cx: "12", cy: "8", r: "4" }),
    /* @__PURE__ */ jsx5("path", { d: "M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" })
  ] });
}
function LockIcon(props) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }),
    /* @__PURE__ */ jsx5("path", { d: "M8 11V7a4 4 0 018 0v4" })
  ] });
}
function SearchIcon(props) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("circle", { cx: "11", cy: "11", r: "7" }),
    /* @__PURE__ */ jsx5("path", { d: "M20 20l-3.5-3.5" })
  ] });
}
function CloseIcon(props) {
  return /* @__PURE__ */ jsx5(Icon, { ...props, children: /* @__PURE__ */ jsx5("path", { d: "M6 6l12 12M18 6L6 18" }) });
}
function ChevronRightIcon(props) {
  return /* @__PURE__ */ jsx5(Icon, { ...props, children: /* @__PURE__ */ jsx5("path", { d: "M9 6l6 6-6 6" }) });
}
function ChevronDownIcon(props) {
  return /* @__PURE__ */ jsx5(Icon, { ...props, children: /* @__PURE__ */ jsx5("path", { d: "M6 9l6 6 6-6" }) });
}
function FilterIcon(props) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("path", { d: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" }),
    /* @__PURE__ */ jsx5("circle", { cx: "16", cy: "6", r: "2" }),
    /* @__PURE__ */ jsx5("circle", { cx: "10", cy: "12", r: "2" }),
    /* @__PURE__ */ jsx5("circle", { cx: "18", cy: "18", r: "2" })
  ] });
}
function UploadIcon(props) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("path", { d: "M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" }),
    /* @__PURE__ */ jsx5("path", { d: "M14 3v5h5M12 17v-6M9.5 13.5L12 11l2.5 2.5" })
  ] });
}
function WarnIcon(props) {
  return /* @__PURE__ */ jsxs3(Icon, { ...props, children: [
    /* @__PURE__ */ jsx5("path", { d: "M12 3l10 18H2z" }),
    /* @__PURE__ */ jsx5("path", { d: "M12 10v5M12 18h0" })
  ] });
}

// src/ui/primitives/FileDropzone.tsx
import { useRef, useState } from "react";
import { Fragment, jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
function FileDropzone({
  label,
  accept,
  extension,
  onFile,
  onReject,
  rejectMessage = "Ese tipo de archivo no se puede leer.",
  busy = false,
  title = "Arrastr\xE1 el archivo ac\xE1",
  hint = /* @__PURE__ */ jsxs4(Fragment, { children: [
    "o ",
    /* @__PURE__ */ jsx6("b", { className: "font-semibold text-deva-ink", children: "elegilo desde tu computadora" })
  ] }),
  busyTitle = "Leyendo el archivo\u2026",
  className
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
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
  return /* @__PURE__ */ jsxs4(Fragment, { children: [
    /* @__PURE__ */ jsx6(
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
    /* @__PURE__ */ jsxs4(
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
        className: cx(
          "flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action disabled:cursor-progress",
          dragging ? "border-deva-action bg-deva-surface-2" : "border-deva-line hover:border-deva-action hover:bg-deva-surface-2",
          className
        ),
        children: [
          busy ? /* @__PURE__ */ jsx6(Spinner, { label: busyTitle, className: "size-9 text-deva-action" }) : /* @__PURE__ */ jsx6("span", { className: "flex size-14 items-center justify-center rounded-full bg-deva-surface-2 text-deva-action", children: /* @__PURE__ */ jsx6(UploadIcon, { className: "size-7" }) }),
          /* @__PURE__ */ jsx6("span", { className: "text-base font-semibold text-deva-ink", children: busy ? busyTitle : title }),
          !busy && /* @__PURE__ */ jsx6("span", { className: "text-sm text-deva-ink-soft", children: hint })
        ]
      }
    )
  ] });
}

// src/ui/primitives/SearchField.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
var SearchField = forwardRef2(function SearchField2({ value, onChange, label, clearLabel = "Borrar b\xFAsqueda", wrapperClassName, className, ...props }, ref) {
  return /* @__PURE__ */ jsxs5("div", { className: cx("relative w-full max-w-[440px]", wrapperClassName), children: [
    /* @__PURE__ */ jsx7(SearchIcon, { className: "pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-deva-ink-soft" }),
    /* @__PURE__ */ jsx7(
      "input",
      {
        ref,
        type: "text",
        role: "searchbox",
        "aria-label": label,
        value,
        onChange: (event) => onChange(event.target.value),
        className: cx(
          "h-11 w-full rounded-[10px] border border-deva-line bg-deva-surface pr-10 pl-10 text-sm text-deva-ink transition-[border-color,box-shadow] duration-150 placeholder:text-deva-ink-soft hover:border-deva-ink-soft/60 focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)] focus:outline-none",
          className
        ),
        ...props
      }
    ),
    value && /* @__PURE__ */ jsx7(
      "button",
      {
        type: "button",
        "aria-label": clearLabel,
        onClick: () => onChange(""),
        className: "absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
        children: /* @__PURE__ */ jsx7(CloseIcon, { className: "size-4" })
      }
    )
  ] });
});

// src/ui/primitives/SegmentedControl.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function SegmentedControl({
  label,
  value,
  options,
  onChange,
  className
}) {
  return /* @__PURE__ */ jsx8(
    "div",
    {
      role: "group",
      "aria-label": label,
      className: cx("inline-flex flex-wrap gap-1 rounded-[10px] bg-deva-surface-2 p-1", className),
      children: options.map((option) => {
        const selected = option.value === value;
        return /* @__PURE__ */ jsx8(
          "button",
          {
            type: "button",
            "aria-pressed": selected,
            onClick: () => {
              if (!selected) onChange(option.value);
            },
            className: cx(
              "rounded-lg px-3 py-1.5 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-deva-action",
              selected ? "bg-deva-surface font-semibold text-deva-ink shadow-deva-sm" : "font-medium text-deva-ink-soft hover:text-deva-ink"
            ),
            children: option.label
          },
          option.value
        );
      })
    }
  );
}

// src/ui/primitives/StatusDot.tsx
import { jsx as jsx9, jsxs as jsxs6 } from "react/jsx-runtime";
var dots = {
  ok: "bg-deva-ok",
  warn: "bg-deva-warn",
  danger: "bg-deva-danger",
  muted: "bg-deva-ink-soft/50"
};
function StatusDot({ tone = "muted", children, className }) {
  return /* @__PURE__ */ jsxs6("span", { className: cx("inline-flex items-center gap-2 text-sm font-medium text-deva-ink", className), children: [
    /* @__PURE__ */ jsx9("span", { "aria-hidden": true, className: cx("size-2 shrink-0 rounded-full", dots[tone]) }),
    children
  ] });
}

// src/ui/primitives/PasswordInput.tsx
import { forwardRef as forwardRef3, useState as useState2 } from "react";
import { jsx as jsx10, jsxs as jsxs7 } from "react/jsx-runtime";
var PasswordInput = forwardRef3(function PasswordInput2({ className, wrapperClassName, showLabel = "Mostrar contrase\xF1a", hideLabel = "Ocultar contrase\xF1a", disabled, ...props }, ref) {
  const [visible, setVisible] = useState2(false);
  return /* @__PURE__ */ jsxs7("div", { className: cx("relative", wrapperClassName), children: [
    /* @__PURE__ */ jsx10(
      "input",
      {
        ref,
        type: visible ? "text" : "password",
        disabled,
        className: cx(
          "w-full rounded-deva border border-deva-line bg-deva-surface py-2 pr-10 pl-3 text-sm text-deva-ink outline-none placeholder:text-deva-ink-soft focus:border-deva-action disabled:opacity-50",
          className
        ),
        ...props
      }
    ),
    /* @__PURE__ */ jsx10(
      "button",
      {
        type: "button",
        disabled,
        tabIndex: -1,
        onClick: () => setVisible((value) => !value),
        "aria-label": visible ? hideLabel : showLabel,
        "aria-pressed": visible,
        className: "absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-deva text-deva-ink-soft hover:text-deva-ink disabled:opacity-50",
        children: /* @__PURE__ */ jsx10(EyeIcon, { off: visible, className: "size-4" })
      }
    )
  ] });
});

// src/ui/primitives/TextField.tsx
import { forwardRef as forwardRef4, useId } from "react";
import { jsx as jsx11, jsxs as jsxs8 } from "react/jsx-runtime";
var helperColors = { default: "text-deva-ink-soft", warn: "text-deva-warn", error: "text-deva-danger" };
var TextField = forwardRef4(function TextField2({
  label,
  startIcon,
  endAdornment,
  helper,
  helperTone = "default",
  wrapperClassName,
  className,
  id,
  compact = false,
  endSize = 1,
  placeholder,
  ...props
}, ref) {
  const autoId = useId();
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const invalid = helperTone === "error";
  return /* @__PURE__ */ jsxs8("div", { className: wrapperClassName, children: [
    /* @__PURE__ */ jsxs8("div", { className: "relative", children: [
      startIcon && /* @__PURE__ */ jsx11("span", { className: "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft", children: startIcon }),
      /* @__PURE__ */ jsx11(
        "input",
        {
          ref,
          id: inputId,
          placeholder: compact ? placeholder : " ",
          "aria-invalid": invalid || void 0,
          "aria-describedby": helper ? helperId : void 0,
          className: cx(
            "peer w-full rounded-deva border bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none disabled:opacity-60",
            compact ? "h-10 text-sm placeholder:text-deva-ink-soft" : "h-14 text-base",
            startIcon ? compact ? "pl-10" : "pl-11" : "pl-3.5",
            endAdornment ? endSize === 2 ? "pr-[5.25rem]" : "pr-12" : "pr-3.5",
            invalid ? "border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]",
            className
          ),
          ...props
        }
      ),
      /* @__PURE__ */ jsx11(
        "label",
        {
          htmlFor: inputId,
          className: cx(
            compact ? "sr-only" : [
              "pointer-events-none absolute top-1/2 -translate-y-1/2 bg-deva-surface px-1 text-base text-deva-ink-soft transition-all duration-150",
              startIcon ? "left-11" : "left-3.5",
              "peer-focus:top-0 peer-focus:left-3 peer-focus:text-xs peer-focus:text-deva-action",
              "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:text-xs"
            ].join(" ")
          ),
          children: label
        }
      ),
      endAdornment && /* @__PURE__ */ jsx11("span", { className: "absolute top-1/2 right-2 -translate-y-1/2", children: endAdornment })
    ] }),
    helper && /* @__PURE__ */ jsx11("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", helperColors[helperTone]), children: helper })
  ] });
});

// src/ui/primitives/Tip.tsx
import { useId as useId2, useState as useState3 } from "react";
import { Fragment as Fragment2, jsx as jsx12, jsxs as jsxs9 } from "react/jsx-runtime";
function Tip({ content, children, className }) {
  const id = useId2();
  const [pinned, setPinned] = useState3(false);
  if (!content) return /* @__PURE__ */ jsx12(Fragment2, { children });
  return /* @__PURE__ */ jsxs9("span", { className: cx("group relative inline-flex", className), onMouseLeave: () => setPinned(false), children: [
    /* @__PURE__ */ jsx12(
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
    /* @__PURE__ */ jsx12(
      "span",
      {
        id,
        role: "tooltip",
        className: cx(
          "pointer-events-none absolute bottom-full left-0 z-20 mb-1.5 w-max max-w-64 rounded-deva border border-deva-line bg-deva-surface px-3 py-2 text-xs leading-relaxed font-normal whitespace-pre-line text-deva-ink shadow-deva-sm group-focus-within:block group-hover:block",
          pinned ? "block" : "hidden"
        ),
        children: content
      }
    )
  ] });
}

// src/ui/components/AuthLayout.tsx
import { jsx as jsx13, jsxs as jsxs10 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs10("div", { className: "flex min-h-screen bg-deva-bg font-deva", children: [
    /* @__PURE__ */ jsxs10(
      "aside",
      {
        className: "relative hidden min-w-0 flex-1 items-center justify-center overflow-hidden md:flex",
        style: { backgroundImage: BRAND_GRADIENT },
        children: [
          /* @__PURE__ */ jsx13("div", { "aria-hidden": true, className: "absolute inset-0 hidden bg-[rgba(10,20,40,0.35)] [[data-theme=dark]_&]:block" }),
          /* @__PURE__ */ jsxs10("div", { className: "relative flex flex-col items-center gap-5 px-10 text-center", children: [
            brand,
            tagline && /* @__PURE__ */ jsx13("p", { className: "max-w-xs text-sm font-medium text-white/90", children: tagline })
          ] }),
          panelFooter && /* @__PURE__ */ jsx13("span", { className: "absolute inset-x-0 bottom-8 text-center text-xs font-medium text-white/85", children: panelFooter })
        ]
      }
    ),
    /* @__PURE__ */ jsxs10("main", { className: "relative flex w-full shrink-0 items-center justify-center overflow-y-auto px-6 py-16 sm:px-10 md:w-[45%]", children: [
      topRight && /* @__PURE__ */ jsx13("div", { className: "absolute top-5 right-6", children: topRight }),
      /* @__PURE__ */ jsxs10("div", { className: cx("w-full", wide ? "max-w-[640px]" : "max-w-[400px]"), children: [
        mobileBrand && /* @__PURE__ */ jsx13("div", { className: "mb-8 text-deva-ink-soft md:hidden", children: mobileBrand }),
        /* @__PURE__ */ jsx13("h1", { className: "text-[2rem] font-bold tracking-[-0.02em] text-deva-ink", children: title }),
        subtitle && /* @__PURE__ */ jsx13("p", { className: "mt-1 text-sm text-deva-ink-soft", children: subtitle }),
        /* @__PURE__ */ jsx13("div", { className: "mt-8", children })
      ] })
    ] })
  ] });
}

// src/ui/components/BrandLockup.tsx
import { jsx as jsx14, jsxs as jsxs11 } from "react/jsx-runtime";
function BrandLockup({
  product,
  tone,
  logos,
  stacked = false,
  className,
  logoClassName = "h-7",
  textClassName = "text-lg"
}) {
  return /* @__PURE__ */ jsxs11(
    "span",
    {
      className: cx("inline-flex shrink-0", stacked ? "flex-col items-end gap-3" : "items-center gap-3", className),
      children: [
        /* @__PURE__ */ jsx14("img", { src: tone === "white" ? logos.white : logos.blue, alt: "DEVA", className: logoClassName }),
        product && !stacked && /* @__PURE__ */ jsx14("span", { "aria-hidden": true, className: "h-6 w-px bg-current opacity-55" }),
        product && /* @__PURE__ */ jsx14("span", { className: cx("leading-none font-semibold tracking-[-0.01em]", textClassName), children: product })
      ]
    }
  );
}

// src/ui/components/DataTable.tsx
import { Fragment as Fragment3, jsx as jsx15, jsxs as jsxs12 } from "react/jsx-runtime";
function Cell({ primary, secondary }) {
  return /* @__PURE__ */ jsxs12(Fragment3, { children: [
    /* @__PURE__ */ jsx15("div", { className: "text-sm font-semibold text-deva-ink", children: primary }),
    secondary && /* @__PURE__ */ jsx15("div", { className: "text-xs text-deva-ink-soft", children: secondary })
  ] });
}
function DataTable({
  columns,
  rows,
  rowKey,
  onRowClick,
  empty,
  loading = false,
  footer,
  label
}) {
  const span = columns.length + (onRowClick ? 1 : 0);
  return /* @__PURE__ */ jsxs12("div", { className: "relative overflow-hidden rounded-xl border border-deva-line bg-deva-surface", children: [
    /* @__PURE__ */ jsx15("div", { className: "absolute inset-x-0 top-0 h-0.5 overflow-hidden", children: loading && /* @__PURE__ */ jsx15("div", { className: "h-full w-1/3 animate-pulse bg-deva-action" }) }),
    /* @__PURE__ */ jsx15("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs12("table", { "aria-label": label, className: "w-full min-w-[760px] border-collapse text-left", children: [
      /* @__PURE__ */ jsx15("thead", { children: /* @__PURE__ */ jsxs12("tr", { className: "border-b border-deva-line", children: [
        columns.map((column) => /* @__PURE__ */ jsx15(
          "th",
          {
            scope: "col",
            className: cx("px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-deva-ink-soft", column.className),
            children: column.header
          },
          column.key
        )),
        onRowClick && /* @__PURE__ */ jsx15("th", { "aria-hidden": true, className: "w-12" })
      ] }) }),
      /* @__PURE__ */ jsxs12("tbody", { children: [
        rows.map((row) => /* @__PURE__ */ jsxs12(
          "tr",
          {
            tabIndex: onRowClick ? 0 : void 0,
            onClick: onRowClick ? () => onRowClick(row) : void 0,
            onKeyDown: onRowClick ? (event) => {
              if (event.key === "Enter") onRowClick(row);
            } : void 0,
            className: cx(
              "border-b border-deva-line last:border-b-0",
              onRowClick && "cursor-pointer hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action"
            ),
            children: [
              columns.map((column) => /* @__PURE__ */ jsx15("td", { className: cx("px-4 py-3 align-top", column.className), children: column.cell(row) }, column.key)),
              onRowClick && /* @__PURE__ */ jsx15("td", { className: "pr-3 text-deva-ink-soft/60", children: /* @__PURE__ */ jsx15(ChevronRightIcon, { className: "size-4" }) })
            ]
          },
          rowKey(row)
        )),
        rows.length === 0 && !loading && /* @__PURE__ */ jsx15("tr", { children: /* @__PURE__ */ jsx15("td", { colSpan: span, className: "px-4 py-12 text-center", children: empty != null ? empty : /* @__PURE__ */ jsx15("p", { className: "text-base font-semibold text-deva-ink", children: "No hay resultados" }) }) })
      ] })
    ] }) }),
    footer && /* @__PURE__ */ jsx15("div", { className: "border-t border-deva-line px-4 py-2.5 text-sm text-deva-ink-soft", children: footer })
  ] });
}

// src/ui/components/FilterToolbar.tsx
import { useId as useId3, useState as useState4 } from "react";
import { jsx as jsx16, jsxs as jsxs13 } from "react/jsx-runtime";
function FilterToolbar({
  search,
  primaryFilter,
  moreFilters,
  activeMoreFilters = 0,
  onClearMoreFilters,
  filtersLabel = "Filtros",
  clearLabel = "Limpiar filtros"
}) {
  const [open, setOpen] = useState4(false);
  const panelId = useId3();
  return /* @__PURE__ */ jsxs13("div", { className: "mb-4", children: [
    /* @__PURE__ */ jsxs13("div", { className: "flex flex-wrap items-center gap-3", children: [
      search,
      primaryFilter,
      moreFilters && /* @__PURE__ */ jsxs13(
        "button",
        {
          type: "button",
          "aria-expanded": open,
          "aria-controls": panelId,
          "aria-label": activeMoreFilters > 0 ? `${filtersLabel} (${activeMoreFilters} en uso)` : filtersLabel,
          onClick: () => setOpen((current) => !current),
          className: "ml-auto inline-flex h-10 items-center gap-2 rounded-deva px-3 text-sm font-medium text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
          children: [
            /* @__PURE__ */ jsxs13("span", { className: "relative", children: [
              /* @__PURE__ */ jsx16(FilterIcon, { className: "size-5" }),
              activeMoreFilters > 0 && /* @__PURE__ */ jsx16(
                "span",
                {
                  "aria-hidden": true,
                  className: "absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-deva-action text-[10px] font-bold text-deva-on-action",
                  children: activeMoreFilters
                }
              )
            ] }),
            filtersLabel,
            /* @__PURE__ */ jsx16(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", open && "rotate-180") })
          ]
        }
      )
    ] }),
    moreFilters && open && /* @__PURE__ */ jsxs13(
      "div",
      {
        id: panelId,
        className: "mt-3 flex flex-wrap items-center gap-3 rounded-[10px] border border-deva-line bg-deva-surface p-4",
        children: [
          moreFilters,
          activeMoreFilters > 0 && onClearMoreFilters && /* @__PURE__ */ jsx16(
            "button",
            {
              type: "button",
              onClick: onClearMoreFilters,
              className: "h-9 rounded-deva px-3 text-sm font-medium text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
              children: clearLabel
            }
          )
        ]
      }
    )
  ] });
}

// src/ui/components/ListPage.tsx
import { jsx as jsx17, jsxs as jsxs14 } from "react/jsx-runtime";
function ListPage({ title, subtitle, actions, children }) {
  return /* @__PURE__ */ jsxs14("div", { className: "min-h-full bg-deva-bg px-4 py-4 font-deva text-deva-ink md:px-8 md:py-8", children: [
    /* @__PURE__ */ jsxs14("header", { className: "mb-6 flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ jsxs14("div", { children: [
        /* @__PURE__ */ jsx17("h1", { className: "text-[1.75rem] leading-tight font-bold tracking-[-0.02em]", children: title }),
        subtitle && /* @__PURE__ */ jsx17("p", { className: "mt-1 text-sm text-deva-ink-soft", children: subtitle })
      ] }),
      actions
    ] }),
    children
  ] });
}

// src/ui/components/LoginForm.tsx
import { useRef as useRef2, useState as useState6 } from "react";

// src/ui/components/PasswordField.tsx
import { forwardRef as forwardRef5, useState as useState5 } from "react";
import { jsx as jsx18 } from "react/jsx-runtime";
var PasswordField = forwardRef5(function PasswordField2({
  showLabel = "Mostrar contrase\xF1a",
  hideLabel = "Ocultar contrase\xF1a",
  capsLockMessage = "Bloq May\xFAs est\xE1 activado",
  helper,
  helperTone,
  startIcon = /* @__PURE__ */ jsx18(LockIcon, {}),
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}, ref) {
  const [visible, setVisible] = useState5(false);
  const [capsLock, setCapsLock] = useState5(false);
  const detect = (event) => setCapsLock(event.getModifierState("CapsLock"));
  const showCaps = capsLock && !(helper && helperTone === "error");
  return /* @__PURE__ */ jsx18(
    TextField,
    {
      ref,
      type: visible ? "text" : "password",
      startIcon,
      helper: showCaps ? capsLockMessage : helper,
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
      endAdornment: /* @__PURE__ */ jsx18(
        "button",
        {
          type: "button",
          tabIndex: -1,
          disabled: props.disabled,
          onClick: () => setVisible((value) => !value),
          "aria-label": visible ? hideLabel : showLabel,
          "aria-pressed": visible,
          className: "flex size-9 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 disabled:opacity-50",
          children: /* @__PURE__ */ jsx18(EyeIcon, { off: visible })
        }
      ),
      ...props
    }
  );
});

// src/ui/components/LoginForm.tsx
import { jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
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
  const [username, setUsername] = useState6("");
  const [password, setPassword] = useState6("");
  const [submitting, setSubmitting] = useState6(false);
  const [localError, setLocalError] = useState6(null);
  const inFlight = useRef2(false);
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
  return /* @__PURE__ */ jsxs15("form", { onSubmit: handleSubmit, noValidate: true, className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ jsx19(
      TextField,
      {
        label: usernameLabel,
        startIcon: /* @__PURE__ */ jsx19(UserIcon, {}),
        value: username,
        onChange: (event) => setUsername(event.target.value),
        autoComplete: "username",
        autoCapitalize: "none",
        spellCheck: false,
        autoFocus: true
      }
    ),
    /* @__PURE__ */ jsxs15("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx19(
        PasswordField,
        {
          label: passwordLabel,
          value: password,
          onChange: (event) => setPassword(event.target.value),
          autoComplete: "current-password"
        }
      ),
      forgotPassword && /* @__PURE__ */ jsx19("div", { className: "text-right text-xs", children: forgotPassword }),
      passwordHint && /* @__PURE__ */ jsx19("p", { className: "ml-3.5 text-xs text-deva-ink-soft", children: passwordHint })
    ] }),
    shownError && /* @__PURE__ */ jsx19(Alert, { children: shownError }),
    /* @__PURE__ */ jsx19(Button, { type: "submit", fullWidth: true, loading: loading != null ? loading : submitting, loadingLabel, children: submitLabel }),
    footer
  ] });
}

// src/ui/autocomplete/Combobox.tsx
import {
  useCallback,
  useEffect,
  useId as useId4,
  useRef as useRef3,
  useState as useState8
} from "react";
import { createPortal } from "react-dom";

// src/ui/primitives/useAnchorRect.ts
import { useLayoutEffect, useState as useState7 } from "react";
function useAnchorRect(open, anchor) {
  const [rect, setRect] = useState7(null);
  useLayoutEffect(() => {
    if (!open) return void 0;
    const update = () => {
      var _a, _b;
      return setRect((_b = (_a = anchor.current) == null ? void 0 : _a.getBoundingClientRect()) != null ? _b : null);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchor]);
  return rect;
}

// src/ui/autocomplete/Combobox.tsx
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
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
  const autoId = useId4();
  const baseId = id != null ? id : autoId;
  const listId = `${baseId}-listbox`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const innerRef = useRef3(null);
  const anchorRef = useRef3(null);
  const listRef = useRef3(null);
  const firstFocus = useRef3(true);
  const setRefs = useCallback(
    (node) => {
      innerRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) inputRef.current = node;
    },
    [inputRef]
  );
  const [open, setOpen] = useState8(false);
  const [focused, setFocused] = useState8(false);
  const [highlightedKey, setHighlightedKey] = useState8(null);
  const { options } = search;
  const valueId = value === null || value === void 0 || value === "" ? null : String(value);
  const selected = valueId ? search.getOptionById(valueId) : void 0;
  const inputLabel = useCallback(
    (option) => getInputLabel ? getInputLabel(option) : option.label,
    [getInputLabel]
  );
  const selectedText = selected ? inputLabel(selected) : freeSolo && showUnknownValue && valueId ? valueId : "";
  const highlightedIndex = highlightedKey === null ? -1 : options.findIndex((option) => optionKey(option) === highlightedKey);
  const textRef = useRef3(text);
  textRef.current = text;
  const onInputChangeRef = useRef3(onInputChange);
  onInputChangeRef.current = onInputChange;
  const valueKey = `${selected ? optionKey(selected) : ""}|${valueId != null ? valueId : ""}`;
  const previousValueKey = useRef3(void 0);
  useEffect(() => {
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
  useEffect(() => {
    if (highlightedKey !== null && highlightedIndex === -1) setHighlightedKey(null);
  }, [highlightedKey, highlightedIndex]);
  useEffect(() => {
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
  const rect = useAnchorRect(open, anchorRef);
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
  return /* @__PURE__ */ jsxs16(
    "div",
    {
      ref: anchorRef,
      className: cx("group w-full", className),
      onClick: () => {
        const input = innerRef.current;
        if (!input || disabled) return;
        input.focus();
        if (firstFocus.current && input.selectionEnd === input.selectionStart) input.select();
        firstFocus.current = false;
      },
      children: [
        /* @__PURE__ */ jsx20(
          TextField,
          {
            ref: setRefs,
            id: baseId,
            label,
            compact: size === "sm",
            placeholder,
            startIcon,
            helper: helperText,
            helperTone: error ? "error" : "default",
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
            endAdornment: /* @__PURE__ */ jsxs16("span", { className: "flex items-center", children: [
              endAdornment,
              showClear && /* @__PURE__ */ jsx20(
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
                  children: /* @__PURE__ */ jsx20(CloseIcon, { className: "size-4" })
                }
              ),
              showToggle && /* @__PURE__ */ jsx20(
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
                  className: "flex size-8 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink disabled:opacity-50",
                  children: /* @__PURE__ */ jsx20(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", open && "rotate-180") })
                }
              )
            ] })
          }
        ),
        showPopup && createPortal(
          /* @__PURE__ */ jsx20(
            "div",
            {
              style: listStyle,
              className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
              onMouseDown: (event) => event.preventDefault(),
              children: options.length === 0 ? /* @__PURE__ */ jsx20("p", { role: "status", className: "px-4 py-3 text-sm text-deva-ink-soft", children: loading ? loadingText : noOptionsText }) : /* @__PURE__ */ jsx20("ul", { ref: listRef, id: listId, role: "listbox", "aria-label": label, children: options.map((option, index) => {
                const isSelected = Boolean(selected) && optionKey(selected) === optionKey(option);
                return /* @__PURE__ */ jsxs16(
                  "li",
                  {
                    id: optionId(index),
                    role: "option",
                    "aria-selected": isSelected,
                    onMouseMove: () => setHighlightedKey(optionKey(option)),
                    onClick: () => select(option),
                    className: cx(
                      "cursor-pointer px-4 py-2 text-sm",
                      index === highlightedIndex && "bg-deva-surface-2",
                      isSelected && "font-semibold text-deva-action"
                    ),
                    children: [
                      /* @__PURE__ */ jsx20("span", { children: option.label }),
                      showSecondary && option.secondary ? /* @__PURE__ */ jsx20("span", { className: "ml-2 font-normal text-deva-ink-soft", children: option.secondary }) : null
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
import { useCallback as useCallback2, useEffect as useEffect2, useRef as useRef4, useState as useState9 } from "react";
function useComboboxText(options) {
  const freeText = options == null ? void 0 : options.freeText;
  const [text, setTextState] = useState9(freeText != null ? freeText : "");
  const [filterText, setFilterText] = useState9("");
  const onFreeRef = useRef4(options == null ? void 0 : options.onFreeTextChange);
  onFreeRef.current = options == null ? void 0 : options.onFreeTextChange;
  const emittedRef = useRef4(freeText);
  useEffect2(() => {
    if (freeText === void 0) return;
    if (freeText === emittedRef.current) return;
    emittedRef.current = freeText;
    setTextState(freeText);
    setFilterText("");
  }, [freeText]);
  const onHookInput = useCallback2((value) => {
    setTextState(value);
    setFilterText(value);
  }, []);
  const setText = useCallback2((value, filter = false) => {
    setTextState(value);
    setFilterText(filter ? value : "");
  }, []);
  const onInputChange = useCallback2((value, reason) => {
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
import { jsx as jsx21 } from "react/jsx-runtime";
var BIOCHEMIST_NO_OPTIONS_TEXT = "Sin bioqu\xEDmicos";
var BIOCHEMIST_LOADING_TEXT = "Cargando bioqu\xEDmicos\u2026";
function BiochemistAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, biochemists, ...field } = props;
  const skin = useComboboxText();
  const search = useBiochemistSearch({
    source: { items: biochemists },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  return /* @__PURE__ */ jsx21(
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
import { useMemo } from "react";
import { jsx as jsx22 } from "react/jsx-runtime";
var DIAGNOSIS_NO_OPTIONS_TEXT = "Sin diagn\xF3sticos";
var DIAGNOSIS_LOADING_TEXT = "Cargando diagn\xF3sticos\u2026";
function DiagnosisAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, diagnoses, freeSolo, freeText, onFreeTextChange, selectByExactCode, ...field } = props;
  const hasSelected = Boolean(
    value && (diagnoses == null ? void 0 : diagnoses.some((diagnosis) => entityId(diagnosis) === value))
  );
  const skin = useComboboxText(
    freeSolo ? { freeText: hasSelected ? void 0 : freeText, onFreeTextChange } : void 0
  );
  const search = useDiagnosisSearch({
    source: { items: diagnoses },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const exactKeyDown = useMemo(
    () => selectByExactCode ? createExactCodeKeyDown({
      findMatch: (text) => findExactCodeMatch(diagnoses, text, {
        getCode: (item) => item.code,
        normalize: normalizeDiagnosisCode
      }),
      onSelect: (item) => onChange(entityId(item), item)
    }) : void 0,
    [selectByExactCode, diagnoses, onChange]
  );
  return /* @__PURE__ */ jsx22(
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
import { useMemo as useMemo2 } from "react";
import { jsx as jsx23 } from "react/jsx-runtime";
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
  const search = useDoctorSearch({
    source: { items: doctors },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const exactKeyDown = useMemo2(
    () => selectByExactCode ? createExactCodeKeyDown({
      findMatch: (text) => findExactCodeMatch(doctors, text, { getCode: doctorCode }),
      onSelect: (item) => onChange(entityId(item), item)
    }) : void 0,
    [selectByExactCode, doctors, onChange]
  );
  return /* @__PURE__ */ jsx23(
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
import { useMemo as useMemo3 } from "react";
import { jsx as jsx24 } from "react/jsx-runtime";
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
  const search = useInsuranceSearch({
    source: { items: insurances },
    suspendedCodes,
    toOption: getLabel ? (insurance) => ({
      id: entityId(insurance),
      label: getLabel(insurance),
      raw: insurance
    }) : void 0,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const exactKeyDown = useMemo3(
    () => selectByExactCode ? createExactCodeKeyDown({
      findMatch: (text) => findExactCodeMatch(insurances, text, { getCode: insuranceCode }),
      onSelect: (item) => onChange(entityId(item), item)
    }) : void 0,
    [selectByExactCode, insurances, onChange]
  );
  return /* @__PURE__ */ jsx24(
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
import { useEffect as useEffect3, useRef as useRef5, useState as useState10 } from "react";
import { jsx as jsx25 } from "react/jsx-runtime";
var DNI_SCAN_ERROR_TEXT = "No se pudo leer el DNI escaneado";
var PATIENT_LOADING_TEXT = "Cargando pacientes\u2026";
function PatientDniAutocomplete(props) {
  var _a;
  const { value, onChange, patients, onScan, onTextChange, onBlur, ...field } = props;
  const { text, filterText, setText, onHookInput, onInputChange } = useComboboxText({ onFreeTextChange: onTextChange });
  const search = usePatientSearch({
    source: { items: patients },
    showAllWhenEmpty: false,
    inputValue: filterText,
    onInputValueChange: onHookInput
  });
  const currentDni = value === null || value === void 0 ? "" : String(value).trim();
  const lastSentRef = useRef5(null);
  useEffect3(() => {
    lastSentRef.current = null;
  }, [currentDni]);
  const emit = (dni, raw) => {
    lastSentRef.current = dni;
    onChange(dni, raw);
  };
  const lastScanRef = useRef5(null);
  const [scanFailed, setScanFailed] = useState10(false);
  const resolveScan = (typed) => {
    if (typed === lastScanRef.current) return;
    lastScanRef.current = typed;
    const scan = parseDniScan(typed);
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
    if (isDniScan(typed)) {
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
  return /* @__PURE__ */ jsx25(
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
import { useMemo as useMemo4 } from "react";
import { jsx as jsx26 } from "react/jsx-runtime";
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
  const search = useStudySearch({
    source: { items: studies },
    includeSubItems,
    profiles,
    excludeIds,
    filter,
    toOption: getLabel ? (study) => ({
      id: entityId(study),
      label: getLabel(study),
      raw: study,
      kind: "study"
    }) : void 0,
    deps: labelDeps,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const tools = useMemo4(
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
  return /* @__PURE__ */ jsx26(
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
import { jsx as jsx27 } from "react/jsx-runtime";
var WORKSHEET_NO_OPTIONS_TEXT = "Sin planillas";
var WORKSHEET_LOADING_TEXT = "Cargando planillas\u2026";
function WorksheetAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, worksheets, clearOnSelect, onEnter, onKeyDown, ...field } = props;
  const skin = useComboboxText();
  const search = useWorksheetSearch({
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
  return /* @__PURE__ */ jsx27(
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
import { useEffect as useEffect5, useId as useId5, useRef as useRef7, useState as useState12 } from "react";
import { createPortal as createPortal2 } from "react-dom";

// src/ui/datepicker/Calendar.tsx
import { useEffect as useEffect4, useRef as useRef6, useState as useState11 } from "react";

// src/ui/datepicker/dateUtils.ts
var MIN_YEAR = 1900;
var MAX_YEAR = 2099;
var pad = (value, size = 2) => String(value).padStart(size, "0");
var emptyParts = () => ({ day: "", month: "", year: "" });
function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}
function today() {
  const now = /* @__PURE__ */ new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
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
function typeDigit(parts, section, buffer, digit) {
  if (!/^\d$/.test(digit)) return { parts, buffer, advance: false };
  if (section === "year") {
    const next = buffer.length >= 4 ? digit : buffer + digit;
    return { parts: { ...parts, year: next.padStart(4, "0") }, buffer: next, advance: next.length === 4 };
  }
  const max = section === "day" ? 31 : 12;
  const firstLimit = section === "day" ? 3 : 1;
  let combined = buffer + digit;
  if (combined.length === 2 && Number(combined) > max) combined = digit;
  if (combined.length === 2 && Number(combined) < 1) combined = digit;
  const done = combined.length === 2 || Number(combined) > firstLimit;
  const value = pad(Number(combined));
  return { parts: { ...parts, [section]: value }, buffer: done ? "" : combined, advance: done };
}
function stepSection(parts, section, direction, now) {
  if (section === "year") {
    const current2 = parts.year ? Number(parts.year) : null;
    if (current2 === null) return { ...parts, year: pad(now.y, 4) };
    const next = Math.min(MAX_YEAR, Math.max(MIN_YEAR, current2 + direction));
    return { ...parts, year: pad(next, 4) };
  }
  if (section === "month") {
    const current2 = parts.month ? Number(parts.month) : null;
    if (current2 === null) return { ...parts, month: pad(now.m) };
    return { ...parts, month: pad((current2 - 1 + direction + 12) % 12 + 1) };
  }
  const year = parts.year.length === 4 ? Number(parts.year) : now.y;
  const month = parts.month ? Number(parts.month) : now.m;
  const max = daysInMonth(year, Math.min(12, Math.max(1, month)));
  const current = parts.day ? Number(parts.day) : null;
  if (current === null) return { ...parts, day: pad(now.d) };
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

// src/ui/datepicker/Calendar.tsx
import { jsx as jsx28, jsxs as jsxs17 } from "react/jsx-runtime";
var capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
var dayLabel = (day) => `${day.d} de ${MONTH_NAMES[day.m - 1]} de ${day.y}`;
var iconButton = "flex size-8 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action disabled:opacity-40";
function Calendar({ selected, onSelect, isDisabled, onEscape }) {
  const now = today();
  const initial = selected != null ? selected : now;
  const [view, setView] = useState11({ y: initial.y, m: initial.m });
  const [focusDay, setFocusDay] = useState11(initial);
  const [yearView, setYearView] = useState11(false);
  const rootRef = useRef6(null);
  const shouldFocus = useRef6(true);
  const weeks = monthGrid(view.y, view.m);
  useEffect4(() => {
    var _a, _b;
    if (yearView || !shouldFocus.current) return;
    (_b = (_a = rootRef.current) == null ? void 0 : _a.querySelector(`[data-day="${focusDay.y}-${focusDay.m}-${focusDay.d}"]`)) == null ? void 0 : _b.focus();
  }, [focusDay, view, yearView]);
  useEffect4(() => {
    var _a, _b, _c;
    if (!yearView) return;
    (_c = (_b = (_a = rootRef.current) == null ? void 0 : _a.querySelector('[aria-current="true"]')) == null ? void 0 : _b.scrollIntoView) == null ? void 0 : _c.call(_b, { block: "center" });
  }, [yearView]);
  const goTo = (day) => {
    shouldFocus.current = true;
    setFocusDay(day);
    setView({ y: day.y, m: day.m });
  };
  const move = (days, months = 0) => {
    const base = new Date(focusDay.y, focusDay.m - 1 + months, focusDay.d + days);
    goTo({ y: base.getFullYear(), m: base.getMonth() + 1, d: base.getDate() });
  };
  const handleGridKeyDown = (event) => {
    const steps = {
      ArrowLeft: () => move(-1),
      ArrowRight: () => move(1),
      ArrowUp: () => move(-7),
      ArrowDown: () => move(7),
      PageUp: () => move(0, -1),
      PageDown: () => move(0, 1),
      Home: () => move(-((new Date(focusDay.y, focusDay.m - 1, focusDay.d).getDay() + 6) % 7)),
      End: () => move(6 - (new Date(focusDay.y, focusDay.m - 1, focusDay.d).getDay() + 6) % 7)
    };
    const step = steps[event.key];
    if (step) {
      event.preventDefault();
      step();
    }
  };
  const years = [];
  for (let year = MIN_YEAR; year <= MAX_YEAR; year += 1) years.push(year);
  return /* @__PURE__ */ jsxs17(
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
        /* @__PURE__ */ jsxs17("div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs17(
            "button",
            {
              type: "button",
              "aria-expanded": yearView,
              onClick: () => setYearView((current) => !current),
              className: "flex h-8 items-center gap-1 rounded-deva px-2 text-sm font-semibold hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action",
              children: [
                capitalize(MONTH_NAMES[view.m - 1]),
                " ",
                view.y,
                /* @__PURE__ */ jsx28(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", yearView && "rotate-180") })
              ]
            }
          ),
          !yearView && /* @__PURE__ */ jsxs17("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsx28(
              "button",
              {
                type: "button",
                "aria-label": "Mes anterior",
                onClick: () => goTo({ ...addMonths(view.y, view.m, -1), d: 1 }),
                className: iconButton,
                children: /* @__PURE__ */ jsx28(ChevronRightIcon, { className: "size-4 rotate-180" })
              }
            ),
            /* @__PURE__ */ jsx28(
              "button",
              {
                type: "button",
                "aria-label": "Mes siguiente",
                onClick: () => goTo({ ...addMonths(view.y, view.m, 1), d: 1 }),
                className: iconButton,
                children: /* @__PURE__ */ jsx28(ChevronRightIcon, { className: "size-4" })
              }
            )
          ] })
        ] }),
        yearView ? /* @__PURE__ */ jsx28("div", { role: "listbox", "aria-label": "A\xF1o", className: "grid max-h-[232px] grid-cols-4 gap-1 overflow-y-auto", children: years.map((year) => /* @__PURE__ */ jsx28(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": year === view.y,
            "aria-current": year === now.y ? "true" : void 0,
            onClick: () => {
              setView((current) => ({ ...current, y: year }));
              setFocusDay((current) => ({
                ...current,
                y: year,
                d: 1,
                m: view.m
              }));
              setYearView(false);
            },
            className: cx(
              "h-9 rounded-full text-sm hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action",
              year === view.y && "bg-deva-action font-semibold text-deva-on-action hover:bg-deva-action",
              year === now.y && year !== view.y && "border border-deva-ink-soft/50"
            ),
            children: year
          },
          year
        )) }) : /* @__PURE__ */ jsxs17("div", { role: "grid", "aria-label": `${capitalize(MONTH_NAMES[view.m - 1])} ${view.y}`, onKeyDown: handleGridKeyDown, children: [
          /* @__PURE__ */ jsx28("div", { role: "row", className: "mb-1 grid grid-cols-7", children: WEEKDAY_INITIALS.map((initial_, index) => /* @__PURE__ */ jsx28(
            "span",
            {
              role: "columnheader",
              className: "flex size-10 items-center justify-center text-xs font-semibold text-deva-ink-soft",
              children: initial_
            },
            index
          )) }),
          weeks.map((week) => /* @__PURE__ */ jsx28("div", { role: "row", className: "grid grid-cols-7", children: week.map((day) => {
            const disabled = Boolean(isDisabled == null ? void 0 : isDisabled(day));
            const isSelected = sameDay(day, selected);
            const isToday = sameDay(day, now);
            const isFocus = sameDay(day, focusDay);
            return /* @__PURE__ */ jsx28(
              "button",
              {
                type: "button",
                role: "gridcell",
                "data-day": `${day.y}-${day.m}-${day.d}`,
                "aria-label": dayLabel(day),
                "aria-selected": isSelected,
                "aria-current": isToday ? "date" : void 0,
                disabled,
                tabIndex: isFocus ? 0 : -1,
                onClick: () => onSelect(day),
                className: cx(
                  "mx-auto flex size-10 items-center justify-center rounded-full text-sm focus-visible:outline-2 focus-visible:outline-deva-action",
                  day.outside && !isSelected && "text-deva-ink-soft/60",
                  !disabled && !isSelected && "hover:bg-deva-surface-2",
                  isToday && !isSelected && "border border-deva-ink-soft/50",
                  isSelected && "bg-deva-action font-semibold text-deva-on-action",
                  disabled && "cursor-not-allowed opacity-40"
                ),
                children: day.d
              },
              `${day.y}-${day.m}-${day.d}`
            );
          }) }, `${week[0].y}-${week[0].m}-${week[0].d}`))
        ] })
      ]
    }
  );
}

// src/ui/datepicker/DatePicker.tsx
import { jsx as jsx29, jsxs as jsxs18 } from "react/jsx-runtime";
var SECTIONS = [
  { key: "day", placeholder: "DD", name: "D\xEDa", min: 1, max: 31 },
  { key: "month", placeholder: "MM", name: "Mes", min: 1, max: 12 },
  {
    key: "year",
    placeholder: "AAAA",
    name: "A\xF1o",
    min: MIN_YEAR,
    max: MAX_YEAR
  }
];
function CalendarIcon() {
  return /* @__PURE__ */ jsxs18(
    "svg",
    {
      viewBox: "0 0 24 24",
      className: "size-5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      children: [
        /* @__PURE__ */ jsx29("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
        /* @__PURE__ */ jsx29("path", { d: "M3 10h18M8 3v4M16 3v4" })
      ]
    }
  );
}
function DatePicker({
  label,
  value,
  onChange,
  outputFormat = "iso",
  disableFuture = false,
  disablePast = false,
  disabled = false,
  error = false,
  helperText,
  startIcon,
  compact = false,
  autoDefaultToday = false,
  id,
  name,
  className
}) {
  const autoId = useId5();
  const baseId = id != null ? id : autoId;
  const [parts, setParts] = useState12(() => {
    const initial = parseValue(value);
    return initial ? partsFromYmd(initial) : emptyParts();
  });
  const [focused, setFocused] = useState12(false);
  const [open, setOpen] = useState12(false);
  const buffer = useRef7("");
  const sectionRefs = useRef7({
    day: null,
    month: null,
    year: null
  });
  const anchorRef = useRef7(null);
  const popoverRef = useRef7(null);
  const toggleRef = useRef7(null);
  const emit = (day, allEmpty) => {
    if (day) {
      if (!sameDay(day, parseValue(value))) onChange(formatOutput(day, outputFormat));
    } else if (allEmpty && value) {
      onChange("");
    }
  };
  const applyParts = (next) => {
    setParts(next);
    emit(composeParts(next), !next.day && !next.month && !next.year);
  };
  useEffect5(() => {
    if (!value && autoDefaultToday) onChange(formatOutput(today(), outputFormat));
  }, []);
  useEffect5(() => {
    const incoming = parseValue(value);
    const current = composeParts(parts);
    if (sameDay(incoming, current)) return;
    if (incoming) setParts(partsFromYmd(incoming));
    else if (!value && current) setParts(emptyParts());
  }, [value]);
  const focusSection = (section) => {
    var _a;
    (_a = sectionRefs.current[section]) == null ? void 0 : _a.focus();
  };
  const handleKeyDown = (section) => (event) => {
    if (disabled || event.ctrlKey || event.metaKey || event.altKey) return;
    const order = ["day", "month", "year"];
    const index = order.indexOf(section);
    if (/^\d$/.test(event.key)) {
      event.preventDefault();
      const result = typeDigit(parts, section, buffer.current, event.key);
      buffer.current = result.buffer;
      applyParts(result.parts);
      if (result.advance && index < 2) focusSection(order[index + 1]);
      return;
    }
    switch (event.key) {
      case "ArrowUp":
      case "ArrowDown":
        event.preventDefault();
        buffer.current = "";
        applyParts(stepSection(parts, section, event.key === "ArrowUp" ? 1 : -1, today()));
        break;
      case "ArrowLeft":
        event.preventDefault();
        if (index > 0) focusSection(order[index - 1]);
        break;
      case "ArrowRight":
        event.preventDefault();
        if (index < 2) focusSection(order[index + 1]);
        break;
      case "Backspace":
      case "Delete":
        event.preventDefault();
        buffer.current = "";
        applyParts({ ...parts, [section]: "" });
        break;
      default:
        if (event.key.length === 1) event.preventDefault();
    }
  };
  const isDayDisabled = (day) => {
    const now = today();
    if (disableFuture && ymdKey(day) > ymdKey(now)) return true;
    if (disablePast && ymdKey(day) < ymdKey(now)) return true;
    return false;
  };
  const close = (returnFocus = true) => {
    var _a;
    setOpen(false);
    if (returnFocus) (_a = toggleRef.current) == null ? void 0 : _a.focus();
  };
  useEffect5(() => {
    if (!open) return void 0;
    const onDown = (event) => {
      var _a, _b;
      const target = event.target;
      if (((_a = popoverRef.current) == null ? void 0 : _a.contains(target)) || ((_b = anchorRef.current) == null ? void 0 : _b.contains(target))) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);
  const rect = useAnchorRect(open, anchorRef);
  const below = rect ? window.innerHeight - rect.bottom : 0;
  const placeBelow = !rect || below >= 340 || below >= rect.top;
  const popoverStyle = rect ? {
    position: "fixed",
    left: Math.max(8, Math.min(rect.left, window.innerWidth - 304 - 8)),
    ...placeBelow ? { top: rect.bottom + 4 } : { bottom: window.innerHeight - rect.top + 4 }
  } : { position: "fixed", visibility: "hidden" };
  const composed = composeParts(parts);
  const hasValue = Boolean(parts.day || parts.month || parts.year);
  const floated = focused || hasValue;
  const helperId = `${baseId}-helper`;
  return /* @__PURE__ */ jsxs18("div", { className, children: [
    /* @__PURE__ */ jsxs18(
      "div",
      {
        ref: anchorRef,
        role: "group",
        "aria-label": label,
        "aria-describedby": helperText ? helperId : void 0,
        onFocus: () => setFocused(true),
        onBlur: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocused(false);
            buffer.current = "";
          }
        },
        className: cx(
          "relative flex items-center rounded-deva border bg-deva-surface text-deva-ink transition-[border-color,box-shadow] duration-150",
          compact ? "h-10 text-sm" : "h-14 text-base",
          startIcon ? "pl-11" : "pl-3.5",
          "pr-12",
          error ? "border-deva-danger focus-within:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus-within:border-deva-action focus-within:shadow-[inset_0_0_0_1px_var(--deva-action)]",
          disabled && "opacity-60"
        ),
        children: [
          startIcon && /* @__PURE__ */ jsx29("span", { className: "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft", children: startIcon }),
          !compact && /* @__PURE__ */ jsx29(
            "span",
            {
              "aria-hidden": true,
              className: cx(
                "pointer-events-none absolute bg-deva-surface px-1 transition-all duration-150",
                floated ? "top-0 left-3 -translate-y-1/2 text-xs" : cx("top-1/2 -translate-y-1/2 text-base", startIcon ? "left-11" : "left-3.5"),
                floated && focused && !error ? "text-deva-action" : "text-deva-ink-soft"
              ),
              children: label
            }
          ),
          /* @__PURE__ */ jsx29(
            "div",
            {
              className: cx("flex items-center gap-0.5", !floated && !compact && "opacity-0"),
              onMouseDown: (event) => {
                if (event.target === event.currentTarget && !disabled) {
                  event.preventDefault();
                  focusSection("day");
                }
              },
              children: SECTIONS.map((section, index) => /* @__PURE__ */ jsxs18("span", { className: "flex items-center", children: [
                index > 0 && /* @__PURE__ */ jsx29("span", { "aria-hidden": true, className: "text-deva-ink-soft", children: "-" }),
                /* @__PURE__ */ jsx29(
                  "span",
                  {
                    ref: (node) => {
                      sectionRefs.current[section.key] = node;
                    },
                    role: "spinbutton",
                    tabIndex: disabled ? -1 : 0,
                    "aria-label": `${section.name}, ${label}`,
                    "aria-valuemin": section.min,
                    "aria-valuemax": section.max,
                    "aria-valuenow": parts[section.key] ? Number(parts[section.key]) : void 0,
                    "aria-valuetext": parts[section.key] || "Vac\xEDo",
                    "aria-disabled": disabled || void 0,
                    onKeyDown: handleKeyDown(section.key),
                    onFocus: () => {
                      buffer.current = "";
                    },
                    className: cx(
                      "rounded-sm px-0.5 outline-none tabular-nums focus:bg-deva-action focus:text-deva-on-action",
                      !parts[section.key] && "text-deva-ink-soft"
                    ),
                    children: parts[section.key] || section.placeholder
                  }
                )
              ] }, section.key))
            }
          ),
          /* @__PURE__ */ jsx29("input", { type: "hidden", name, value: composed ? formatOutput(composed, outputFormat) : "" }),
          /* @__PURE__ */ jsx29(
            "button",
            {
              ref: toggleRef,
              type: "button",
              disabled,
              "aria-label": "Elegir fecha",
              "aria-haspopup": "dialog",
              "aria-expanded": open,
              onClick: () => setOpen((current) => !current),
              className: "absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action disabled:opacity-50",
              children: /* @__PURE__ */ jsx29(CalendarIcon, {})
            }
          )
        ]
      }
    ),
    helperText && /* @__PURE__ */ jsx29("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText }),
    open && !disabled && createPortal2(
      /* @__PURE__ */ jsx29(
        "div",
        {
          ref: popoverRef,
          role: "dialog",
          "aria-label": "Calendario",
          style: popoverStyle,
          className: "z-[1500] rounded-xl border border-deva-line bg-deva-surface shadow-deva-md",
          children: /* @__PURE__ */ jsx29(
            Calendar,
            {
              selected: composed != null ? composed : parseValue(value),
              isDisabled: isDayDisabled,
              onEscape: () => close(true),
              onSelect: (day) => {
                const next = partsFromYmd(day);
                setParts(next);
                emit(day, false);
                close(true);
              }
            }
          )
        }
      ),
      document.body
    )
  ] });
}

// src/ui/autocomplete/MultiAutocompletes.tsx
import { useMemo as useMemo6 } from "react";

// src/ui/autocomplete/MultiCombobox.tsx
import { useCallback as useCallback3, useEffect as useEffect6, useId as useId6, useMemo as useMemo5, useRef as useRef8, useState as useState13 } from "react";
import { createPortal as createPortal3 } from "react-dom";
import { jsx as jsx30, jsxs as jsxs19 } from "react/jsx-runtime";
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
  const autoId = useId6();
  const baseId = id != null ? id : autoId;
  const listId = `${baseId}-listbox`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const helperId = `${baseId}-helper`;
  const compact = size === "sm";
  const innerRef = useRef8(null);
  const anchorRef = useRef8(null);
  const listRef = useRef8(null);
  const chipButtons = useRef8(/* @__PURE__ */ new Map());
  const setRefs = useCallback3(
    (node) => {
      innerRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) inputRef.current = node;
    },
    [inputRef]
  );
  const [open, setOpen] = useState13(false);
  const [focused, setFocused] = useState13(false);
  const [highlightedKey, setHighlightedKey] = useState13(null);
  const valueKey = value.join("\0");
  const { getOptionById } = search;
  const selected = useMemo5(
    () => (valueKey ? valueKey.split("\0") : []).map((optionIdValue) => getOptionById(optionIdValue)).filter((option) => Boolean(option)),
    [valueKey, getOptionById]
  );
  const selectedIds = useMemo5(() => new Set(selected.map((option) => option.id)), [selected]);
  const options = useMemo5(
    () => hideSelected ? search.options.filter((option) => !selectedIds.has(option.id)) : search.options,
    [hideSelected, search.options, selectedIds]
  );
  const highlightedIndex = highlightedKey === null ? -1 : options.findIndex((option) => optionKey2(option) === highlightedKey);
  const textRef = useRef8(text);
  textRef.current = text;
  const onInputChangeRef = useRef8(onInputChange);
  onInputChangeRef.current = onInputChange;
  const previousValueKey = useRef8(void 0);
  useEffect6(() => {
    const changed = valueKey !== previousValueKey.current;
    previousValueKey.current = valueKey;
    if (changed && textRef.current !== "") onInputChangeRef.current("", "reset");
  }, [valueKey]);
  useEffect6(() => {
    if (highlightedKey !== null && highlightedIndex === -1) setHighlightedKey(null);
  }, [highlightedKey, highlightedIndex]);
  useEffect6(() => {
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
  const removeAt = (index) => commit(selected.filter((_, i) => i !== index));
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
  const rect = useAnchorRect(open, anchorRef);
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
  return /* @__PURE__ */ jsxs19("div", { className: cx("group w-full", className), children: [
    /* @__PURE__ */ jsxs19(
      "div",
      {
        ref: anchorRef,
        onFocus: () => setFocused(true),
        onBlur: handleBlur,
        onClick: () => {
          var _a;
          if (!disabled) (_a = innerRef.current) == null ? void 0 : _a.focus();
        },
        className: cx(
          "relative flex flex-wrap items-center gap-1 rounded-deva border bg-deva-surface py-1.5 pr-[5.25rem] pl-2.5 text-deva-ink transition-[border-color,box-shadow] duration-150",
          compact ? "min-h-10 text-sm" : "min-h-14 text-base",
          error ? "border-deva-danger focus-within:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus-within:border-deva-action focus-within:shadow-[inset_0_0_0_1px_var(--deva-action)]",
          disabled && "opacity-60"
        ),
        children: [
          /* @__PURE__ */ jsx30(
            "label",
            {
              htmlFor: baseId,
              className: cx(
                compact ? "sr-only" : [
                  "pointer-events-none absolute bg-deva-surface px-1 transition-all duration-150",
                  floated ? "top-0 left-3 -translate-y-1/2 text-xs" : "top-1/2 left-3.5 -translate-y-1/2 text-base",
                  floated && focused && !error ? "text-deva-action" : "text-deva-ink-soft"
                ].join(" ")
              ),
              children: label
            }
          ),
          visibleChips.map((option, index) => /* @__PURE__ */ jsxs19(
            "span",
            {
              className: "inline-flex max-w-full items-center gap-1 rounded-full bg-deva-chip-bg py-0.5 pr-1 pl-3 text-sm text-deva-chip-ink",
              children: [
                /* @__PURE__ */ jsx30("span", { className: "truncate", children: option.label }),
                !disabled && /* @__PURE__ */ jsx30(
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
                    className: "flex size-5 items-center justify-center rounded-full hover:bg-deva-ink-soft/20",
                    children: /* @__PURE__ */ jsx30(CloseIcon, { className: "size-3.5" })
                  }
                ),
                disabled && /* @__PURE__ */ jsx30("span", { className: "pr-2" })
              ]
            },
            optionKey2(option)
          )),
          hidden > 0 && /* @__PURE__ */ jsxs19("span", { className: "px-1 text-sm text-deva-ink-soft", children: [
            "+",
            hidden
          ] }),
          /* @__PURE__ */ jsx30(
            "input",
            {
              ref: setRefs,
              id: baseId,
              name,
              required: required && selected.length === 0,
              disabled,
              autoFocus,
              autoComplete: "off",
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-expanded": showPopup,
              "aria-controls": showPopup ? listId : void 0,
              "aria-activedescendant": open && highlightedIndex >= 0 ? optionId(highlightedIndex) : void 0,
              "aria-invalid": error || void 0,
              "aria-describedby": helperText ? helperId : void 0,
              placeholder: compact || selected.length === 0 ? placeholder : void 0,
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
              className: "min-w-[6rem] flex-1 bg-transparent py-1 outline-none placeholder:text-deva-ink-soft disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ jsxs19("span", { className: "absolute top-1/2 right-2 flex -translate-y-1/2 items-center", children: [
            showClear && /* @__PURE__ */ jsx30(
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
                children: /* @__PURE__ */ jsx30(CloseIcon, { className: "size-4" })
              }
            ),
            /* @__PURE__ */ jsx30(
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
                className: "flex size-8 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink disabled:opacity-50",
                children: /* @__PURE__ */ jsx30(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", open && "rotate-180") })
              }
            )
          ] })
        ]
      }
    ),
    helperText && /* @__PURE__ */ jsx30("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText }),
    showPopup && createPortal3(
      /* @__PURE__ */ jsx30(
        "div",
        {
          style: listStyle,
          className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
          onMouseDown: (event) => event.preventDefault(),
          children: options.length === 0 ? /* @__PURE__ */ jsx30("p", { role: "status", className: "px-4 py-3 text-sm text-deva-ink-soft", children: loading ? loadingText : noOptionsText }) : /* @__PURE__ */ jsx30("ul", { ref: listRef, id: listId, role: "listbox", "aria-label": label, "aria-multiselectable": "true", children: options.map((option, index) => {
            const isSelected = selectedIds.has(option.id);
            return /* @__PURE__ */ jsxs19(
              "li",
              {
                id: optionId(index),
                role: "option",
                "aria-selected": isSelected,
                onMouseMove: () => setHighlightedKey(optionKey2(option)),
                onClick: () => toggle(option),
                className: cx(
                  "cursor-pointer px-4 py-2 text-sm",
                  index === highlightedIndex && "bg-deva-surface-2",
                  isSelected && "font-semibold text-deva-action"
                ),
                children: [
                  /* @__PURE__ */ jsx30("span", { children: option.label }),
                  showSecondary && option.secondary ? /* @__PURE__ */ jsx30("span", { className: "ml-2 font-normal text-deva-ink-soft", children: option.secondary }) : null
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
import { jsx as jsx31 } from "react/jsx-runtime";
var INSURANCE_MULTI_NO_OPTIONS_TEXT = "Sin obras sociales";
var INSURANCE_MULTI_LOADING_TEXT = "Cargando obras sociales\u2026";
function InsuranceMultiAutocomplete(props) {
  var _a, _b, _c;
  const { value, onChange, insurances, suspendedCodes, getLabel, hideSelected, limitTags, ...field } = props;
  const skin = useComboboxText();
  const search = useInsuranceSearch({
    source: { items: insurances },
    suspendedCodes,
    toOption: getLabel ? (insurance) => ({
      id: entityId(insurance),
      label: getLabel(insurance),
      raw: insurance
    }) : void 0,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  return /* @__PURE__ */ jsx31(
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
  const search = useStudySearch({
    source: { items: studies },
    includeSubItems,
    excludeIds,
    filter,
    toOption: getLabel ? (study) => ({
      id: entityId(study),
      label: getLabel(study),
      raw: study,
      kind: "study"
    }) : void 0,
    deps: labelDeps,
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  const tools = useMemo6(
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
  return /* @__PURE__ */ jsx31(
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
  const search = useWorksheetSearch({
    source: { items: worksheets },
    inputValue: skin.filterText,
    onInputValueChange: skin.onHookInput
  });
  return /* @__PURE__ */ jsx31(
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
import { useEffect as useEffect7, useId as useId7, useRef as useRef9 } from "react";
import { createPortal as createPortal4 } from "react-dom";
import { jsx as jsx32, jsxs as jsxs20 } from "react/jsx-runtime";
var SIZES = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-3xl",
  xl: "max-w-6xl",
  full: "max-w-[calc(100vw-2rem)]"
};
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
var focusables = (root) => root ? Array.from(root.querySelectorAll(FOCUSABLE)).filter((node) => !node.hasAttribute("hidden")) : [];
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
  const id = useId7();
  const panelRef = useRef9(null);
  const downOnBackdrop = useRef9(false);
  useEffect7(() => {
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
      if (previous && document.contains(previous)) previous.focus();
    };
  }, [open, id]);
  if (!open) return null;
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      if (stack[stack.length - 1] !== id) return;
      event.stopPropagation();
      if (!dismissible) return;
      event.preventDefault();
      onClose("escape");
      return;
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
  return createPortal4(
    /* @__PURE__ */ jsx32(
      "div",
      {
        "data-testid": "dialog-backdrop",
        className: "fixed inset-0 z-[1400] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]",
        onMouseDown: (event) => {
          downOnBackdrop.current = event.target === event.currentTarget;
        },
        onClick: (event) => {
          if (event.target === event.currentTarget && downOnBackdrop.current && dismissible) onClose("backdrop");
          downOnBackdrop.current = false;
        },
        children: /* @__PURE__ */ jsxs20(
          "div",
          {
            ref: panelRef,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": `${id}-title`,
            "aria-describedby": description ? `${id}-description` : void 0,
            tabIndex: -1,
            onKeyDown: handleKeyDown,
            className: cx(
              "flex max-h-[calc(100vh-2rem)] w-full flex-col rounded-xl bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none",
              SIZES[size],
              className
            ),
            children: [
              /* @__PURE__ */ jsxs20("header", { className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3", children: [
                /* @__PURE__ */ jsxs20("div", { children: [
                  /* @__PURE__ */ jsx32("h2", { id: `${id}-title`, className: "text-lg font-semibold tracking-[-0.01em]", children: title }),
                  description && /* @__PURE__ */ jsx32("p", { id: `${id}-description`, className: "mt-1 text-sm text-deva-ink-soft", children: description })
                ] }),
                dismissible && showClose && /* @__PURE__ */ jsx32(
                  "button",
                  {
                    type: "button",
                    "data-dialog-close": true,
                    "aria-label": "Cerrar",
                    onClick: () => onClose("close"),
                    className: "-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action",
                    children: /* @__PURE__ */ jsx32(CloseIcon, { className: "size-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx32("div", { "data-testid": "dialog-body", className: "overflow-y-auto px-6 py-2 text-sm", children }),
              footer && /* @__PURE__ */ jsx32("footer", { className: "flex flex-wrap justify-end gap-2 rounded-b-xl border-t border-deva-line bg-deva-bg px-6 py-3", children: footer })
            ]
          }
        )
      }
    ),
    document.body
  );
}

// src/ui/components/ConfirmDialog.tsx
import { Fragment as Fragment4, jsx as jsx33, jsxs as jsxs21 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx33(
    Dialog,
    {
      open,
      title,
      size: "sm",
      showClose: false,
      dismissible: !busy,
      onClose: () => onClose(),
      footer: /* @__PURE__ */ jsxs21(Fragment4, { children: [
        /* @__PURE__ */ jsx33(Button, { variant: "quiet", onClick: onClose, disabled: busy, children: cancelLabel }),
        /* @__PURE__ */ jsx33(
          Button,
          {
            tone: tone === "danger" ? "danger" : "default",
            loading: busy,
            loadingLabel: busyLabel,
            onClick: onConfirm,
            children: confirmLabel
          }
        )
      ] }),
      children: /* @__PURE__ */ jsx33("div", { className: "pb-2 text-deva-ink-soft", children })
    }
  );
}

// src/ui/primitives/Checkbox.tsx
import { useEffect as useEffect8, useId as useId8, useRef as useRef10 } from "react";
import { jsx as jsx34, jsxs as jsxs22 } from "react/jsx-runtime";
function Checkbox({
  checked,
  onChange,
  label,
  indeterminate = false,
  ariaLabel,
  disabled = false,
  error = false,
  helperText,
  name,
  id,
  className
}) {
  const autoId = useId8();
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const ref = useRef10(null);
  useEffect8(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, checked]);
  const filled = checked || indeterminate;
  return /* @__PURE__ */ jsxs22("div", { className, children: [
    /* @__PURE__ */ jsxs22(
      "label",
      {
        className: cx(
          "inline-flex items-center gap-2.5",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        ),
        children: [
          /* @__PURE__ */ jsxs22("span", { className: "relative inline-flex shrink-0", children: [
            /* @__PURE__ */ jsx34(
              "input",
              {
                ref,
                id: inputId,
                type: "checkbox",
                name,
                checked,
                disabled,
                "aria-label": label ? void 0 : ariaLabel,
                "aria-invalid": error || void 0,
                "aria-describedby": helperText ? helperId : void 0,
                onChange: (event) => {
                  if (!disabled) onChange(event.target.checked);
                },
                className: "peer sr-only"
              }
            ),
            /* @__PURE__ */ jsx34(
              "span",
              {
                "aria-hidden": true,
                className: cx(
                  "flex size-5 items-center justify-center rounded border-2 transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                  filled ? "border-deva-action bg-deva-action text-deva-on-action" : "border-deva-ink-soft/60 bg-deva-surface",
                  error && !filled && "border-deva-danger"
                ),
                children: filled && /* @__PURE__ */ jsx34(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    className: "size-4",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "3",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: indeterminate ? /* @__PURE__ */ jsx34("path", { d: "M6 12h12" }) : /* @__PURE__ */ jsx34("path", { d: "M5 12.5l4.5 4.5L19 7.5" })
                  }
                )
              }
            )
          ] }),
          label && /* @__PURE__ */ jsx34("span", { className: "text-sm text-deva-ink", children: label })
        ]
      }
    ),
    helperText && /* @__PURE__ */ jsx34("p", { id: helperId, className: cx("mt-1 ml-7 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText })
  ] });
}

// src/ui/primitives/Switch.tsx
import { useId as useId9 } from "react";
import { jsx as jsx35, jsxs as jsxs23 } from "react/jsx-runtime";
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
  const autoId = useId9();
  const inputId = id != null ? id : autoId;
  const descriptionId = `${inputId}-description`;
  return /* @__PURE__ */ jsxs23(
    "label",
    {
      className: cx(
        "inline-flex items-start gap-3",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        className
      ),
      children: [
        /* @__PURE__ */ jsxs23("span", { className: "relative mt-0.5 inline-flex shrink-0", children: [
          /* @__PURE__ */ jsx35(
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
          /* @__PURE__ */ jsx35(
            "span",
            {
              "data-switch-track": true,
              "aria-hidden": true,
              className: cx(
                "h-6 w-11 rounded-full transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                checked ? "bg-deva-action" : "bg-deva-ink-soft/40"
              )
            }
          ),
          /* @__PURE__ */ jsx35(
            "span",
            {
              "aria-hidden": true,
              className: cx(
                "pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-deva-surface shadow-deva-sm transition-transform duration-150",
                checked && "translate-x-5"
              )
            }
          )
        ] }),
        (label || description) && /* @__PURE__ */ jsxs23("span", { className: "text-sm", children: [
          label && /* @__PURE__ */ jsx35("span", { className: "block font-medium text-deva-ink", children: label }),
          description && /* @__PURE__ */ jsx35("span", { id: descriptionId, className: "block text-deva-ink-soft", children: description })
        ] })
      ]
    }
  );
}

// src/ui/primitives/Textarea.tsx
import { useId as useId10, useLayoutEffect as useLayoutEffect2, useRef as useRef11 } from "react";
import { jsx as jsx36, jsxs as jsxs24 } from "react/jsx-runtime";
var LINE_HEIGHT = 24;
var PADDING = 32;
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
  wrapperClassName,
  className,
  id,
  ...props
}) {
  const autoId = useId10();
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const ref = useRef11(null);
  const resize = () => {
    const area = ref.current;
    if (!area || !autoGrow) return;
    area.style.height = "auto";
    const max = maxRows * LINE_HEIGHT + PADDING;
    area.style.height = `${Math.min(area.scrollHeight, max)}px`;
    area.style.overflowY = area.scrollHeight > max ? "auto" : "hidden";
  };
  useLayoutEffect2(resize, [value, autoGrow, maxRows]);
  const atLimit = maxLength !== void 0 && value.length >= maxLength;
  return /* @__PURE__ */ jsxs24("div", { className: wrapperClassName, children: [
    /* @__PURE__ */ jsxs24("div", { className: "relative", children: [
      /* @__PURE__ */ jsx36(
        "textarea",
        {
          ref,
          id: inputId,
          rows,
          value,
          maxLength,
          placeholder: " ",
          "aria-invalid": error || void 0,
          "aria-describedby": helperText ? helperId : void 0,
          onChange: (event) => {
            onChange(event.target.value);
            resize();
          },
          className: cx(
            "peer block w-full resize-y rounded-deva border bg-deva-surface px-3.5 py-4 text-base leading-6 text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none disabled:opacity-60",
            error ? "border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : "border-deva-ink-soft/50 hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]",
            autoGrow && "resize-none",
            className
          ),
          ...props
        }
      ),
      /* @__PURE__ */ jsx36(
        "label",
        {
          htmlFor: inputId,
          className: "pointer-events-none absolute top-4 left-3.5 origin-left bg-deva-surface px-1 text-base text-deva-ink-soft transition-all duration-150 peer-focus:top-0 peer-focus:left-3 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-deva-action peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs",
          children: label
        }
      )
    ] }),
    /* @__PURE__ */ jsxs24("div", { className: "mt-1 flex justify-between gap-3 px-3.5 text-xs", children: [
      helperText ? /* @__PURE__ */ jsx36("p", { id: helperId, className: error ? "text-deva-danger" : "text-deva-ink-soft", children: helperText }) : /* @__PURE__ */ jsx36("span", {}),
      showCount && maxLength !== void 0 && /* @__PURE__ */ jsxs24("span", { className: cx("tabular-nums", atLimit ? "text-deva-warn" : "text-deva-ink-soft"), children: [
        value.length,
        " / ",
        maxLength
      ] })
    ] })
  ] });
}
export {
  Alert,
  AuthLayout,
  BiochemistAutocomplete,
  BrandLockup,
  Button,
  Calendar,
  Cell,
  Checkbox,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  ColorModeSwitch,
  Combobox,
  ConfirmDialog,
  DataTable,
  DatePicker,
  DiagnosisAutocomplete,
  Dialog,
  DoctorAutocomplete,
  EyeIcon,
  FileDropzone,
  FilterIcon,
  FilterToolbar,
  InsuranceAutocomplete,
  InsuranceMultiAutocomplete,
  ListPage,
  LockIcon,
  LoginForm,
  MultiCombobox,
  PasswordField,
  PasswordInput,
  PatientDniAutocomplete,
  SearchField,
  SearchIcon,
  SegmentedControl,
  Spinner,
  StatusDot,
  StudyAutocomplete,
  StudyMultiAutocomplete,
  Switch,
  TextField,
  Textarea,
  Tip,
  UploadIcon,
  UserIcon,
  WarnIcon,
  WorksheetAutocomplete,
  WorksheetMultiAutocomplete,
  useComboboxText
};
