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
import { createPortal as createPortal4 } from "react-dom";

// src/ui/primitives/useModalBehavior.ts
import { useEffect as useEffect7, useId as useId7, useRef as useRef9 } from "react";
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
      if (event.target === event.currentTarget && downOnBackdrop.current && dismissible) onClose("backdrop");
      downOnBackdrop.current = false;
    }
  };
  return { id, panelRef, onKeyDown, backdropProps };
}

// src/ui/components/Dialog.tsx
import { jsx as jsx32, jsxs as jsxs20 } from "react/jsx-runtime";
var SIZES = {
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
  return createPortal4(
    /* @__PURE__ */ jsx32(
      "div",
      {
        "data-testid": "dialog-backdrop",
        className: "fixed inset-0 z-[1400] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]",
        ...backdropProps,
        children: /* @__PURE__ */ jsxs20(
          "div",
          {
            ref: panelRef,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": `${id}-title`,
            "aria-describedby": description ? `${id}-description` : void 0,
            tabIndex: -1,
            onKeyDown,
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

// src/ui/components/Sheet.tsx
import { createPortal as createPortal5 } from "react-dom";
import { jsx as jsx34, jsxs as jsxs22 } from "react/jsx-runtime";
var SIZES2 = {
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
  return createPortal5(
    /* @__PURE__ */ jsx34(
      "div",
      {
        "data-testid": "sheet-backdrop",
        className: cx("fixed inset-0 z-[1400] flex bg-black/40", side === "bottom" && "flex-col"),
        ...backdropProps,
        children: /* @__PURE__ */ jsxs22(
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
            className: cx(
              "flex flex-col bg-deva-surface font-deva text-deva-ink shadow-deva-lg outline-none transition duration-200 motion-reduce:transition-none",
              SIDES[side],
              SIZES2[side][size],
              className
            ),
            children: [
              /* @__PURE__ */ jsxs22("header", { className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3", children: [
                /* @__PURE__ */ jsxs22("div", { children: [
                  /* @__PURE__ */ jsx34("h2", { id: `${id}-title`, className: "text-lg font-semibold tracking-[-0.01em]", children: title }),
                  description && /* @__PURE__ */ jsx34("p", { id: `${id}-description`, className: "mt-1 text-sm text-deva-ink-soft", children: description })
                ] }),
                dismissible && /* @__PURE__ */ jsx34(
                  "button",
                  {
                    type: "button",
                    "data-dialog-close": true,
                    "aria-label": "Cerrar",
                    onClick: () => onClose("close"),
                    className: "-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action",
                    children: /* @__PURE__ */ jsx34(CloseIcon, { className: "size-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx34("div", { "data-testid": "sheet-body", className: "flex-1 overflow-y-auto px-6 py-2 text-sm", children }),
              footer && /* @__PURE__ */ jsx34("footer", { className: "flex flex-wrap justify-end gap-2 border-t border-deva-line bg-deva-bg px-6 py-3", children: footer })
            ]
          }
        )
      }
    ),
    document.body
  );
}

// src/ui/components/Toast.tsx
import { createContext, useCallback as useCallback4, useContext, useEffect as useEffect8, useMemo as useMemo7, useRef as useRef10, useState as useState14 } from "react";
import { createPortal as createPortal6 } from "react-dom";
import { jsx as jsx35, jsxs as jsxs23 } from "react/jsx-runtime";
var ToastContext = createContext(null);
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
  const { id, version, tone = "info", title, message, action } = entry;
  const duration = (_a = entry.duration) != null ? _a : DEFAULT_DURATION;
  const [hover, setHover] = useState14(false);
  const [focus, setFocus] = useState14(false);
  const paused = hover || focus;
  const remaining = useRef10(duration);
  const seenVersion = useRef10(-1);
  useEffect8(() => {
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
  return /* @__PURE__ */ jsxs23(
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
      className: cx(
        "pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-deva border border-deva-line px-4 py-3 font-deva text-sm shadow-deva-md transition duration-200 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none",
        TONES[tone]
      ),
      children: [
        /* @__PURE__ */ jsxs23("div", { className: "min-w-0 flex-1", children: [
          title && /* @__PURE__ */ jsx35("p", { "data-toast-title": true, className: "font-semibold", children: title }),
          /* @__PURE__ */ jsx35("div", { children: message }),
          action && /* @__PURE__ */ jsx35(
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
        /* @__PURE__ */ jsx35(
          "button",
          {
            type: "button",
            "aria-label": "Cerrar aviso",
            onClick: () => onDismiss(id),
            className: "-mt-1 -mr-2 flex size-7 shrink-0 items-center justify-center rounded-full opacity-70 hover:bg-black/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-deva-action",
            children: /* @__PURE__ */ jsx35(CloseIcon, { className: "size-4" })
          }
        )
      ]
    }
  );
}
function ToastProvider({ children, placement = "bottom-right", limit = 4 }) {
  const [entries, setEntries] = useState14([]);
  const counter = useRef10(0);
  const limitRef = useRef10(limit);
  limitRef.current = limit;
  const dismiss = useCallback4((id) => {
    setEntries((current) => id === void 0 ? [] : current.filter((entry) => entry.id !== id));
  }, []);
  const toast = useCallback4((options) => {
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
  const api = useMemo7(() => ({ toast, dismiss }), [toast, dismiss]);
  const region = /* @__PURE__ */ jsx35(
    "div",
    {
      role: "region",
      "aria-label": "Avisos",
      "data-placement": placement,
      className: cx("pointer-events-none fixed z-[1600] flex gap-2", PLACEMENTS[placement]),
      children: entries.map((entry) => /* @__PURE__ */ jsx35(ToastItem, { entry, onDismiss: dismiss }, entry.id))
    }
  );
  return /* @__PURE__ */ jsxs23(ToastContext.Provider, { value: api, children: [
    children,
    createPortal6(region, document.body)
  ] });
}
function useToast() {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast debe usarse dentro de un <ToastProvider>");
  return api;
}

// src/ui/primitives/Checkbox.tsx
import { useEffect as useEffect9, useId as useId8, useRef as useRef11 } from "react";
import { jsx as jsx36, jsxs as jsxs24 } from "react/jsx-runtime";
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
  const ref = useRef11(null);
  useEffect9(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, checked]);
  const filled = checked || indeterminate;
  return /* @__PURE__ */ jsxs24("div", { className, children: [
    /* @__PURE__ */ jsxs24(
      "label",
      {
        className: cx(
          "inline-flex items-center gap-2.5",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        ),
        children: [
          /* @__PURE__ */ jsxs24("span", { className: "relative inline-flex shrink-0", children: [
            /* @__PURE__ */ jsx36(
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
            /* @__PURE__ */ jsx36(
              "span",
              {
                "aria-hidden": true,
                className: cx(
                  "flex size-5 items-center justify-center rounded border-2 transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                  filled ? "border-deva-action bg-deva-action text-deva-on-action" : "border-deva-ink-soft/60 bg-deva-surface",
                  error && !filled && "border-deva-danger"
                ),
                children: filled && /* @__PURE__ */ jsx36(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    className: "size-4",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "3",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: indeterminate ? /* @__PURE__ */ jsx36("path", { d: "M6 12h12" }) : /* @__PURE__ */ jsx36("path", { d: "M5 12.5l4.5 4.5L19 7.5" })
                  }
                )
              }
            )
          ] }),
          label && /* @__PURE__ */ jsx36("span", { className: "text-sm text-deva-ink", children: label })
        ]
      }
    ),
    helperText && /* @__PURE__ */ jsx36("p", { id: helperId, className: cx("mt-1 ml-7 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText })
  ] });
}

// src/ui/primitives/Switch.tsx
import { useId as useId9 } from "react";
import { jsx as jsx37, jsxs as jsxs25 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs25(
    "label",
    {
      className: cx(
        "inline-flex items-start gap-3",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        className
      ),
      children: [
        /* @__PURE__ */ jsxs25("span", { className: "relative mt-0.5 inline-flex shrink-0", children: [
          /* @__PURE__ */ jsx37(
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
          /* @__PURE__ */ jsx37(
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
          /* @__PURE__ */ jsx37(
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
        (label || description) && /* @__PURE__ */ jsxs25("span", { className: "text-sm", children: [
          label && /* @__PURE__ */ jsx37("span", { className: "block font-medium text-deva-ink", children: label }),
          description && /* @__PURE__ */ jsx37("span", { id: descriptionId, className: "block text-deva-ink-soft", children: description })
        ] })
      ]
    }
  );
}

// src/ui/primitives/Textarea.tsx
import { useId as useId10, useLayoutEffect as useLayoutEffect2, useRef as useRef12 } from "react";
import { jsx as jsx38, jsxs as jsxs26 } from "react/jsx-runtime";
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
  const ref = useRef12(null);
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
  return /* @__PURE__ */ jsxs26("div", { className: wrapperClassName, children: [
    /* @__PURE__ */ jsxs26("div", { className: "relative", children: [
      /* @__PURE__ */ jsx38(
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
      /* @__PURE__ */ jsx38(
        "label",
        {
          htmlFor: inputId,
          className: "pointer-events-none absolute top-4 left-3.5 origin-left bg-deva-surface px-1 text-base text-deva-ink-soft transition-all duration-150 peer-focus:top-0 peer-focus:left-3 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-deva-action peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs",
          children: label
        }
      )
    ] }),
    /* @__PURE__ */ jsxs26("div", { className: "mt-1 flex justify-between gap-3 px-3.5 text-xs", children: [
      helperText ? /* @__PURE__ */ jsx38("p", { id: helperId, className: error ? "text-deva-danger" : "text-deva-ink-soft", children: helperText }) : /* @__PURE__ */ jsx38("span", {}),
      showCount && maxLength !== void 0 && /* @__PURE__ */ jsxs26("span", { className: cx("tabular-nums", atLimit ? "text-deva-warn" : "text-deva-ink-soft"), children: [
        value.length,
        " / ",
        maxLength
      ] })
    ] })
  ] });
}

// src/ui/primitives/Badge.tsx
import { jsx as jsx39, jsxs as jsxs27 } from "react/jsx-runtime";
var TONES2 = {
  neutral: {
    soft: "bg-deva-surface-2 text-deva-ink-soft",
    solid: "bg-deva-ink-soft text-deva-surface",
    outline: "border-deva-line text-deva-ink-soft",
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
var SIZES3 = {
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
  return /* @__PURE__ */ jsxs27(
    "span",
    {
      ...rest,
      "data-tone": tone,
      "data-variant": variant,
      "data-size": size,
      className: cx(
        "inline-flex items-center rounded-full border border-transparent font-medium whitespace-nowrap",
        variant === "outline" ? `bg-transparent ${palette.outline}` : palette[variant],
        SIZES3[size],
        className
      ),
      children: [
        dot && /* @__PURE__ */ jsx39("span", { "data-badge-dot": true, "aria-hidden": "true", className: cx("size-1.5 shrink-0 rounded-full", palette.dot) }),
        icon && /* @__PURE__ */ jsx39("span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-4", children: icon }),
        children,
        onRemove && /* @__PURE__ */ jsx39(
          "button",
          {
            type: "button",
            "aria-label": removeLabel,
            onClick: (event) => {
              event.stopPropagation();
              onRemove();
            },
            className: "-mr-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full opacity-70 hover:bg-black/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-deva-action",
            children: /* @__PURE__ */ jsx39(CloseIcon, { className: "size-3" })
          }
        )
      ]
    }
  );
}

// src/ui/primitives/Card.tsx
import { jsx as jsx40, jsxs as jsxs28 } from "react/jsx-runtime";
var PADDINGS = { none: "p-0", sm: "p-3", md: "p-5" };
function Card({
  as = "div",
  padding = "md",
  onClick,
  interactive,
  className,
  onKeyDown,
  children,
  ...rest
}) {
  const Tag = as;
  const isInteractive = interactive != null ? interactive : Boolean(onClick);
  const handleKeyDown = (event) => {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (event.defaultPrevented || event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick == null ? void 0 : onClick();
    }
  };
  return /* @__PURE__ */ jsx40(
    Tag,
    {
      ...rest,
      role: isInteractive ? "button" : rest.role,
      tabIndex: isInteractive ? 0 : rest.tabIndex,
      onClick: isInteractive ? onClick : void 0,
      onKeyDown: isInteractive ? handleKeyDown : onKeyDown,
      className: cx(
        "rounded-deva border border-deva-line bg-deva-surface font-deva text-deva-ink shadow-deva-sm",
        PADDINGS[padding],
        isInteractive && "cursor-pointer transition-shadow hover:shadow-deva-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action",
        className
      ),
      children
    }
  );
}
function CardHeader({ title, description, action, headingLevel = 3, className, ...rest }) {
  const Heading = `h${headingLevel}`;
  return /* @__PURE__ */ jsxs28("div", { ...rest, className: cx("flex items-start justify-between gap-3 px-5 pt-5 pb-2", className), children: [
    /* @__PURE__ */ jsxs28("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsx40(Heading, { className: "text-base font-semibold tracking-[-0.01em] text-deva-ink", children: title }),
      description && /* @__PURE__ */ jsx40("p", { className: "mt-0.5 text-sm text-deva-ink-soft", children: description })
    ] }),
    action && /* @__PURE__ */ jsx40("div", { className: "shrink-0", children: action })
  ] });
}
function CardContent({ className, ...rest }) {
  return /* @__PURE__ */ jsx40("div", { ...rest, className: cx("px-5 py-3 text-sm", className) });
}
function CardFooter({ className, ...rest }) {
  return /* @__PURE__ */ jsx40(
    "div",
    {
      ...rest,
      className: cx("flex flex-wrap items-center justify-end gap-2 border-t border-deva-line px-5 py-3", className)
    }
  );
}

// src/ui/primitives/Skeleton.tsx
import { jsx as jsx41, jsxs as jsxs29 } from "react/jsx-runtime";
var VARIANTS = {
  text: "block h-4 w-full rounded-deva",
  rect: "block rounded-deva",
  circle: "block rounded-full"
};
function Skeleton({ variant = "text", width, height, className, style, ...rest }) {
  const size = { ...style };
  if (width !== void 0) size.width = width;
  if (height !== void 0) size.height = height;
  return /* @__PURE__ */ jsx41(
    "span",
    {
      ...rest,
      "aria-hidden": "true",
      "data-variant": variant,
      style: size,
      className: cx("animate-pulse bg-deva-line motion-reduce:animate-none", VARIANTS[variant], className)
    }
  );
}
function SkeletonText({ lines = 3, className, ...rest }) {
  return /* @__PURE__ */ jsx41("div", { ...rest, className: cx("space-y-2", className), children: Array.from({ length: lines }, (_, index) => /* @__PURE__ */ jsx41(Skeleton, { className: lines > 1 && index === lines - 1 ? "w-3/5" : void 0 }, index)) });
}
function SkeletonGroup({ label = "Cargando\u2026", children, ...rest }) {
  return /* @__PURE__ */ jsxs29("div", { ...rest, role: "status", "aria-busy": "true", children: [
    /* @__PURE__ */ jsx41("span", { className: "sr-only", children: label }),
    children
  ] });
}

// src/ui/components/EmptyState.tsx
import { jsx as jsx42, jsxs as jsxs30 } from "react/jsx-runtime";
var SIZES4 = {
  sm: { box: "gap-1.5 py-6", title: "text-sm", text: "text-xs", icon: "[&>svg]:size-8" },
  md: { box: "gap-2 py-12", title: "text-base", text: "text-sm", icon: "[&>svg]:size-12" }
};
function EmptyState({
  title,
  description,
  icon,
  action,
  size = "md",
  headingLevel = 3,
  className,
  ...rest
}) {
  const Heading = `h${headingLevel}`;
  const s = SIZES4[size];
  return /* @__PURE__ */ jsxs30(
    "div",
    {
      ...rest,
      "data-size": size,
      className: cx("flex flex-col items-center px-4 text-center font-deva text-deva-ink", s.box, className),
      children: [
        icon && /* @__PURE__ */ jsx42("span", { "aria-hidden": "true", className: cx("mb-1 inline-flex text-deva-ink-soft", s.icon), children: icon }),
        /* @__PURE__ */ jsx42(Heading, { className: cx("font-semibold tracking-[-0.01em]", s.title), children: title }),
        description && /* @__PURE__ */ jsx42("p", { className: cx("max-w-sm text-deva-ink-soft", s.text), children: description }),
        action && /* @__PURE__ */ jsx42("div", { className: "mt-2", children: action })
      ]
    }
  );
}

// src/ui/components/Select.tsx
import { useEffect as useEffect12, useId as useId11, useRef as useRef15, useState as useState15 } from "react";
import { createPortal as createPortal7 } from "react-dom";

// src/ui/primitives/listNav.ts
import { useCallback as useCallback5, useEffect as useEffect10, useRef as useRef13 } from "react";
function nextEnabled(disabled, from, step, wrap = true) {
  const count = disabled.length;
  if (count === 0) return -1;
  let index = from === -1 ? step === 1 ? -1 : count : from;
  for (let tried = 0; tried < count; tried += 1) {
    index += step;
    if (index < 0 || index >= count) {
      if (!wrap) return -1;
      index = (index + count) % count;
    }
    if (!disabled[index]) return index;
  }
  return from >= 0 && !disabled[from] ? from : -1;
}
var firstEnabled = (disabled) => disabled.findIndex((isDisabled) => !isDisabled);
function lastEnabled(disabled) {
  for (let index = disabled.length - 1; index >= 0; index -= 1) if (!disabled[index]) return index;
  return -1;
}
function moveBy(disabled, from, step) {
  const count = disabled.length;
  if (count === 0) return -1;
  if (from === -1) return step > 0 ? firstEnabled(disabled) : lastEnabled(disabled);
  const target = Math.min(count - 1, Math.max(0, from + step));
  const direction = step > 0 ? 1 : -1;
  for (let index = target; index >= 0 && index < count; index += direction) if (!disabled[index]) return index;
  for (let index = target; index >= 0 && index < count; index -= direction) if (!disabled[index]) return index;
  return -1;
}
var fold = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
function matchTypeahead(labels, disabled, from, query) {
  const text = fold(query);
  const count = labels.length;
  if (text === "" || count === 0) return -1;
  const repeated = text.length > 0 && text.split("").every((letter) => letter === text[0]);
  const needle = repeated ? text[0] : text;
  const start = repeated ? from + 1 : Math.max(from, 0);
  for (let step = 0; step < count; step += 1) {
    const index = ((start + step) % count + count) % count;
    if (!disabled[index] && fold(labels[index]).startsWith(needle)) return index;
  }
  return -1;
}
function useTypeahead(timeout = 500) {
  const buffer = useRef13("");
  const timer = useRef13(void 0);
  useEffect10(() => () => clearTimeout(timer.current), []);
  const type = useCallback5(
    (letter) => {
      buffer.current += letter;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        buffer.current = "";
      }, timeout);
      return buffer.current;
    },
    [timeout]
  );
  const active = useCallback5(() => buffer.current !== "", []);
  return { type, active };
}
var isTypeaheadKey = (event) => event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

// src/ui/primitives/popup.ts
import { useEffect as useEffect11, useRef as useRef14 } from "react";
function popupStyle(rect, { align = "start", minWidth } = {}) {
  if (!rect) return { position: "fixed", visibility: "hidden" };
  const below = window.innerHeight - rect.bottom;
  const above = rect.top;
  const placeBelow = below >= 200 || below >= above;
  return {
    position: "fixed",
    minWidth,
    maxWidth: "90vw",
    maxHeight: Math.max(120, Math.min(window.innerHeight * 0.4, (placeBelow ? below : above) - 12)),
    ...align === "end" ? { right: window.innerWidth - rect.right } : { left: rect.left },
    ...placeBelow ? { top: rect.bottom + 4 } : { bottom: window.innerHeight - rect.top + 4 }
  };
}
function useClickOutside(active, refs, onOutside) {
  const latest = useRef14({ refs, onOutside });
  latest.current = { refs, onOutside };
  useEffect11(() => {
    if (!active) return void 0;
    const handle = (event) => {
      const target = event.target;
      if (latest.current.refs.some((ref) => {
        var _a;
        return (_a = ref.current) == null ? void 0 : _a.contains(target);
      })) return;
      latest.current.onOutside();
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [active]);
}

// src/ui/components/Select.tsx
import { jsx as jsx43, jsxs as jsxs31 } from "react/jsx-runtime";
function Select({
  label,
  options,
  value,
  onChange,
  placeholder,
  emptyOption,
  error = false,
  helperText,
  disabled = false,
  name,
  id,
  compact = false,
  className
}) {
  const autoId = useId11();
  const baseId = id != null ? id : autoId;
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const listId = `${baseId}-listbox`;
  const helperId = `${baseId}-helper`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const buttonRef = useRef15(null);
  const anchorRef = useRef15(null);
  const popupRef = useRef15(null);
  const [openState, setOpen] = useState15(false);
  const [focused, setFocused] = useState15(false);
  const [highlighted, setHighlighted] = useState15(-1);
  const typeahead = useTypeahead();
  const open = openState && !disabled;
  const entries = emptyOption === void 0 ? [...options] : [{ value: "", label: emptyOption }, ...options];
  const labels = entries.map((entry) => entry.label);
  const disabledFlags = entries.map((entry) => Boolean(entry.disabled));
  const selectedIndex = entries.findIndex((entry) => entry.value === value);
  const displayText = selectedIndex >= 0 ? entries[selectedIndex].label : "";
  const floated = displayText !== "" || open || focused;
  const showPlaceholder = displayText === "" && Boolean(placeholder) && (compact || floated);
  const rect = useAnchorRect(open, anchorRef);
  useEffect12(() => {
    var _a, _b;
    if (!open || highlighted < 0) return;
    (_b = (_a = document.getElementById(optionId(highlighted))) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest" });
  }, [open, highlighted]);
  const close = () => setOpen(false);
  const openList = (start) => {
    setOpen(true);
    setHighlighted(
      start !== void 0 && start >= 0 ? start : selectedIndex >= 0 && !disabledFlags[selectedIndex] ? selectedIndex : firstEnabled(disabledFlags)
    );
  };
  useClickOutside(open, [anchorRef, popupRef], close);
  const choose = (index) => {
    const entry = entries[index];
    if (!entry || entry.disabled) return;
    close();
    if (entry.value !== value) onChange(entry.value);
  };
  const search = (letter, from) => matchTypeahead(labels, disabledFlags, from, typeahead.type(letter));
  const handleKeyDown = (event) => {
    if (disabled) return;
    const { key } = event;
    if (!open) {
      if (key === "Enter" || key === " " || key === "ArrowDown" || key === "ArrowUp") {
        event.preventDefault();
        openList();
      } else if (isTypeaheadKey(event) && key !== " ") {
        event.preventDefault();
        openList(search(key, selectedIndex));
      }
      return;
    }
    switch (key) {
      case "ArrowDown":
        event.preventDefault();
        setHighlighted(nextEnabled(disabledFlags, highlighted, 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setHighlighted(nextEnabled(disabledFlags, highlighted, -1));
        break;
      case "Home":
        event.preventDefault();
        setHighlighted(firstEnabled(disabledFlags));
        break;
      case "End":
        event.preventDefault();
        setHighlighted(lastEnabled(disabledFlags));
        break;
      case "PageDown":
        event.preventDefault();
        setHighlighted(moveBy(disabledFlags, highlighted, 10));
        break;
      case "PageUp":
        event.preventDefault();
        setHighlighted(moveBy(disabledFlags, highlighted, -10));
        break;
      case "Enter":
        event.preventDefault();
        choose(highlighted);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        close();
        break;
      case "Tab":
        close();
        break;
      default:
        if (key === " " && !typeahead.active()) {
          event.preventDefault();
          choose(highlighted);
        } else if (isTypeaheadKey(event)) {
          event.preventDefault();
          const match = search(key, highlighted);
          if (match >= 0) setHighlighted(match);
        }
    }
  };
  const labelClasses = compact ? "sr-only" : cx(
    "pointer-events-none absolute -translate-y-1/2 bg-deva-surface px-1 text-deva-ink-soft transition-all duration-150",
    floated ? "top-0 left-3 text-xs" : "top-1/2 left-3.5 text-base",
    (focused || open) && !error && "text-deva-action",
    error && "text-deva-danger"
  );
  return /* @__PURE__ */ jsxs31("div", { className: cx("w-full", className), children: [
    /* @__PURE__ */ jsxs31("div", { ref: anchorRef, className: "relative", children: [
      /* @__PURE__ */ jsxs31(
        "button",
        {
          ref: buttonRef,
          id: baseId,
          type: "button",
          role: "combobox",
          "aria-haspopup": "listbox",
          "aria-expanded": open,
          "aria-controls": open ? listId : void 0,
          "aria-activedescendant": open && highlighted >= 0 ? optionId(highlighted) : void 0,
          "aria-labelledby": `${labelId} ${valueId}`,
          "aria-invalid": error || void 0,
          "aria-describedby": helperText ? helperId : void 0,
          disabled,
          onClick: () => {
            var _a;
            (_a = buttonRef.current) == null ? void 0 : _a.focus();
            if (open) close();
            else openList();
          },
          onKeyDown: handleKeyDown,
          onKeyUp: (event) => {
            if (event.key === " ") event.preventDefault();
          },
          onFocus: () => setFocused(true),
          onBlur: () => {
            setFocused(false);
            close();
          },
          className: cx(
            "flex w-full items-center justify-between gap-2 rounded-deva border bg-deva-surface pr-3 pl-3.5 text-left text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none disabled:opacity-60",
            compact ? "h-10 text-sm" : "h-14 text-base",
            error ? "border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : cx(
              "hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]",
              open ? "border-deva-action" : "border-deva-ink-soft/50"
            )
          ),
          children: [
            /* @__PURE__ */ jsx43("span", { id: valueId, className: cx("block truncate", showPlaceholder && "text-deva-ink-soft"), children: displayText || (showPlaceholder ? placeholder : "") }),
            /* @__PURE__ */ jsx43(
              ChevronDownIcon,
              {
                className: cx("size-4 shrink-0 text-deva-ink-soft transition-transform duration-150", open && "rotate-180")
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx43("span", { id: labelId, className: labelClasses, children: label }),
      name && /* @__PURE__ */ jsx43("input", { type: "hidden", name, value })
    ] }),
    helperText && /* @__PURE__ */ jsx43("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText }),
    open && createPortal7(
      /* @__PURE__ */ jsx43(
        "div",
        {
          ref: popupRef,
          style: popupStyle(rect, { minWidth: rect == null ? void 0 : rect.width }),
          className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
          onMouseDown: (event) => event.preventDefault(),
          children: /* @__PURE__ */ jsx43("ul", { id: listId, role: "listbox", "aria-labelledby": labelId, children: entries.map((entry, index) => {
            const isSelected = index === selectedIndex;
            return /* @__PURE__ */ jsx43(
              "li",
              {
                id: optionId(index),
                role: "option",
                "aria-selected": isSelected,
                "aria-disabled": entry.disabled || void 0,
                onMouseMove: () => {
                  if (!entry.disabled) setHighlighted(index);
                },
                onClick: () => choose(index),
                className: cx(
                  "px-4 py-2 text-sm",
                  entry.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                  index === highlighted && "bg-deva-surface-2",
                  isSelected && "font-semibold text-deva-action"
                ),
                children: entry.label
              },
              `${entry.value}-${index}`
            );
          }) })
        }
      ),
      document.body
    )
  ] });
}

// src/ui/components/Tabs.tsx
import {
  createContext as createContext2,
  useContext as useContext2,
  useId as useId12,
  useRef as useRef16,
  useState as useState16
} from "react";
import { jsx as jsx44, jsxs as jsxs32 } from "react/jsx-runtime";
var TabsContext = createContext2(null);
function TabPanel({ value, children, className }) {
  const context = useContext2(TabsContext);
  if (!context) throw new Error("<TabPanel> tiene que estar dentro de <Tabs>.");
  if (value !== context.value || !context.known(value)) return null;
  return /* @__PURE__ */ jsx44(
    "div",
    {
      role: "tabpanel",
      id: context.panelId(value),
      "aria-labelledby": context.tabId(value),
      tabIndex: 0,
      className: cx(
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
  renderPanel,
  children,
  className
}) {
  const baseId = useId12();
  const tabId = (id) => `${baseId}-tab-${id}`;
  const panelId = (id) => `${baseId}-panel-${id}`;
  const listRef = useRef16(null);
  const [focusedId, setFocusedId] = useState16(null);
  const vertical = orientation === "vertical";
  const disabledFlags = tabs.map((tab) => Boolean(tab.disabled));
  const selected = tabs.find((tab) => tab.id === value);
  const focusedTab = tabs.find((tab) => tab.id === focusedId && !tab.disabled);
  const stopTab = focusedTab != null ? focusedTab : selected && !selected.disabled ? selected : tabs[firstEnabled(disabledFlags)];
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
        moveTo(nextEnabled(disabledFlags, current, 1));
        break;
      case backward:
        event.preventDefault();
        moveTo(nextEnabled(disabledFlags, current, -1));
        break;
      case "Home":
        event.preventDefault();
        moveTo(firstEnabled(disabledFlags));
        break;
      case "End":
        event.preventDefault();
        moveTo(lastEnabled(disabledFlags));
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
  return /* @__PURE__ */ jsx44(TabsContext.Provider, { value: context, children: /* @__PURE__ */ jsxs32("div", { className: cx(vertical && "flex gap-4", className), children: [
    /* @__PURE__ */ jsx44(
      "div",
      {
        ref: listRef,
        role: "tablist",
        "aria-label": label,
        "aria-orientation": orientation,
        onKeyDown: handleKeyDown,
        onBlur: handleBlur,
        className: cx(
          "flex",
          vertical ? "flex-col border-r border-deva-line" : "flex-wrap border-b border-deva-line"
        ),
        children: tabs.map((tab) => {
          const isSelected = tab.id === value;
          return /* @__PURE__ */ jsxs32(
            "button",
            {
              id: tabId(tab.id),
              type: "button",
              role: "tab",
              "aria-selected": isSelected,
              "aria-controls": panelId(tab.id),
              tabIndex: (stopTab == null ? void 0 : stopTab.id) === tab.id ? 0 : -1,
              disabled: tab.disabled,
              onFocus: () => setFocusedId(tab.id),
              onClick: () => select(tab.id),
              className: cx(
                "inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-50",
                vertical ? "-mr-px justify-start border-r-2" : "-mb-px border-b-2",
                isSelected ? "border-deva-action text-deva-action" : "border-transparent text-deva-ink-soft hover:text-deva-ink"
              ),
              children: [
                /* @__PURE__ */ jsx44("span", { children: tab.label }),
                tab.badge !== void 0 && tab.badge !== null && tab.badge !== false && /* @__PURE__ */ jsx44(Badge, { size: "sm", tone: isSelected ? "info" : "neutral", children: tab.badge })
              ]
            },
            tab.id
          );
        })
      }
    ),
    selected && renderPanel && /* @__PURE__ */ jsx44(
      "div",
      {
        role: "tabpanel",
        id: panelId(selected.id),
        "aria-labelledby": tabId(selected.id),
        tabIndex: 0,
        className: cx(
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
import { useEffect as useEffect13, useId as useId13, useRef as useRef17, useState as useState17 } from "react";
import { createPortal as createPortal8 } from "react-dom";
import { Fragment as Fragment5, jsx as jsx45, jsxs as jsxs33 } from "react/jsx-runtime";
function Menu({ trigger, triggerLabel, items, align = "start", disabled = false, triggerClassName }) {
  const baseId = useId13();
  const triggerId = `${baseId}-trigger`;
  const menuId = `${baseId}-menu`;
  const triggerRef = useRef17(null);
  const menuRef = useRef17(null);
  const pendingFocus = useRef17("first");
  const [openState, setOpen] = useState17(false);
  const typeahead = useTypeahead();
  const open = openState && !disabled;
  const actions = items.filter((entry) => entry !== "separator");
  const disabledFlags = actions.map((action) => Boolean(action.disabled));
  const rect = useAnchorRect(open, triggerRef);
  const nodes = () => {
    var _a, _b;
    return Array.from((_b = (_a = menuRef.current) == null ? void 0 : _a.querySelectorAll('[role="menuitem"]')) != null ? _b : []);
  };
  const currentIndex = () => nodes().indexOf(document.activeElement);
  const focusItem = (index) => {
    var _a;
    return (_a = nodes()[index]) == null ? void 0 : _a.focus();
  };
  const ready = open && rect !== null;
  useEffect13(() => {
    var _a;
    if (!ready) return;
    const index = pendingFocus.current === "last" ? lastEnabled(disabledFlags) : firstEnabled(disabledFlags);
    (_a = index >= 0 ? nodes()[index] : menuRef.current) == null ? void 0 : _a.focus();
  }, [ready]);
  const openAt = (which) => {
    pendingFocus.current = which;
    setOpen(true);
  };
  const closeToTrigger = () => {
    var _a;
    setOpen(false);
    (_a = triggerRef.current) == null ? void 0 : _a.focus();
  };
  useClickOutside(open, [triggerRef, menuRef], () => setOpen(false));
  const activate = (index) => {
    const action = actions[index];
    if (!action || action.disabled) return;
    closeToTrigger();
    action.onSelect();
  };
  const handleTriggerKeyDown = (event) => {
    if (disabled) return;
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault();
      openAt("first");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAt("last");
    }
  };
  const handleMenuKeyDown = (event) => {
    const current = currentIndex();
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusItem(nextEnabled(disabledFlags, current, 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        focusItem(nextEnabled(disabledFlags, current, -1));
        break;
      case "Home":
        event.preventDefault();
        focusItem(firstEnabled(disabledFlags));
        break;
      case "End":
        event.preventDefault();
        focusItem(lastEnabled(disabledFlags));
        break;
      case "Enter":
        event.preventDefault();
        activate(current);
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        closeToTrigger();
        break;
      case "Tab":
        closeToTrigger();
        break;
      default:
        if (event.key === " " && !typeahead.active()) {
          event.preventDefault();
          activate(current);
        } else if (isTypeaheadKey(event)) {
          event.preventDefault();
          const match = matchTypeahead(
            actions.map((action) => action.label),
            disabledFlags,
            current,
            typeahead.type(event.key)
          );
          focusItem(match);
        }
    }
  };
  const handleMenuBlur = (event) => {
    var _a;
    const next = event.relatedTarget;
    if (((_a = menuRef.current) == null ? void 0 : _a.contains(next)) || triggerRef.current === next) return;
    setOpen(false);
  };
  let actionIndex = -1;
  return /* @__PURE__ */ jsxs33(Fragment5, { children: [
    /* @__PURE__ */ jsx45(
      "button",
      {
        ref: triggerRef,
        id: triggerId,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? menuId : void 0,
        "aria-label": triggerLabel,
        disabled,
        onClick: () => {
          if (open) setOpen(false);
          else openAt("first");
        },
        onKeyDown: handleTriggerKeyDown,
        onKeyUp: (event) => {
          if (event.key === " ") event.preventDefault();
        },
        className: cx(
          "inline-flex items-center gap-2 rounded-deva px-3 py-2 text-sm font-medium text-deva-ink transition-colors duration-150 hover:bg-deva-surface-2 focus-visible:outline-2 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-60",
          triggerClassName
        ),
        children: trigger
      }
    ),
    open && createPortal8(
      /* @__PURE__ */ jsx45(
        "div",
        {
          ref: menuRef,
          id: menuId,
          role: "menu",
          "aria-labelledby": triggerId,
          tabIndex: -1,
          style: popupStyle(rect, { align, minWidth: "11rem" }),
          onKeyDown: handleMenuKeyDown,
          onBlur: handleMenuBlur,
          className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md outline-none",
          children: items.map((entry, position) => {
            if (entry === "separator") {
              return /* @__PURE__ */ jsx45("div", { role: "separator", className: "my-1 h-px bg-deva-line" }, `separator-${position}`);
            }
            actionIndex += 1;
            const index = actionIndex;
            return /* @__PURE__ */ jsxs33(
              "div",
              {
                role: "menuitem",
                tabIndex: -1,
                "aria-disabled": entry.disabled || void 0,
                onClick: () => activate(index),
                onMouseMove: (event) => {
                  if (!entry.disabled && document.activeElement !== event.currentTarget) event.currentTarget.focus();
                },
                className: cx(
                  "flex w-full items-center gap-2 px-3 py-2 text-sm outline-none focus:bg-deva-surface-2",
                  entry.tone === "danger" ? "text-deva-danger" : "text-deva-ink",
                  entry.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                ),
                children: [
                  entry.icon && /* @__PURE__ */ jsx45("span", { "aria-hidden": "true", className: "inline-flex shrink-0 [&>svg]:size-4", children: entry.icon }),
                  /* @__PURE__ */ jsx45("span", { children: entry.label })
                ]
              },
              entry.id
            );
          })
        }
      ),
      document.body
    )
  ] });
}

// src/ui/components/Pagination.tsx
import { jsx as jsx46, jsxs as jsxs34 } from "react/jsx-runtime";
var range = (start, end) => Array.from({ length: Math.max(end - start + 1, 0) }, (_, i) => start + i);
function pageItems(count, page, siblingCount = 1, boundaryCount = 1) {
  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(Math.max(count - boundaryCount + 1, boundaryCount + 1), count);
  const siblingsStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2
  );
  const siblingsEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : count - 1
  );
  const items = [...startPages];
  if (siblingsStart > boundaryCount + 2) items.push("start-ellipsis");
  else if (boundaryCount + 1 < count - boundaryCount) items.push(boundaryCount + 1);
  items.push(...range(siblingsStart, siblingsEnd));
  if (siblingsEnd < count - boundaryCount - 1) items.push("end-ellipsis");
  else if (count - boundaryCount > boundaryCount) items.push(count - boundaryCount);
  items.push(...endPages);
  return items;
}
var formatNumber = (value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var buttonBase = "inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-deva-action disabled:cursor-not-allowed disabled:opacity-40";
function Pagination({
  page,
  pageCount,
  onChange,
  siblingCount = 1,
  boundaryCount = 1,
  pageSize,
  total,
  disabled = false,
  className
}) {
  const items = pageItems(pageCount, page, siblingCount, boundaryCount);
  const showSummary = pageSize !== void 0 && total !== void 0;
  const from = (page - 1) * (pageSize != null ? pageSize : 0) + 1;
  const to = Math.min(page * (pageSize != null ? pageSize : 0), total != null ? total : 0);
  return /* @__PURE__ */ jsxs34("div", { className: "flex flex-wrap items-center justify-between gap-3 font-deva", children: [
    showSummary && /* @__PURE__ */ jsx46("p", { "aria-live": "polite", className: "text-sm text-deva-ink-soft", children: total === 0 ? "0 de 0" : `${formatNumber(from)}\u2013${formatNumber(to)} de ${formatNumber(total)}` }),
    /* @__PURE__ */ jsx46("nav", { "aria-label": "Paginaci\xF3n", className, children: /* @__PURE__ */ jsxs34("ul", { className: "flex flex-wrap items-center gap-1", children: [
      /* @__PURE__ */ jsx46("li", { children: /* @__PURE__ */ jsx46(
        "button",
        {
          type: "button",
          "aria-label": "P\xE1gina anterior",
          disabled: disabled || page <= 1,
          onClick: () => onChange(page - 1),
          className: cx(buttonBase, "text-deva-ink hover:bg-deva-surface-2"),
          children: /* @__PURE__ */ jsx46(ChevronRightIcon, { className: "size-4 rotate-180" })
        }
      ) }),
      items.map(
        (item) => typeof item === "number" ? /* @__PURE__ */ jsx46("li", { children: /* @__PURE__ */ jsx46(
          "button",
          {
            type: "button",
            "aria-label": item === page ? `P\xE1gina ${item}` : `Ir a la p\xE1gina ${item}`,
            "aria-current": item === page ? "page" : void 0,
            disabled,
            onClick: () => {
              if (item !== page) onChange(item);
            },
            className: cx(
              buttonBase,
              item === page ? "bg-deva-action text-deva-on-action" : "text-deva-ink hover:bg-deva-surface-2"
            ),
            children: item
          }
        ) }, item) : /* @__PURE__ */ jsx46("li", { className: "inline-flex h-9 min-w-9 items-center justify-center text-deva-ink-soft", children: "\u2026" }, item)
      ),
      /* @__PURE__ */ jsx46("li", { children: /* @__PURE__ */ jsx46(
        "button",
        {
          type: "button",
          "aria-label": "P\xE1gina siguiente",
          disabled: disabled || page >= pageCount,
          onClick: () => onChange(page + 1),
          className: cx(buttonBase, "text-deva-ink hover:bg-deva-surface-2"),
          children: /* @__PURE__ */ jsx46(ChevronRightIcon, { className: "size-4" })
        }
      ) })
    ] }) })
  ] });
}
export {
  Alert,
  AuthLayout,
  Badge,
  BiochemistAutocomplete,
  BrandLockup,
  Button,
  Calendar,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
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
  EmptyState,
  EyeIcon,
  FileDropzone,
  FilterIcon,
  FilterToolbar,
  InsuranceAutocomplete,
  InsuranceMultiAutocomplete,
  ListPage,
  LockIcon,
  LoginForm,
  Menu,
  MultiCombobox,
  Pagination,
  PasswordField,
  PasswordInput,
  PatientDniAutocomplete,
  SearchField,
  SearchIcon,
  SegmentedControl,
  Select,
  Sheet,
  Skeleton,
  SkeletonGroup,
  SkeletonText,
  Spinner,
  StatusDot,
  StudyAutocomplete,
  StudyMultiAutocomplete,
  Switch,
  TabPanel,
  Tabs,
  TextField,
  Textarea,
  Tip,
  ToastProvider,
  UploadIcon,
  UserIcon,
  WarnIcon,
  WorksheetAutocomplete,
  WorksheetMultiAutocomplete,
  useComboboxText,
  useToast
};
