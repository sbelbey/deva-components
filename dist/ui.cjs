"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/ui/index.ts
var ui_exports = {};
__export(ui_exports, {
  Alert: () => Alert,
  AuthLayout: () => AuthLayout,
  BiochemistAutocomplete: () => BiochemistAutocomplete,
  BrandLockup: () => BrandLockup,
  Button: () => Button,
  Calendar: () => Calendar,
  Cell: () => Cell,
  Checkbox: () => Checkbox,
  ChevronDownIcon: () => ChevronDownIcon,
  ChevronRightIcon: () => ChevronRightIcon,
  CloseIcon: () => CloseIcon,
  ColorModeSwitch: () => ColorModeSwitch,
  Combobox: () => Combobox,
  ConfirmDialog: () => ConfirmDialog,
  DataTable: () => DataTable,
  DatePicker: () => DatePicker,
  DiagnosisAutocomplete: () => DiagnosisAutocomplete,
  Dialog: () => Dialog,
  DoctorAutocomplete: () => DoctorAutocomplete,
  EyeIcon: () => EyeIcon,
  FileDropzone: () => FileDropzone,
  FilterIcon: () => FilterIcon,
  FilterToolbar: () => FilterToolbar,
  InsuranceAutocomplete: () => InsuranceAutocomplete,
  InsuranceMultiAutocomplete: () => InsuranceMultiAutocomplete,
  ListPage: () => ListPage,
  LockIcon: () => LockIcon,
  LoginForm: () => LoginForm,
  MultiCombobox: () => MultiCombobox,
  PasswordField: () => PasswordField,
  PasswordInput: () => PasswordInput,
  PatientDniAutocomplete: () => PatientDniAutocomplete,
  SearchField: () => SearchField,
  SearchIcon: () => SearchIcon,
  SegmentedControl: () => SegmentedControl,
  Spinner: () => Spinner,
  StatusDot: () => StatusDot,
  StudyAutocomplete: () => StudyAutocomplete,
  StudyMultiAutocomplete: () => StudyMultiAutocomplete,
  Switch: () => Switch,
  TextField: () => TextField,
  Textarea: () => Textarea,
  Tip: () => Tip,
  UploadIcon: () => UploadIcon,
  UserIcon: () => UserIcon,
  WarnIcon: () => WarnIcon,
  WorksheetAutocomplete: () => WorksheetAutocomplete,
  WorksheetMultiAutocomplete: () => WorksheetMultiAutocomplete,
  useComboboxText: () => useComboboxText
});
module.exports = __toCommonJS(ui_exports);

// src/ui/primitives/cx.ts
function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

// src/ui/primitives/Alert.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var tones = {
  error: "bg-deva-danger-bg text-deva-danger",
  warn: "bg-deva-warn-bg text-deva-warn",
  ok: "bg-deva-ok-bg text-deva-ok"
};
function Alert({ tone = "error", children, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: tone === "error" ? "alert" : "status", className: cx("rounded-deva px-4 py-3 text-sm", tones[tone], className), children });
}

// src/ui/primitives/Button.tsx
var import_react = require("react");

// src/ui/primitives/Spinner.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Spinner({ label = "Cargando", className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("svg", { role: "img", "aria-label": label, viewBox: "0 0 24 24", fill: "none", className: cx("size-5 animate-spin", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("circle", { cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeOpacity: "0.25", strokeWidth: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M21 12a9 9 0 00-9-9", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
  ] });
}

// src/ui/primitives/Button.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var variants = {
  solid: "bg-deva-action font-bold text-deva-on-action hover:brightness-110",
  quiet: "font-semibold text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink"
};
var Button = (0, import_react.forwardRef)(function Button2({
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      children: loading ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Spinner, { label: loadingLabel }) : children
    }
  );
});

// src/ui/primitives/ColorModeSwitch.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Sun() {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("svg", { viewBox: "0 0 24 24", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": true, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" })
  ] });
}
function Moon() {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 24 24", className: "size-3.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" }) });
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
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "span",
          {
            className: cx(
              "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-deva-line transition-colors duration-200",
              dark ? "bg-deva-chip-bg" : "bg-deva-surface-2"
            ),
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "span",
              {
                className: cx(
                  "absolute left-0.5 flex size-6 items-center justify-center rounded-full shadow-deva-sm transition-transform duration-200 ease-out motion-reduce:transition-none",
                  dark ? "translate-x-5 bg-deva-action text-deva-on-action" : "translate-x-0 bg-deva-surface text-deva-warn"
                ),
                children: dark ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Moon, {}) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Sun, {})
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: cx(hideLabel && "sr-only"), children: label })
      ]
    }
  );
}

// src/ui/primitives/icons.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Icon({ children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
    off && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M3 3l18 18" })
  ] });
}
function UserIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "12", cy: "8", r: "4" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" })
  ] });
}
function LockIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M8 11V7a4 4 0 018 0v4" })
  ] });
}
function SearchIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "11", cy: "11", r: "7" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M20 20l-3.5-3.5" })
  ] });
}
function CloseIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }) });
}
function ChevronRightIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M9 6l6 6-6 6" }) });
}
function ChevronDownIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ...props, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M6 9l6 6 6-6" }) });
}
function FilterIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "16", cy: "6", r: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "10", cy: "12", r: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "18", cy: "18", r: "2" })
  ] });
}
function UploadIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M14 3v5h5M12 17v-6M9.5 13.5L12 11l2.5 2.5" })
  ] });
}
function WarnIcon(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Icon, { ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M12 3l10 18H2z" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M12 10v5M12 18h0" })
  ] });
}

// src/ui/primitives/FileDropzone.tsx
var import_react2 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
function FileDropzone({
  label,
  accept,
  extension,
  onFile,
  onReject,
  rejectMessage = "Ese tipo de archivo no se puede leer.",
  busy = false,
  title = "Arrastr\xE1 el archivo ac\xE1",
  hint = /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
    "o ",
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { className: "font-semibold text-deva-ink", children: "elegilo desde tu computadora" })
  ] }),
  busyTitle = "Leyendo el archivo\u2026",
  className
}) {
  const inputRef = (0, import_react2.useRef)(null);
  const [dragging, setDragging] = (0, import_react2.useState)(false);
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
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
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
          busy ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Spinner, { label: busyTitle, className: "size-9 text-deva-action" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "flex size-14 items-center justify-center rounded-full bg-deva-surface-2 text-deva-action", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(UploadIcon, { className: "size-7" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-base font-semibold text-deva-ink", children: busy ? busyTitle : title }),
          !busy && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-sm text-deva-ink-soft", children: hint })
        ]
      }
    )
  ] });
}

// src/ui/primitives/SearchField.tsx
var import_react3 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var SearchField = (0, import_react3.forwardRef)(function SearchField2({ value, onChange, label, clearLabel = "Borrar b\xFAsqueda", wrapperClassName, className, ...props }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: cx("relative w-full max-w-[440px]", wrapperClassName), children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SearchIcon, { className: "pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-deva-ink-soft" }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
    value && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "button",
      {
        type: "button",
        "aria-label": clearLabel,
        onClick: () => onChange(""),
        className: "absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(CloseIcon, { className: "size-4" })
      }
    )
  ] });
});

// src/ui/primitives/SegmentedControl.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function SegmentedControl({
  label,
  value,
  options,
  onChange,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "div",
    {
      role: "group",
      "aria-label": label,
      className: cx("inline-flex flex-wrap gap-1 rounded-[10px] bg-deva-surface-2 p-1", className),
      children: options.map((option) => {
        const selected = option.value === value;
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
var import_jsx_runtime9 = require("react/jsx-runtime");
var dots = {
  ok: "bg-deva-ok",
  warn: "bg-deva-warn",
  danger: "bg-deva-danger",
  muted: "bg-deva-ink-soft/50"
};
function StatusDot({ tone = "muted", children, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: cx("inline-flex items-center gap-2 text-sm font-medium text-deva-ink", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { "aria-hidden": true, className: cx("size-2 shrink-0 rounded-full", dots[tone]) }),
    children
  ] });
}

// src/ui/primitives/PasswordInput.tsx
var import_react4 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var PasswordInput = (0, import_react4.forwardRef)(function PasswordInput2({ className, wrapperClassName, showLabel = "Mostrar contrase\xF1a", hideLabel = "Ocultar contrase\xF1a", disabled, ...props }, ref) {
  const [visible, setVisible] = (0, import_react4.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: cx("relative", wrapperClassName), children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "button",
      {
        type: "button",
        disabled,
        tabIndex: -1,
        onClick: () => setVisible((value) => !value),
        "aria-label": visible ? hideLabel : showLabel,
        "aria-pressed": visible,
        className: "absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-deva text-deva-ink-soft hover:text-deva-ink disabled:opacity-50",
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(EyeIcon, { off: visible, className: "size-4" })
      }
    )
  ] });
});

// src/ui/primitives/TextField.tsx
var import_react5 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var helperColors = { default: "text-deva-ink-soft", warn: "text-deva-warn", error: "text-deva-danger" };
var TextField = (0, import_react5.forwardRef)(function TextField2({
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
  const autoId = (0, import_react5.useId)();
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const invalid = helperTone === "error";
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: wrapperClassName, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "relative", children: [
      startIcon && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft", children: startIcon }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
      endAdornment && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "absolute top-1/2 right-2 -translate-y-1/2", children: endAdornment })
    ] }),
    helper && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", helperColors[helperTone]), children: helper })
  ] });
});

// src/ui/primitives/Tip.tsx
var import_react6 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
function Tip({ content, children, className }) {
  const id = (0, import_react6.useId)();
  const [pinned, setPinned] = (0, import_react6.useState)(false);
  if (!content) return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children });
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: cx("group relative inline-flex", className), onMouseLeave: () => setPinned(false), children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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
var import_jsx_runtime13 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex min-h-screen bg-deva-bg font-deva", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
      "aside",
      {
        className: "relative hidden min-w-0 flex-1 items-center justify-center overflow-hidden md:flex",
        style: { backgroundImage: BRAND_GRADIENT },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { "aria-hidden": true, className: "absolute inset-0 hidden bg-[rgba(10,20,40,0.35)] [[data-theme=dark]_&]:block" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "relative flex flex-col items-center gap-5 px-10 text-center", children: [
            brand,
            tagline && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "max-w-xs text-sm font-medium text-white/90", children: tagline })
          ] }),
          panelFooter && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "absolute inset-x-0 bottom-8 text-center text-xs font-medium text-white/85", children: panelFooter })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("main", { className: "relative flex w-full shrink-0 items-center justify-center overflow-y-auto px-6 py-16 sm:px-10 md:w-[45%]", children: [
      topRight && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "absolute top-5 right-6", children: topRight }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: cx("w-full", wide ? "max-w-[640px]" : "max-w-[400px]"), children: [
        mobileBrand && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "mb-8 text-deva-ink-soft md:hidden", children: mobileBrand }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h1", { className: "text-[2rem] font-bold tracking-[-0.02em] text-deva-ink", children: title }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "mt-1 text-sm text-deva-ink-soft", children: subtitle }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "mt-8", children })
      ] })
    ] })
  ] });
}

// src/ui/components/BrandLockup.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
function BrandLockup({
  product,
  tone,
  logos,
  stacked = false,
  className,
  logoClassName = "h-7",
  textClassName = "text-lg"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    "span",
    {
      className: cx("inline-flex shrink-0", stacked ? "flex-col items-end gap-3" : "items-center gap-3", className),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("img", { src: tone === "white" ? logos.white : logos.blue, alt: "DEVA", className: logoClassName }),
        product && !stacked && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { "aria-hidden": true, className: "h-6 w-px bg-current opacity-55" }),
        product && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: cx("leading-none font-semibold tracking-[-0.01em]", textClassName), children: product })
      ]
    }
  );
}

// src/ui/components/DataTable.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function Cell({ primary, secondary }) {
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "text-sm font-semibold text-deva-ink", children: primary }),
    secondary && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "text-xs text-deva-ink-soft", children: secondary })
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
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "relative overflow-hidden rounded-xl border border-deva-line bg-deva-surface", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "absolute inset-x-0 top-0 h-0.5 overflow-hidden", children: loading && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "h-full w-1/3 animate-pulse bg-deva-action" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("table", { "aria-label": label, className: "w-full min-w-[760px] border-collapse text-left", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { className: "border-b border-deva-line", children: [
        columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "th",
          {
            scope: "col",
            className: cx("px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-deva-ink-soft", column.className),
            children: column.header
          },
          column.key
        )),
        onRowClick && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { "aria-hidden": true, className: "w-12" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tbody", { children: [
        rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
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
              columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: cx("px-4 py-3 align-top", column.className), children: column.cell(row) }, column.key)),
              onRowClick && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "pr-3 text-deva-ink-soft/60", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ChevronRightIcon, { className: "size-4" }) })
            ]
          },
          rowKey(row)
        )),
        rows.length === 0 && !loading && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { colSpan: span, className: "px-4 py-12 text-center", children: empty != null ? empty : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "text-base font-semibold text-deva-ink", children: "No hay resultados" }) }) })
      ] })
    ] }) }),
    footer && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "border-t border-deva-line px-4 py-2.5 text-sm text-deva-ink-soft", children: footer })
  ] });
}

// src/ui/components/FilterToolbar.tsx
var import_react7 = require("react");
var import_jsx_runtime16 = require("react/jsx-runtime");
function FilterToolbar({
  search,
  primaryFilter,
  moreFilters,
  activeMoreFilters = 0,
  onClearMoreFilters,
  filtersLabel = "Filtros",
  clearLabel = "Limpiar filtros"
}) {
  const [open, setOpen] = (0, import_react7.useState)(false);
  const panelId = (0, import_react7.useId)();
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "mb-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-wrap items-center gap-3", children: [
      search,
      primaryFilter,
      moreFilters && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
        "button",
        {
          type: "button",
          "aria-expanded": open,
          "aria-controls": panelId,
          "aria-label": activeMoreFilters > 0 ? `${filtersLabel} (${activeMoreFilters} en uso)` : filtersLabel,
          onClick: () => setOpen((current) => !current),
          className: "ml-auto inline-flex h-10 items-center gap-2 rounded-deva px-3 text-sm font-medium text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "relative", children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(FilterIcon, { className: "size-5" }),
              activeMoreFilters > 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                "span",
                {
                  "aria-hidden": true,
                  className: "absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-deva-action text-[10px] font-bold text-deva-on-action",
                  children: activeMoreFilters
                }
              )
            ] }),
            filtersLabel,
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", open && "rotate-180") })
          ]
        }
      )
    ] }),
    moreFilters && open && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
      "div",
      {
        id: panelId,
        className: "mt-3 flex flex-wrap items-center gap-3 rounded-[10px] border border-deva-line bg-deva-surface p-4",
        children: [
          moreFilters,
          activeMoreFilters > 0 && onClearMoreFilters && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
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
var import_jsx_runtime17 = require("react/jsx-runtime");
function ListPage({ title, subtitle, actions, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "min-h-full bg-deva-bg px-4 py-4 font-deva text-deva-ink md:px-8 md:py-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("header", { className: "mb-6 flex flex-wrap items-end justify-between gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h1", { className: "text-[1.75rem] leading-tight font-bold tracking-[-0.02em]", children: title }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mt-1 text-sm text-deva-ink-soft", children: subtitle })
      ] }),
      actions
    ] }),
    children
  ] });
}

// src/ui/components/LoginForm.tsx
var import_react9 = require("react");

// src/ui/components/PasswordField.tsx
var import_react8 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var PasswordField = (0, import_react8.forwardRef)(function PasswordField2({
  showLabel = "Mostrar contrase\xF1a",
  hideLabel = "Ocultar contrase\xF1a",
  capsLockMessage = "Bloq May\xFAs est\xE1 activado",
  helper,
  helperTone,
  startIcon = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(LockIcon, {}),
  onKeyDown,
  onKeyUp,
  onBlur,
  ...props
}, ref) {
  const [visible, setVisible] = (0, import_react8.useState)(false);
  const [capsLock, setCapsLock] = (0, import_react8.useState)(false);
  const detect = (event) => setCapsLock(event.getModifierState("CapsLock"));
  const showCaps = capsLock && !(helper && helperTone === "error");
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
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
      endAdornment: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
        "button",
        {
          type: "button",
          tabIndex: -1,
          disabled: props.disabled,
          onClick: () => setVisible((value) => !value),
          "aria-label": visible ? hideLabel : showLabel,
          "aria-pressed": visible,
          className: "flex size-9 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 disabled:opacity-50",
          children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(EyeIcon, { off: visible })
        }
      ),
      ...props
    }
  );
});

// src/ui/components/LoginForm.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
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
  const [username, setUsername] = (0, import_react9.useState)("");
  const [password, setPassword] = (0, import_react9.useState)("");
  const [submitting, setSubmitting] = (0, import_react9.useState)(false);
  const [localError, setLocalError] = (0, import_react9.useState)(null);
  const inFlight = (0, import_react9.useRef)(false);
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
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("form", { onSubmit: handleSubmit, noValidate: true, className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      TextField,
      {
        label: usernameLabel,
        startIcon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(UserIcon, {}),
        value: username,
        onChange: (event) => setUsername(event.target.value),
        autoComplete: "username",
        autoCapitalize: "none",
        spellCheck: false,
        autoFocus: true
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        PasswordField,
        {
          label: passwordLabel,
          value: password,
          onChange: (event) => setPassword(event.target.value),
          autoComplete: "current-password"
        }
      ),
      forgotPassword && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "text-right text-xs", children: forgotPassword }),
      passwordHint && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "ml-3.5 text-xs text-deva-ink-soft", children: passwordHint })
    ] }),
    shownError && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Alert, { children: shownError }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, { type: "submit", fullWidth: true, loading: loading != null ? loading : submitting, loadingLabel, children: submitLabel }),
    footer
  ] });
}

// src/ui/autocomplete/Combobox.tsx
var import_react11 = require("react");
var import_react_dom = require("react-dom");

// src/ui/primitives/useAnchorRect.ts
var import_react10 = require("react");
function useAnchorRect(open, anchor) {
  const [rect, setRect] = (0, import_react10.useState)(null);
  (0, import_react10.useLayoutEffect)(() => {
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
var import_jsx_runtime20 = require("react/jsx-runtime");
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
  const autoId = (0, import_react11.useId)();
  const baseId = id != null ? id : autoId;
  const listId = `${baseId}-listbox`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const innerRef = (0, import_react11.useRef)(null);
  const anchorRef = (0, import_react11.useRef)(null);
  const listRef = (0, import_react11.useRef)(null);
  const firstFocus = (0, import_react11.useRef)(true);
  const setRefs = (0, import_react11.useCallback)(
    (node) => {
      innerRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) inputRef.current = node;
    },
    [inputRef]
  );
  const [open, setOpen] = (0, import_react11.useState)(false);
  const [focused, setFocused] = (0, import_react11.useState)(false);
  const [highlightedKey, setHighlightedKey] = (0, import_react11.useState)(null);
  const { options } = search;
  const valueId = value === null || value === void 0 || value === "" ? null : String(value);
  const selected = valueId ? search.getOptionById(valueId) : void 0;
  const inputLabel = (0, import_react11.useCallback)(
    (option) => getInputLabel ? getInputLabel(option) : option.label,
    [getInputLabel]
  );
  const selectedText = selected ? inputLabel(selected) : freeSolo && showUnknownValue && valueId ? valueId : "";
  const highlightedIndex = highlightedKey === null ? -1 : options.findIndex((option) => optionKey(option) === highlightedKey);
  const textRef = (0, import_react11.useRef)(text);
  textRef.current = text;
  const onInputChangeRef = (0, import_react11.useRef)(onInputChange);
  onInputChangeRef.current = onInputChange;
  const valueKey = `${selected ? optionKey(selected) : ""}|${valueId != null ? valueId : ""}`;
  const previousValueKey = (0, import_react11.useRef)(void 0);
  (0, import_react11.useEffect)(() => {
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
  (0, import_react11.useEffect)(() => {
    if (highlightedKey !== null && highlightedIndex === -1) setHighlightedKey(null);
  }, [highlightedKey, highlightedIndex]);
  (0, import_react11.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
            endAdornment: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "flex items-center", children: [
              endAdornment,
              showClear && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
                  children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(CloseIcon, { className: "size-4" })
                }
              ),
              showToggle && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
                  children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", open && "rotate-180") })
                }
              )
            ] })
          }
        ),
        showPopup && (0, import_react_dom.createPortal)(
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            "div",
            {
              style: listStyle,
              className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
              onMouseDown: (event) => event.preventDefault(),
              children: options.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { role: "status", className: "px-4 py-3 text-sm text-deva-ink-soft", children: loading ? loadingText : noOptionsText }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("ul", { ref: listRef, id: listId, role: "listbox", "aria-label": label, children: options.map((option, index) => {
                const isSelected = Boolean(selected) && optionKey(selected) === optionKey(option);
                return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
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
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: option.label }),
                      showSecondary && option.secondary ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "ml-2 font-normal text-deva-ink-soft", children: option.secondary }) : null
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
var import_react12 = require("react");
function useComboboxText(options) {
  const freeText = options == null ? void 0 : options.freeText;
  const [text, setTextState] = (0, import_react12.useState)(freeText != null ? freeText : "");
  const [filterText, setFilterText] = (0, import_react12.useState)("");
  const onFreeRef = (0, import_react12.useRef)(options == null ? void 0 : options.onFreeTextChange);
  onFreeRef.current = options == null ? void 0 : options.onFreeTextChange;
  const emittedRef = (0, import_react12.useRef)(freeText);
  (0, import_react12.useEffect)(() => {
    if (freeText === void 0) return;
    if (freeText === emittedRef.current) return;
    emittedRef.current = freeText;
    setTextState(freeText);
    setFilterText("");
  }, [freeText]);
  const onHookInput = (0, import_react12.useCallback)((value) => {
    setTextState(value);
    setFilterText(value);
  }, []);
  const setText = (0, import_react12.useCallback)((value, filter = false) => {
    setTextState(value);
    setFilterText(filter ? value : "");
  }, []);
  const onInputChange = (0, import_react12.useCallback)((value, reason) => {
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

// src/core/useSearch.ts
var import_react13 = require("react");

// src/core/normalize.ts
function normalizeText(value) {
  if (value === null || value === void 0) return "";
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\./g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
function splitTerms(query) {
  const normalized = normalizeText(query);
  return normalized ? normalized.split(" ") : [];
}
function buildHaystack(...parts) {
  return normalizeText(
    parts.filter((part) => part !== null && part !== void 0 && part !== "").map((part) => String(part)).join(" ")
  );
}
function matchesAllTerms(haystack, terms) {
  for (const term of terms) {
    if (!haystack.includes(term)) return false;
  }
  return true;
}
function longestTerm(query) {
  const terms = String(query != null ? query : "").trim().split(/\s+/).filter(Boolean);
  let best = "";
  for (const term of terms) {
    if (term.length > best.length) best = term;
  }
  return best;
}

// src/core/types.ts
function isRemoteSource(source) {
  return typeof source.search === "function";
}
function entityId(item) {
  var _a;
  if (item === null || item === void 0) return "";
  if (typeof item !== "object") return String(item);
  const record = item;
  const id = (_a = record.id) != null ? _a : record._id;
  return id === null || id === void 0 ? "" : String(id);
}

// src/core/useSearch.ts
function buildEntry(item, toOption, searchText) {
  const option = toOption(item);
  const extra = searchText ? searchText(item) : [];
  return {
    option,
    haystack: buildHaystack(option.label, option.secondary, ...extra)
  };
}
var EMPTY = [];
function useSearch(config) {
  var _a, _b, _c, _d, _e, _f, _g;
  const remote = isRemoteSource(config.source);
  const items = remote ? void 0 : config.source.items;
  const searchFn = remote ? config.source.search : void 0;
  const toOptionRef = (0, import_react13.useRef)(config.toOption);
  const searchTextRef = (0, import_react13.useRef)(config.searchText);
  const filterRef = (0, import_react13.useRef)(config.filter);
  const searchFnRef = (0, import_react13.useRef)(searchFn);
  const remoteQueryRef = (0, import_react13.useRef)(config.remoteQuery);
  const suspendRef = (0, import_react13.useRef)(config.suspend);
  toOptionRef.current = config.toOption;
  searchTextRef.current = config.searchText;
  filterRef.current = config.filter;
  searchFnRef.current = searchFn;
  remoteQueryRef.current = config.remoteQuery;
  suspendRef.current = config.suspend;
  const [ownInput, setOwnInput] = (0, import_react13.useState)((_a = config.initialInputValue) != null ? _a : "");
  const controlled = config.inputValue !== void 0;
  const inputValue = controlled ? config.inputValue : ownInput;
  const onChangeRef = (0, import_react13.useRef)(config.onInputValueChange);
  onChangeRef.current = config.onInputValueChange;
  const setInputValue = (0, import_react13.useCallback)(
    (value) => {
      var _a2;
      const next = value != null ? value : "";
      if (!controlled) setOwnInput(next);
      (_a2 = onChangeRef.current) == null ? void 0 : _a2.call(onChangeRef, next);
    },
    [controlled]
  );
  const reset = (0, import_react13.useCallback)(() => setInputValue(""), [setInputValue]);
  const query = inputValue.trim();
  const terms = (0, import_react13.useMemo)(() => splitTerms(query), [query]);
  const suspended = Boolean((_b = config.suspend) == null ? void 0 : _b.call(config, inputValue));
  const minChars = (_c = config.minChars) != null ? _c : remote ? 1 : 0;
  const qualifies = !suspended && query.length > 0 && query.length >= minChars;
  const excludeKey = ((_d = config.excludeIds) != null ? _d : EMPTY).join("\0");
  const excluded = (0, import_react13.useMemo)(
    () => new Set(excludeKey ? excludeKey.split("\0") : []),
    [excludeKey]
  );
  const deps = (_e = config.deps) != null ? _e : EMPTY;
  const localEntries = (0, import_react13.useMemo)(() => {
    if (remote || !items) return [];
    const filter = filterRef.current;
    const result = [];
    for (const item of items) {
      if (filter && !filter(item)) continue;
      result.push(buildEntry(item, toOptionRef.current, searchTextRef.current));
    }
    return result;
  }, [remote, items, ...deps]);
  const localById = (0, import_react13.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const entry of localEntries) {
      if (!map.has(entry.option.id)) map.set(entry.option.id, entry.option);
    }
    return map;
  }, [localEntries]);
  const showAllWhenEmpty = (_f = config.showAllWhenEmpty) != null ? _f : true;
  const limit = config.limit;
  const localOptions = (0, import_react13.useMemo)(() => {
    if (remote) return [];
    if (suspended) return [];
    if (!query) {
      if (!showAllWhenEmpty) return [];
    } else if (query.length < minChars) {
      return [];
    }
    const result = [];
    for (const entry of localEntries) {
      if (excluded.has(entry.option.id)) continue;
      if (!matchesAllTerms(entry.haystack, terms)) continue;
      result.push(entry.option);
      if (limit !== void 0 && result.length >= limit) break;
    }
    return result;
  }, [remote, suspended, query, showAllWhenEmpty, minChars, localEntries, excluded, terms, limit]);
  const [remoteEntries, setRemoteEntries] = (0, import_react13.useState)([]);
  const [remoteLoading, setRemoteLoading] = (0, import_react13.useState)(false);
  const [remoteError, setRemoteError] = (0, import_react13.useState)(null);
  const [answeredQuery, setAnsweredQuery] = (0, import_react13.useState)(null);
  const requestIdRef = (0, import_react13.useRef)(0);
  const controllerRef = (0, import_react13.useRef)(null);
  const seenRef = (0, import_react13.useRef)(/* @__PURE__ */ new Map());
  const debounceMs = (_g = config.debounceMs) != null ? _g : 300;
  (0, import_react13.useEffect)(() => {
    var _a2;
    if (!remote) return void 0;
    const requestId = ++requestIdRef.current;
    (_a2 = controllerRef.current) == null ? void 0 : _a2.abort();
    controllerRef.current = null;
    if (!qualifies) {
      setRemoteEntries([]);
      setRemoteLoading(false);
      setRemoteError(null);
      setAnsweredQuery(null);
      return void 0;
    }
    setRemoteLoading(true);
    const timer = setTimeout(() => {
      const fn = searchFnRef.current;
      if (!fn) return;
      const controller = new AbortController();
      controllerRef.current = controller;
      const sent = remoteQueryRef.current ? remoteQueryRef.current(query) : query;
      let promise;
      try {
        promise = Promise.resolve(fn(sent, controller.signal));
      } catch (error2) {
        promise = Promise.reject(error2);
      }
      promise.then(
        (found) => {
          if (requestIdRef.current !== requestId) return;
          const filter = filterRef.current;
          const entries = [];
          for (const item of Array.isArray(found) ? found : []) {
            if (filter && !filter(item)) continue;
            const entry = buildEntry(item, toOptionRef.current, searchTextRef.current);
            seenRef.current.set(entry.option.id, entry.option);
            entries.push(entry);
          }
          setRemoteEntries(entries);
          setRemoteError(null);
          setAnsweredQuery(query);
          setRemoteLoading(false);
        },
        (error2) => {
          if (requestIdRef.current !== requestId) return;
          setRemoteEntries([]);
          setRemoteError(error2 != null ? error2 : new Error("Error de b\xFAsqueda"));
          setAnsweredQuery(query);
          setRemoteLoading(false);
        }
      );
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [remote, qualifies, query, debounceMs, ...deps]);
  (0, import_react13.useEffect)(
    () => () => {
      var _a2;
      requestIdRef.current += 1;
      (_a2 = controllerRef.current) == null ? void 0 : _a2.abort();
    },
    []
  );
  const refine = Boolean(config.refineRemote);
  const remoteOptions = (0, import_react13.useMemo)(() => {
    if (!remote) return [];
    const result = [];
    for (const entry of remoteEntries) {
      if (excluded.has(entry.option.id)) continue;
      if (refine && !matchesAllTerms(entry.haystack, terms)) continue;
      result.push(entry.option);
    }
    return result;
  }, [remote, remoteEntries, excluded, refine, terms]);
  const knownItems = config.knownItems;
  const knownById = (0, import_react13.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    if (!knownItems) return map;
    for (const item of knownItems) {
      const option = toOptionRef.current(item);
      if (!map.has(option.id)) map.set(option.id, option);
    }
    return map;
  }, [knownItems, ...deps]);
  const getOptionById = (0, import_react13.useCallback)(
    (id) => {
      var _a2, _b2;
      if (id === null || id === void 0 || id === "") return void 0;
      const key = String(id);
      return (_b2 = (_a2 = localById.get(key)) != null ? _a2 : seenRef.current.get(key)) != null ? _b2 : knownById.get(key);
    },
    [localById, knownById]
  );
  const options = remote ? remoteOptions : localOptions;
  const loading = remote ? remoteLoading : false;
  const error = remote ? remoteError : null;
  const answered = remote ? answeredQuery === query : true;
  const empty = qualifies && answered && !loading && !error && options.length === 0;
  return { inputValue, setInputValue, reset, options, loading, error, empty, getOptionById };
}

// src/core/entity.ts
function andFilters(...filters) {
  const active = filters.filter(Boolean);
  if (active.length === 0) return void 0;
  if (active.length === 1) return active[0];
  return (item) => active.every((filter) => filter(item));
}
function isBlank(value) {
  return value === null || value === void 0 || String(value).trim() === "";
}

// src/biochemist/biochemist.ts
function biochemistLabel(biochemist) {
  const name = [biochemist.name, biochemist.lastName].filter((part) => !isBlank(part)).join(" ");
  if (!isBlank(biochemist.professionalRegistration)) {
    return name ? `${biochemist.professionalRegistration} - ${name}` : String(biochemist.professionalRegistration);
  }
  return name || entityId(biochemist);
}
function biochemistSearchText(biochemist) {
  return [biochemist.professionalRegistration, biochemist.name, biochemist.lastName, biochemist.DNI];
}
function biochemistToOption(biochemist) {
  return { id: entityId(biochemist), label: biochemistLabel(biochemist), raw: biochemist };
}

// src/biochemist/useBiochemistSearch.ts
function useBiochemistSearch(options) {
  const { toOption, ...rest } = options;
  return useSearch({
    searchText: biochemistSearchText,
    ...rest,
    toOption: toOption != null ? toOption : biochemistToOption
  });
}

// src/ui/autocomplete/BiochemistAutocomplete.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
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
var import_react15 = require("react");

// src/diagnosis/diagnosis.ts
function diagnosisLabel(diagnosis) {
  const label = [diagnosis.code, diagnosis.name].filter((part) => !isBlank(part)).join(" - ");
  return label || entityId(diagnosis);
}
function normalizeDiagnosisCode(code) {
  return String(code || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
function diagnosisSearchText(diagnosis) {
  return [diagnosis.code, diagnosis.name];
}
function findDiagnosisByCode(diagnoses, code) {
  const key = normalizeDiagnosisCode(code);
  if (!key || !diagnoses) return void 0;
  return diagnoses.find((diagnosis) => normalizeDiagnosisCode(diagnosis.code) === key);
}
function diagnosisToOption(diagnosis) {
  return { id: entityId(diagnosis), label: diagnosisLabel(diagnosis), raw: diagnosis };
}

// src/diagnosis/useDiagnosisSearch.ts
var import_react14 = require("react");
function useDiagnosisSearch(options) {
  const { toOption, ...rest } = options;
  const result = useSearch({
    searchText: diagnosisSearchText,
    ...rest,
    toOption: toOption != null ? toOption : diagnosisToOption
  });
  const items = isRemoteSource(rest.source) ? void 0 : rest.source.items;
  const pool = (0, import_react14.useMemo)(
    () => items != null ? items : result.options.map((option) => option.raw),
    [items, result.options]
  );
  const findByCode = (0, import_react14.useCallback)((code) => findDiagnosisByCode(pool, code), [pool]);
  return { ...result, findByCode };
}

// src/core/exactCode.ts
function defaultNormalizeCode(code) {
  const text = code.trim().toLowerCase();
  return /^\d+$/.test(text) ? String(Number(text)) : text;
}
function findExactCodeMatch(items, rawText, options) {
  var _a, _b, _c;
  if (!items || !rawText || !rawText.trim()) return void 0;
  const normalize = (_a = options.normalize) != null ? _a : defaultNormalizeCode;
  const getId = (_b = options.getId) != null ? _b : ((item) => entityId(item));
  const wanted = normalize(rawText);
  if (!wanted) return void 0;
  const literal = rawText.trim().toLowerCase();
  const uniqueBy = (matches) => {
    let found;
    let foundId;
    for (const item of items) {
      const code = options.getCode(item);
      if (code === null || code === void 0 || code === "") continue;
      if (!matches(String(code))) continue;
      const id = getId(item);
      if (found === void 0) {
        found = item;
        foundId = id;
      } else if (id !== foundId) {
        return void 0;
      }
    }
    return found;
  };
  return (_c = uniqueBy((code) => code.trim().toLowerCase() === literal)) != null ? _c : uniqueBy((code) => normalize(code) === wanted);
}

// src/core/exactCodeKeyDown.ts
function createExactCodeKeyDown(args) {
  return (event) => {
    var _a, _b, _c;
    const isEnter = event.key === "Enter";
    const isTab = event.key === "Tab" && !event.shiftKey;
    if (!isEnter && !isTab) return;
    if ((_a = event.nativeEvent) == null ? void 0 : _a.isComposing) return;
    const input = event.target;
    if ((_b = input.getAttribute) == null ? void 0 : _b.call(input, "aria-activedescendant")) return;
    const match = args.findMatch((_c = input.value) != null ? _c : "");
    if (match === void 0) return;
    args.onSelect(match);
    if (isEnter) event.preventDefault();
  };
}

// src/ui/autocomplete/DiagnosisAutocomplete.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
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
  const exactKeyDown = (0, import_react15.useMemo)(
    () => selectByExactCode ? createExactCodeKeyDown({
      findMatch: (text) => findExactCodeMatch(diagnoses, text, {
        getCode: (item) => item.code,
        normalize: normalizeDiagnosisCode
      }),
      onSelect: (item) => onChange(entityId(item), item)
    }) : void 0,
    [selectByExactCode, diagnoses, onChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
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
var import_react16 = require("react");

// src/doctor/doctor.ts
function fullName(parts, separator) {
  return parts.filter((part) => !isBlank(part)).join(separator);
}
function doctorLabel(doctor) {
  if (!isBlank(doctor.doctor)) return String(doctor.doctor);
  const name = fullName([doctor.name, doctor.lastName], " ");
  if (!isBlank(doctor.professionalRegistration)) {
    return name ? `${doctor.professionalRegistration} - ${name}` : String(doctor.professionalRegistration);
  }
  return name || entityId(doctor);
}
function doctorSearchText(doctor) {
  return [doctor.lastName, doctor.name, doctor.professionalRegistration, doctor.doctor];
}
function doctorToOption(doctor) {
  return { id: entityId(doctor), label: doctorLabel(doctor), raw: doctor };
}
var doctorRemoteQuery = longestTerm;

// src/doctor/useDoctorSearch.ts
function useDoctorSearch(options) {
  const { toOption, ...rest } = options;
  return useSearch({
    remoteQuery: doctorRemoteQuery,
    refineRemote: true,
    searchText: doctorSearchText,
    ...rest,
    toOption: toOption != null ? toOption : doctorToOption
  });
}

// src/ui/autocomplete/DoctorAutocomplete.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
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
  const exactKeyDown = (0, import_react16.useMemo)(
    () => selectByExactCode ? createExactCodeKeyDown({
      findMatch: (text) => findExactCodeMatch(doctors, text, { getCode: doctorCode }),
      onSelect: (item) => onChange(entityId(item), item)
    }) : void 0,
    [selectByExactCode, doctors, onChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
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
var import_react18 = require("react");

// src/insurance/useInsuranceSearch.ts
var import_react17 = require("react");

// src/insurance/insurance.ts
function insuranceLabel(insurance) {
  if (!isBlank(insurance.insurance)) return String(insurance.insurance);
  const short = !isBlank(insurance.abbreviation) ? insurance.abbreviation : insurance.name;
  if (!isBlank(insurance.code)) return isBlank(short) ? String(insurance.code) : `${insurance.code} - ${short}`;
  return isBlank(short) ? entityId(insurance) : String(short);
}
function insuranceSearchText(insurance) {
  return [insurance.code, insurance.abbreviation, insurance.name, insurance.insurance];
}
function isInsuranceSuspended(insurance, suspendedCodes) {
  if (!insurance || !suspendedCodes || suspendedCodes.length === 0) return false;
  if (isBlank(insurance.code)) return false;
  const code = Number(insurance.code);
  return Number.isFinite(code) && suspendedCodes.includes(code);
}
function insuranceToOption(insurance) {
  return { id: entityId(insurance), label: insuranceLabel(insurance), raw: insurance };
}

// src/insurance/useInsuranceSearch.ts
function useInsuranceSearch(options) {
  const { toOption, suspendedCodes, isSuspended, suspendedText = "Suspendida", deps = [], ...rest } = options;
  const suspendedKey = (suspendedCodes != null ? suspendedCodes : []).join(",");
  const result = useSearch({
    searchText: insuranceSearchText,
    ...rest,
    deps: [suspendedKey, ...deps],
    toOption: toOption != null ? toOption : insuranceToOption
  });
  const isSuspendedRef = (0, import_react17.useRef)(isSuspended);
  isSuspendedRef.current = isSuspended;
  const check = (0, import_react17.useCallback)(
    (item) => {
      const fn = isSuspendedRef.current;
      return fn ? fn(item) : isInsuranceSuspended(item, suspendedCodes);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [suspendedKey]
  );
  const mark = (0, import_react17.useCallback)(
    (option) => {
      var _a;
      const suspended = check(option.raw);
      return {
        ...option,
        suspended,
        secondary: suspended ? (_a = option.secondary) != null ? _a : suspendedText : option.secondary
      };
    },
    [check, suspendedText]
  );
  const cache = (0, import_react17.useMemo)(() => /* @__PURE__ */ new WeakMap(), [mark]);
  const markCached = (0, import_react17.useCallback)(
    (option) => {
      let marked2 = cache.get(option);
      if (!marked2) {
        marked2 = mark(option);
        cache.set(option, marked2);
      }
      return marked2;
    },
    [cache, mark]
  );
  const marked = (0, import_react17.useMemo)(() => result.options.map(markCached), [result.options, markCached]);
  const { getOptionById: baseGet } = result;
  const getOptionById = (0, import_react17.useCallback)(
    (id) => {
      const option = baseGet(id);
      return option ? markCached(option) : void 0;
    },
    [baseGet, markCached]
  );
  return { ...result, options: marked, getOptionById };
}

// src/ui/autocomplete/InsuranceAutocomplete.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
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
  const exactKeyDown = (0, import_react18.useMemo)(
    () => selectByExactCode ? createExactCodeKeyDown({
      findMatch: (text) => findExactCodeMatch(insurances, text, { getCode: insuranceCode }),
      onSelect: (item) => onChange(entityId(item), item)
    }) : void 0,
    [selectByExactCode, insurances, onChange]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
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
var import_react20 = require("react");

// src/patient/dniScan.ts
var toUpperCase = (str) => {
  if (!str) return "";
  return str.toUpperCase();
};
function daysInMonth(year, month) {
  const leap = year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
  return [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
}
function parseDniDate(dateStr) {
  if (typeof dateStr !== "string") return null;
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{1,4})\s*$/.exec(dateStr);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;
  const date = /* @__PURE__ */ new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}
function isDniScan(value) {
  return typeof value === "string" && value.startsWith("!");
}
function parseDniData(rawData) {
  if (!rawData) return null;
  let cleanData = rawData.trim();
  if (cleanData.startsWith("!")) {
    cleanData = cleanData.substring(1);
  }
  const parts = cleanData.split("@").map((p) => p.trim()).filter((p) => p !== "");
  const genderMap = { M: "MALE", F: "FEMALE" };
  if (/^\d{11}/.test(parts[0])) {
    if (parts.length < 5) return null;
    return {
      dni: parseInt(parts[4], 10),
      lastName: toUpperCase(parts[1]),
      name: toUpperCase(parts[2]),
      gender: genderMap[parts[3]] || "OTHER",
      dateOfBirth: parseDniDate(parts[6]),
      rawString: rawData
    };
  }
  if (/^\d{7,8}/.test(parts[0])) {
    return {
      dni: parseInt(parts[0], 10),
      lastName: toUpperCase(parts[3]),
      name: toUpperCase(parts[4]),
      dateOfBirth: parseDniDate(parts[6]),
      gender: genderMap[parts[7]] || "OTHER",
      rawString: rawData
    };
  }
  return null;
}
function parseDniScan(rawData) {
  if (!rawData) return null;
  const patient = parseDniData(rawData);
  if (patient) return { dni: patient.dni, patient };
  const cleanRaw = rawData.replace(/^!/, "").trim();
  const numericOnly = cleanRaw.replace(/\D/g, "");
  if (numericOnly.length >= 7 && numericOnly.length <= 8) {
    return { dni: parseInt(numericOnly, 10), patient: null };
  }
  return null;
}

// src/patient/usePatientSearch.ts
var import_react19 = require("react");

// src/patient/patient.ts
function patientDni(patient) {
  var _a;
  if (patient === null || patient === void 0) return "";
  if (typeof patient !== "object") return String(patient);
  const dni = (_a = patient.DNI) != null ? _a : patient.dni;
  return isBlank(dni) ? "" : String(dni);
}
function patientId(patient) {
  if (patient === null || patient === void 0) return "";
  if (typeof patient !== "object") return String(patient);
  return entityId(patient) || (isBlank(patient.patientId) ? "" : String(patient.patientId)) || patientDni(patient);
}
function patientFullName(patient) {
  if (patient === null || typeof patient !== "object") return "";
  return [patient.lastName, patient.name].filter((part) => !isBlank(part)).join(", ");
}
function patientLabel(patient) {
  return patientDni(patient) || patientFullName(patient) || patientId(patient);
}
function patientSearchText(patient) {
  if (patient === null || typeof patient !== "object") return [patient];
  return [patientDni(patient), patient.lastName, patient.name];
}
function patientToOption(patient) {
  const secondary = patientFullName(patient);
  return {
    id: patientId(patient),
    label: patientLabel(patient),
    ...secondary ? { secondary } : {},
    raw: patient
  };
}

// src/patient/usePatientSearch.ts
function usePatientSearch(options) {
  const { toOption, suspend, ...rest } = options;
  const result = useSearch({
    searchText: patientSearchText,
    ...rest,
    suspend: (input) => isDniScan(input) || Boolean(suspend == null ? void 0 : suspend(input)),
    toOption: toOption != null ? toOption : patientToOption
  });
  const isScan = isDniScan(result.inputValue);
  const scan = (0, import_react19.useMemo)(
    () => isScan ? parseDniScan(result.inputValue) : null,
    [isScan, result.inputValue]
  );
  return { ...result, isScan, scan };
}

// src/ui/autocomplete/PatientDniAutocomplete.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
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
  const lastSentRef = (0, import_react20.useRef)(null);
  (0, import_react20.useEffect)(() => {
    lastSentRef.current = null;
  }, [currentDni]);
  const emit = (dni, raw) => {
    lastSentRef.current = dni;
    onChange(dni, raw);
  };
  const lastScanRef = (0, import_react20.useRef)(null);
  const [scanFailed, setScanFailed] = (0, import_react20.useState)(false);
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
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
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
var import_react22 = require("react");

// src/study/useStudySearch.ts
var import_react21 = require("react");

// src/study/study.ts
var COMPOUND_SUBITEM_CODE_REGEX = /^151\d{3,}/;
function isCompoundSubItemCode(code) {
  if (code === null || code === void 0 || code === "") return false;
  return COMPOUND_SUBITEM_CODE_REGEX.test(String(code));
}
function isCompoundSubItem(study) {
  return Boolean(study) && isCompoundSubItemCode(study == null ? void 0 : study.code);
}
function studyLabel(study) {
  const name = isBlank(study.name) ? "" : String(study.name);
  if (!isBlank(study.code)) return name ? `${study.code} - ${name}` : String(study.code);
  return name || entityId(study);
}
function studySearchText(study) {
  return [study.code, study.name, study.abbreviation];
}
function studyToOption(study) {
  return { id: entityId(study), label: studyLabel(study), raw: study, kind: "study" };
}
function findStudyByExactCode(studies, rawValue) {
  var _a;
  const normalizedValue = String(rawValue || "").trim();
  if (!normalizedValue || !studies) return void 0;
  const match = (_a = normalizedValue.match(/^(\d+)$/)) != null ? _a : normalizedValue.match(/^(\d+)\s*-\s*/);
  if (!match) return void 0;
  const code = Number(match[1]);
  return studies.find((study) => !isBlank(study.code) && Number(study.code) === code);
}
function profileLabel(profile) {
  var _a, _b;
  return `${(_a = profile.shortcutCode) != null ? _a : ""} - ${(_b = profile.name) != null ? _b : ""}`;
}
function profileToOption(profile) {
  return { id: entityId(profile), label: profileLabel(profile), raw: profile, kind: "profile" };
}
function findProfileByShortcut(profiles, rawValue) {
  if (!profiles || rawValue === null || rawValue === void 0 || rawValue === "") return void 0;
  return profiles.find(
    (profile) => !isBlank(profile.shortcutCode) && String(profile.shortcutCode) === rawValue || profileLabel(profile) === rawValue
  );
}
function resolveStudyInput(rawValue, studies, profiles) {
  if (!rawValue) return null;
  const profile = findProfileByShortcut(profiles, rawValue);
  if (profile) return { kind: "profile", profile };
  const study = findStudyByExactCode(studies, rawValue);
  return study ? { kind: "study", study } : null;
}

// src/study/useStudySearch.ts
function useStudySearch(config) {
  var _a, _b;
  const {
    includeSubItems = false,
    profiles,
    profileToOption: mapProfile,
    toOption,
    filter,
    deps = [],
    inputValue: controlledInput,
    onInputValueChange,
    initialInputValue,
    ...rest
  } = config;
  const [ownInput, setOwnInput] = (0, import_react21.useState)(initialInputValue != null ? initialInputValue : "");
  const controlled = controlledInput !== void 0;
  const inputValue = controlled ? controlledInput : ownInput;
  const handleInput = (0, import_react21.useCallback)(
    (value) => {
      if (!controlled) setOwnInput(value);
      onInputValueChange == null ? void 0 : onInputValueChange(value);
    },
    [controlled, onInputValueChange]
  );
  const ownFilter = includeSubItems ? void 0 : (study) => !isCompoundSubItem(study);
  const combinedFilter = andFilters(ownFilter, filter);
  const studies = useSearch({
    ...rest,
    toOption: toOption != null ? toOption : studyToOption,
    searchText: (_a = rest.searchText) != null ? _a : studySearchText,
    filter: combinedFilter,
    deps: [includeSubItems, ...deps],
    inputValue,
    onInputValueChange: handleInput
  });
  const profileSearch = useSearch({
    source: { items: profiles != null ? profiles : void 0 },
    toOption: mapProfile != null ? mapProfile : profileToOption,
    searchText: (profile) => [profile.shortcutCode, profile.name],
    excludeIds: rest.excludeIds,
    minChars: isRemoteSource(rest.source) ? (_b = rest.minChars) != null ? _b : 1 : rest.minChars,
    showAllWhenEmpty: isRemoteSource(rest.source) ? false : rest.showAllWhenEmpty,
    suspend: rest.suspend,
    inputValue,
    onInputValueChange: handleInput
  });
  const studyOptions = studies.options;
  const options = (0, import_react21.useMemo)(
    () => [...profileSearch.options, ...studyOptions],
    [profileSearch.options, studyOptions]
  );
  const items = isRemoteSource(rest.source) ? void 0 : rest.source.items;
  const visibleStudies = (0, import_react21.useMemo)(() => {
    if (!items) return studyOptions.map((option) => option.raw);
    return combinedFilter ? items.filter(combinedFilter) : items;
  }, [items, includeSubItems, studyOptions, ...deps]);
  const findByExactCode = (0, import_react21.useCallback)(
    (rawValue) => findStudyByExactCode(visibleStudies, rawValue),
    [visibleStudies]
  );
  const resolveExact = (0, import_react21.useCallback)(
    (rawValue) => resolveStudyInput(rawValue, visibleStudies, profiles),
    [visibleStudies, profiles]
  );
  const getOptionById = (0, import_react21.useCallback)(
    (id) => {
      var _a2;
      return (_a2 = studies.getOptionById(id)) != null ? _a2 : profileSearch.getOptionById(id);
    },
    [studies.getOptionById, profileSearch.getOptionById]
  );
  return {
    inputValue,
    setInputValue: studies.setInputValue,
    reset: studies.reset,
    options,
    loading: studies.loading,
    error: studies.error,
    empty: studies.empty && profileSearch.options.length === 0,
    getOptionById,
    findByExactCode,
    resolveExact
  };
}

// src/ui/autocomplete/StudyAutocomplete.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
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
  const tools = (0, import_react22.useMemo)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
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

// src/worksheet/useWorksheetSearch.ts
var import_react23 = require("react");

// src/worksheet/worksheet.ts
function worksheetLabel(worksheet) {
  const name = isBlank(worksheet.name) ? "" : String(worksheet.name);
  if (!isBlank(worksheet.code)) return name ? `${worksheet.code} - ${name}` : String(worksheet.code);
  return name || entityId(worksheet);
}
function worksheetSearchText(worksheet) {
  return [worksheet.code, worksheet.name];
}
function findWorksheetByCode(worksheets, code) {
  if (!worksheets || isBlank(code)) return void 0;
  const wanted = Number(code);
  if (!Number.isFinite(wanted)) return void 0;
  return worksheets.find((worksheet) => !isBlank(worksheet.code) && Number(worksheet.code) === wanted);
}
function worksheetToOption(worksheet) {
  return { id: entityId(worksheet), label: worksheetLabel(worksheet), raw: worksheet };
}

// src/worksheet/useWorksheetSearch.ts
function useWorksheetSearch(options) {
  const { toOption, ...rest } = options;
  const result = useSearch({
    searchText: worksheetSearchText,
    ...rest,
    toOption: toOption != null ? toOption : worksheetToOption
  });
  const items = isRemoteSource(rest.source) ? void 0 : rest.source.items;
  const pool = (0, import_react23.useMemo)(
    () => items != null ? items : result.options.map((option) => option.raw),
    [items, result.options]
  );
  const findByCode = (0, import_react23.useCallback)(
    (code) => findWorksheetByCode(pool, code),
    [pool]
  );
  return { ...result, findByCode };
}

// src/ui/autocomplete/WorksheetAutocomplete.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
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
var import_react25 = require("react");
var import_react_dom2 = require("react-dom");

// src/ui/datepicker/Calendar.tsx
var import_react24 = require("react");

// src/ui/datepicker/dateUtils.ts
var MIN_YEAR = 1900;
var MAX_YEAR = 2099;
var pad = (value, size = 2) => String(value).padStart(size, "0");
var emptyParts = () => ({ day: "", month: "", year: "" });
function daysInMonth2(year, month) {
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
    return result.d <= daysInMonth2(result.y, result.m) ? result : null;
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
  if (result.d > daysInMonth2(result.y, result.m)) return null;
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
  const max = daysInMonth2(year, Math.min(12, Math.max(1, month)));
  const current = parts.day ? Number(parts.day) : null;
  if (current === null) return { ...parts, day: pad(now.d) };
  return { ...parts, day: pad((current - 1 + direction + max) % max + 1) };
}
function monthGrid(year, month) {
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const total = Math.ceil((offset + daysInMonth2(year, month)) / 7) * 7;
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
var import_jsx_runtime28 = require("react/jsx-runtime");
var capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
var dayLabel = (day) => `${day.d} de ${MONTH_NAMES[day.m - 1]} de ${day.y}`;
var iconButton = "flex size-8 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action disabled:opacity-40";
function Calendar({ selected, onSelect, isDisabled, onEscape }) {
  const now = today();
  const initial = selected != null ? selected : now;
  const [view, setView] = (0, import_react24.useState)({ y: initial.y, m: initial.m });
  const [focusDay, setFocusDay] = (0, import_react24.useState)(initial);
  const [yearView, setYearView] = (0, import_react24.useState)(false);
  const rootRef = (0, import_react24.useRef)(null);
  const shouldFocus = (0, import_react24.useRef)(true);
  const weeks = monthGrid(view.y, view.m);
  (0, import_react24.useEffect)(() => {
    var _a, _b;
    if (yearView || !shouldFocus.current) return;
    (_b = (_a = rootRef.current) == null ? void 0 : _a.querySelector(`[data-day="${focusDay.y}-${focusDay.m}-${focusDay.d}"]`)) == null ? void 0 : _b.focus();
  }, [focusDay, view, yearView]);
  (0, import_react24.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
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
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", yearView && "rotate-180") })
              ]
            }
          ),
          !yearView && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "button",
              {
                type: "button",
                "aria-label": "Mes anterior",
                onClick: () => goTo({ ...addMonths(view.y, view.m, -1), d: 1 }),
                className: iconButton,
                children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ChevronRightIcon, { className: "size-4 rotate-180" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "button",
              {
                type: "button",
                "aria-label": "Mes siguiente",
                onClick: () => goTo({ ...addMonths(view.y, view.m, 1), d: 1 }),
                className: iconButton,
                children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ChevronRightIcon, { className: "size-4" })
              }
            )
          ] })
        ] }),
        yearView ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { role: "listbox", "aria-label": "A\xF1o", className: "grid max-h-[232px] grid-cols-4 gap-1 overflow-y-auto", children: years.map((year) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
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
        )) }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { role: "grid", "aria-label": `${capitalize(MONTH_NAMES[view.m - 1])} ${view.y}`, onKeyDown: handleGridKeyDown, children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { role: "row", className: "mb-1 grid grid-cols-7", children: WEEKDAY_INITIALS.map((initial_, index) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "span",
            {
              role: "columnheader",
              className: "flex size-10 items-center justify-center text-xs font-semibold text-deva-ink-soft",
              children: initial_
            },
            index
          )) }),
          weeks.map((week) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { role: "row", className: "grid grid-cols-7", children: week.map((day) => {
            const disabled = Boolean(isDisabled == null ? void 0 : isDisabled(day));
            const isSelected = sameDay(day, selected);
            const isToday = sameDay(day, now);
            const isFocus = sameDay(day, focusDay);
            return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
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
var import_jsx_runtime29 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: "M3 10h18M8 3v4M16 3v4" })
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
  const autoId = (0, import_react25.useId)();
  const baseId = id != null ? id : autoId;
  const [parts, setParts] = (0, import_react25.useState)(() => {
    const initial = parseValue(value);
    return initial ? partsFromYmd(initial) : emptyParts();
  });
  const [focused, setFocused] = (0, import_react25.useState)(false);
  const [open, setOpen] = (0, import_react25.useState)(false);
  const buffer = (0, import_react25.useRef)("");
  const sectionRefs = (0, import_react25.useRef)({
    day: null,
    month: null,
    year: null
  });
  const anchorRef = (0, import_react25.useRef)(null);
  const popoverRef = (0, import_react25.useRef)(null);
  const toggleRef = (0, import_react25.useRef)(null);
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
  (0, import_react25.useEffect)(() => {
    if (!value && autoDefaultToday) onChange(formatOutput(today(), outputFormat));
  }, []);
  (0, import_react25.useEffect)(() => {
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
  (0, import_react25.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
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
          startIcon && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-deva-ink-soft", children: startIcon }),
          !compact && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "div",
            {
              className: cx("flex items-center gap-0.5", !floated && !compact && "opacity-0"),
              onMouseDown: (event) => {
                if (event.target === event.currentTarget && !disabled) {
                  event.preventDefault();
                  focusSection("day");
                }
              },
              children: SECTIONS.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: "flex items-center", children: [
                index > 0 && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { "aria-hidden": true, className: "text-deva-ink-soft", children: "-" }),
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { type: "hidden", name, value: composed ? formatOutput(composed, outputFormat) : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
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
              children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(CalendarIcon, {})
            }
          )
        ]
      }
    ),
    helperText && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText }),
    open && !disabled && (0, import_react_dom2.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        "div",
        {
          ref: popoverRef,
          role: "dialog",
          "aria-label": "Calendario",
          style: popoverStyle,
          className: "z-[1500] rounded-xl border border-deva-line bg-deva-surface shadow-deva-md",
          children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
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
var import_react27 = require("react");

// src/ui/autocomplete/MultiCombobox.tsx
var import_react26 = require("react");
var import_react_dom3 = require("react-dom");
var import_jsx_runtime30 = require("react/jsx-runtime");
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
  const autoId = (0, import_react26.useId)();
  const baseId = id != null ? id : autoId;
  const listId = `${baseId}-listbox`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const helperId = `${baseId}-helper`;
  const compact = size === "sm";
  const innerRef = (0, import_react26.useRef)(null);
  const anchorRef = (0, import_react26.useRef)(null);
  const listRef = (0, import_react26.useRef)(null);
  const chipButtons = (0, import_react26.useRef)(/* @__PURE__ */ new Map());
  const setRefs = (0, import_react26.useCallback)(
    (node) => {
      innerRef.current = node;
      if (typeof inputRef === "function") inputRef(node);
      else if (inputRef) inputRef.current = node;
    },
    [inputRef]
  );
  const [open, setOpen] = (0, import_react26.useState)(false);
  const [focused, setFocused] = (0, import_react26.useState)(false);
  const [highlightedKey, setHighlightedKey] = (0, import_react26.useState)(null);
  const valueKey = value.join("\0");
  const { getOptionById } = search;
  const selected = (0, import_react26.useMemo)(
    () => (valueKey ? valueKey.split("\0") : []).map((optionIdValue) => getOptionById(optionIdValue)).filter((option) => Boolean(option)),
    [valueKey, getOptionById]
  );
  const selectedIds = (0, import_react26.useMemo)(() => new Set(selected.map((option) => option.id)), [selected]);
  const options = (0, import_react26.useMemo)(
    () => hideSelected ? search.options.filter((option) => !selectedIds.has(option.id)) : search.options,
    [hideSelected, search.options, selectedIds]
  );
  const highlightedIndex = highlightedKey === null ? -1 : options.findIndex((option) => optionKey2(option) === highlightedKey);
  const textRef = (0, import_react26.useRef)(text);
  textRef.current = text;
  const onInputChangeRef = (0, import_react26.useRef)(onInputChange);
  onInputChangeRef.current = onInputChange;
  const previousValueKey = (0, import_react26.useRef)(void 0);
  (0, import_react26.useEffect)(() => {
    const changed = valueKey !== previousValueKey.current;
    previousValueKey.current = valueKey;
    if (changed && textRef.current !== "") onInputChangeRef.current("", "reset");
  }, [valueKey]);
  (0, import_react26.useEffect)(() => {
    if (highlightedKey !== null && highlightedIndex === -1) setHighlightedKey(null);
  }, [highlightedKey, highlightedIndex]);
  (0, import_react26.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: cx("group w-full", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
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
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
          visibleChips.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
            "span",
            {
              className: "inline-flex max-w-full items-center gap-1 rounded-full bg-deva-chip-bg py-0.5 pr-1 pl-3 text-sm text-deva-chip-ink",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "truncate", children: option.label }),
                !disabled && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
                    children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CloseIcon, { className: "size-3.5" })
                  }
                ),
                disabled && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "pr-2" })
              ]
            },
            optionKey2(option)
          )),
          hidden > 0 && /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { className: "px-1 text-sm text-deva-ink-soft", children: [
            "+",
            hidden
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { className: "absolute top-1/2 right-2 flex -translate-y-1/2 items-center", children: [
            showClear && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
                children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CloseIcon, { className: "size-4" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
                children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChevronDownIcon, { className: cx("size-4 transition-transform duration-150", open && "rotate-180") })
              }
            )
          ] })
        ]
      }
    ),
    helperText && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { id: helperId, className: cx("mt-1 ml-3.5 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText }),
    showPopup && (0, import_react_dom3.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        "div",
        {
          style: listStyle,
          className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
          onMouseDown: (event) => event.preventDefault(),
          children: options.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { role: "status", className: "px-4 py-3 text-sm text-deva-ink-soft", children: loading ? loadingText : noOptionsText }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { ref: listRef, id: listId, role: "listbox", "aria-label": label, "aria-multiselectable": "true", children: options.map((option, index) => {
            const isSelected = selectedIds.has(option.id);
            return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: option.label }),
                  showSecondary && option.secondary ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "ml-2 font-normal text-deva-ink-soft", children: option.secondary }) : null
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
var import_jsx_runtime31 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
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
  const tools = (0, import_react27.useMemo)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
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
var import_react28 = require("react");
var import_react_dom4 = require("react-dom");
var import_jsx_runtime32 = require("react/jsx-runtime");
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
  const id = (0, import_react28.useId)();
  const panelRef = (0, import_react28.useRef)(null);
  const downOnBackdrop = (0, import_react28.useRef)(false);
  (0, import_react28.useEffect)(() => {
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
  return (0, import_react_dom4.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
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
        children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("header", { className: "flex items-start justify-between gap-4 px-6 pt-5 pb-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h2", { id: `${id}-title`, className: "text-lg font-semibold tracking-[-0.01em]", children: title }),
                  description && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { id: `${id}-description`, className: "mt-1 text-sm text-deva-ink-soft", children: description })
                ] }),
                dismissible && showClose && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                  "button",
                  {
                    type: "button",
                    "data-dialog-close": true,
                    "aria-label": "Cerrar",
                    onClick: () => onClose("close"),
                    className: "-mt-1 -mr-2 flex size-9 shrink-0 items-center justify-center rounded-full text-deva-ink-soft hover:bg-deva-surface-2 hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-deva-action",
                    children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(CloseIcon, { className: "size-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { "data-testid": "dialog-body", className: "overflow-y-auto px-6 py-2 text-sm", children }),
              footer && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("footer", { className: "flex flex-wrap justify-end gap-2 rounded-b-xl border-t border-deva-line bg-deva-bg px-6 py-3", children: footer })
            ]
          }
        )
      }
    ),
    document.body
  );
}

// src/ui/components/ConfirmDialog.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
    Dialog,
    {
      open,
      title,
      size: "sm",
      showClose: false,
      dismissible: !busy,
      onClose: () => onClose(),
      footer: /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Button, { variant: "quiet", onClick: onClose, disabled: busy, children: cancelLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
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
      children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "pb-2 text-deva-ink-soft", children })
    }
  );
}

// src/ui/primitives/Checkbox.tsx
var import_react29 = require("react");
var import_jsx_runtime34 = require("react/jsx-runtime");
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
  const autoId = (0, import_react29.useId)();
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const ref = (0, import_react29.useRef)(null);
  (0, import_react29.useEffect)(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, checked]);
  const filled = checked || indeterminate;
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className, children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
      "label",
      {
        className: cx(
          "inline-flex items-center gap-2.5",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("span", { className: "relative inline-flex shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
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
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
              "span",
              {
                "aria-hidden": true,
                className: cx(
                  "flex size-5 items-center justify-center rounded border-2 transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                  filled ? "border-deva-action bg-deva-action text-deva-on-action" : "border-deva-ink-soft/60 bg-deva-surface",
                  error && !filled && "border-deva-danger"
                ),
                children: filled && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    className: "size-4",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "3",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: indeterminate ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("path", { d: "M6 12h12" }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5" })
                  }
                )
              }
            )
          ] }),
          label && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "text-sm text-deva-ink", children: label })
        ]
      }
    ),
    helperText && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { id: helperId, className: cx("mt-1 ml-7 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText })
  ] });
}

// src/ui/primitives/Switch.tsx
var import_react30 = require("react");
var import_jsx_runtime35 = require("react/jsx-runtime");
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
  const autoId = (0, import_react30.useId)();
  const inputId = id != null ? id : autoId;
  const descriptionId = `${inputId}-description`;
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
    "label",
    {
      className: cx(
        "inline-flex items-start gap-3",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        className
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("span", { className: "relative mt-0.5 inline-flex shrink-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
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
        (label || description) && /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("span", { className: "text-sm", children: [
          label && /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "block font-medium text-deva-ink", children: label }),
          description && /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { id: descriptionId, className: "block text-deva-ink-soft", children: description })
        ] })
      ]
    }
  );
}

// src/ui/primitives/Textarea.tsx
var import_react31 = require("react");
var import_jsx_runtime36 = require("react/jsx-runtime");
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
  const autoId = (0, import_react31.useId)();
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const ref = (0, import_react31.useRef)(null);
  const resize = () => {
    const area = ref.current;
    if (!area || !autoGrow) return;
    area.style.height = "auto";
    const max = maxRows * LINE_HEIGHT + PADDING;
    area.style.height = `${Math.min(area.scrollHeight, max)}px`;
    area.style.overflowY = area.scrollHeight > max ? "auto" : "hidden";
  };
  (0, import_react31.useLayoutEffect)(resize, [value, autoGrow, maxRows]);
  const atLimit = maxLength !== void 0 && value.length >= maxLength;
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: wrapperClassName, children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        "label",
        {
          htmlFor: inputId,
          className: "pointer-events-none absolute top-4 left-3.5 origin-left bg-deva-surface px-1 text-base text-deva-ink-soft transition-all duration-150 peer-focus:top-0 peer-focus:left-3 peer-focus:-translate-y-1/2 peer-focus:text-xs peer-focus:text-deva-action peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:-translate-y-1/2 peer-not-placeholder-shown:text-xs",
          children: label
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mt-1 flex justify-between gap-3 px-3.5 text-xs", children: [
      helperText ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { id: helperId, className: error ? "text-deva-danger" : "text-deva-ink-soft", children: helperText }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", {}),
      showCount && maxLength !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("span", { className: cx("tabular-nums", atLimit ? "text-deva-warn" : "text-deva-ink-soft"), children: [
        value.length,
        " / ",
        maxLength
      ] })
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
});
