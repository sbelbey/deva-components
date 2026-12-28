"use strict";Object.defineProperty(exports, "__esModule", {value: true});// src/ui/primitives/cx.ts
function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}
function sets(className, utility) {
  return new RegExp(`(^|\\s)${utility}-`).test(className != null ? className : "");
}

// src/ui/primitives/Spinner.tsx
var _jsxruntime = require('react/jsx-runtime');
function Spinner({ label = "Cargando", className }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "svg",
    {
      role: "img",
      "aria-label": label,
      viewBox: "0 0 24 24",
      fill: "none",
      className: cx("animate-spin", !sets(className, "size") && "size-5", className),
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeOpacity: "0.25", strokeWidth: "3" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M21 12a9 9 0 00-9-9", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round" })
      ]
    }
  );
}

// src/ui/primitives/Button.tsx
var _react = require('react');

var solidNeutral = "bg-deva-ink-soft text-deva-surface not-disabled:hover:brightness-110";
var toneClasses = {
  solid: {
    action: "bg-deva-action text-deva-on-action not-disabled:hover:brightness-110",
    neutral: solidNeutral,
    danger: "bg-deva-danger text-deva-surface not-disabled:hover:brightness-110",
    warn: "bg-deva-warn text-deva-surface not-disabled:hover:brightness-110",
    inherit: solidNeutral
  },
  outline: {
    action: "border border-deva-action/50 text-deva-action not-disabled:hover:bg-deva-action/10",
    neutral: "border border-deva-ink-soft/50 text-deva-ink not-disabled:hover:bg-deva-surface-2",
    danger: "border border-deva-danger/50 text-deva-danger not-disabled:hover:bg-deva-danger-bg",
    warn: "border border-deva-warn/50 text-deva-warn not-disabled:hover:bg-deva-warn-bg",
    inherit: "border border-current/40 not-disabled:hover:bg-current/10"
  },
  quiet: {
    action: "text-deva-action not-disabled:hover:bg-deva-action/10",
    neutral: "text-deva-ink-soft not-disabled:hover:bg-deva-surface-2 not-disabled:hover:text-deva-ink",
    danger: "text-deva-danger not-disabled:hover:bg-deva-danger-bg",
    warn: "text-deva-warn not-disabled:hover:bg-deva-warn-bg",
    inherit: "not-disabled:hover:bg-current/10"
  }
};
function pressableClasses(inherit) {
  return cx(
    "transition-[background-color,color,filter,scale] duration-150 ease-out not-disabled:active:scale-[0.97] motion-reduce:not-disabled:active:scale-100 focus-visible:outline-3 focus-visible:outline-offset-2 disabled:opacity-60",
    inherit ? "focus-visible:outline-current" : "focus-visible:outline-deva-brand"
  );
}
var sizes = { sm: "h-9 px-3 text-sm", md: "h-11 px-4 text-base", lg: "h-12 px-5 text-base" };
var iconSizes = { sm: "[&>svg]:size-4", md: "[&>svg]:size-5", lg: "[&>svg]:size-5" };
function buttonClasses({
  variant = "solid",
  tone = "default",
  size = "md",
  fullWidth = false,
  className
} = {}) {
  const resolved = tone === "default" ? variant === "quiet" ? "neutral" : "action" : tone;
  return cx(
    "inline-flex items-center justify-center gap-2 rounded-deva",
    sizes[size],
    // El botón grande lleno es el del login, ya aprobado en negrita.
    variant === "solid" && size === "lg" ? "font-bold" : "font-semibold",
    toneClasses[variant][resolved],
    pressableClasses(tone === "inherit"),
    fullWidth && "w-full",
    className
  );
}
var Button = _react.forwardRef.call(void 0, function Button2({
  variant,
  tone,
  size = "md",
  fullWidth,
  className,
  loading = false,
  loadingLabel = "Cargando",
  startIcon,
  endIcon,
  disabled,
  type = "button",
  children,
  ...props
}, ref) {
  const icon = (node) => node && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: cx("inline-flex shrink-0", iconSizes[size]), children: node });
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      ref,
      type,
      disabled: disabled || loading,
      "aria-busy": loading || void 0,
      className: buttonClasses({ variant, tone, size, fullWidth, className }),
      ...props,
      children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "relative inline-flex items-center justify-center", children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "span",
          {
            "aria-hidden": loading || void 0,
            className: cx("inline-flex items-center gap-2", loading && "invisible"),
            children: [
              icon(startIcon),
              children,
              icon(endIcon)
            ]
          }
        ),
        loading && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Spinner, { label: loadingLabel }) })
      ] })
    }
  );
});

// src/ui/primitives/Tooltip.tsx








var _reactdom = require('react-dom');

// src/ui/primitives/floating.ts
var OPPOSITE = { top: "bottom", bottom: "top", left: "right", right: "left" };
var ALIGN = { start: 0, center: 0.5, end: 1 };
function placeFloating(anchor, size, view, { side, align = "center", offset = 0, padding = 8 }) {
  const room = {
    top: anchor.top - padding,
    bottom: view.height - padding - anchor.top - anchor.height,
    left: anchor.left - padding,
    right: view.width - padding - anchor.left - anchor.width
  };
  const vertical = side === "top" || side === "bottom";
  const need = (vertical ? size.height : size.width) + offset;
  const chosen = room[side] >= need || room[side] >= room[OPPOSITE[side]] ? side : OPPOSITE[side];
  const clamp = (value, max) => Math.max(padding, Math.min(value, max));
  if (vertical) {
    return {
      top: chosen === "top" ? anchor.top - offset - size.height : anchor.top + anchor.height + offset,
      left: clamp(anchor.left + (anchor.width - size.width) * ALIGN[align], view.width - padding - size.width),
      side: chosen
    };
  }
  return {
    top: clamp(anchor.top + (anchor.height - size.height) * ALIGN[align], view.height - padding - size.height),
    left: chosen === "left" ? anchor.left - offset - size.width : anchor.left + anchor.width + offset,
    side: chosen
  };
}

// src/ui/primitives/useAnchorRect.ts

function useAnchorRect(open, anchor) {
  const [rect, setRect] = _react.useState.call(void 0, null);
  _react.useLayoutEffect.call(void 0, () => {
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

// src/ui/primitives/Tooltip.tsx

var SKIP_DELAY_MS = 300;
var lastClosedAt = -Infinity;
var GAPS = { top: "pb-1.5", bottom: "pt-1.5", left: "pr-1.5", right: "pl-1.5" };
var ORIGINS = { top: "origin-bottom", bottom: "origin-top", left: "origin-right", right: "origin-left" };
function isFocusVisible(element) {
  try {
    return element.matches(":focus-visible");
  } catch (e) {
    return true;
  }
}
function Tooltip({
  content,
  children,
  placement = "bottom",
  delay = 300,
  decorative = false,
  open,
  className
}) {
  var _a;
  const id = _react.useId.call(void 0, );
  const wrapperRef = _react.useRef.call(void 0, null);
  const boxRef = _react.useRef.call(void 0, null);
  const timer = _react.useRef.call(void 0, void 0);
  const isOpen = _react.useRef.call(void 0, false);
  const pressed = _react.useRef.call(void 0, false);
  const [state, setState] = _react.useState.call(void 0, "closed");
  const [size, setSize] = _react.useState.call(void 0, null);
  const hasContent2 = content !== void 0 && content !== null && content !== false && content !== "";
  const visible = hasContent2 && (open != null ? open : state !== "closed");
  const [anchor] = _react.useState.call(void 0, () => ({
    get current() {
      var _a2, _b;
      return (_b = (_a2 = wrapperRef.current) == null ? void 0 : _a2.firstElementChild) != null ? _b : null;
    }
  }));
  const rect = useAnchorRect(visible, anchor);
  const show = (next) => {
    clearTimeout(timer.current);
    isOpen.current = true;
    setState(next);
  };
  const close = () => {
    clearTimeout(timer.current);
    if (isOpen.current && hasContent2) lastClosedAt = Date.now();
    isOpen.current = false;
    setState("closed");
  };
  _react.useEffect.call(void 0, () => () => clearTimeout(timer.current), []);
  _react.useEffect.call(void 0, () => {
    if (state === "closed") return void 0;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [state]);
  _react.useLayoutEffect.call(void 0, () => {
    const box = boxRef.current;
    if (!box) return setSize(null);
    const width = box.offsetWidth;
    const height = box.offsetHeight;
    setSize((last) => (last == null ? void 0 : last.width) === width && last.height === height ? last : { width, height });
  });
  const position = rect && size ? placeFloating(rect, size, { width: window.innerWidth, height: window.innerHeight }, { side: placement }) : null;
  const side = (_a = position == null ? void 0 : position.side) != null ? _a : placement;
  const fromChild = (event) => event.currentTarget.contains(event.target);
  const child = children;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "span",
    {
      ref: wrapperRef,
      className: cx("inline-flex [&>:disabled]:pointer-events-none", className),
      onPointerEnter: (event) => {
        if (event.pointerType === "touch" || pressed.current || isOpen.current) return;
        if (Date.now() - lastClosedAt < SKIP_DELAY_MS) return show("instant");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => show("animated"), delay);
      },
      onPointerLeave: () => {
        pressed.current = false;
        close();
      },
      onPointerDown: (event) => {
        if (!fromChild(event)) return;
        pressed.current = true;
        close();
      },
      onFocus: (event) => {
        if (pressed.current || isOpen.current || !fromChild(event)) return;
        if (isFocusVisible(event.target)) show("instant");
      },
      onBlur: close,
      children: [
        visible && !decorative ? _react.cloneElement.call(void 0, child, { "aria-describedby": cx(child.props["aria-describedby"], id) }) : children,
        visible && _reactdom.createPortal.call(void 0, 
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              ref: boxRef,
              "data-side": side,
              onClick: (event) => event.stopPropagation(),
              style: position ? { position: "fixed", top: position.top, left: position.left } : { position: "fixed", top: 0, left: 0, visibility: "hidden" },
              className: cx("z-[1700] flex w-max", GAPS[side], decorative && "pointer-events-none"),
              children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                "span",
                {
                  id,
                  role: "tooltip",
                  "data-instant": state === "instant" ? "" : void 0,
                  className: cx(
                    "max-w-72 rounded-[6px] bg-deva-ink px-2 py-1 font-deva text-xs font-medium break-words whitespace-pre-line text-deva-surface shadow-deva-sm",
                    ORIGINS[side],
                    state !== "instant" && "transition-[opacity,scale] duration-125 ease-out motion-reduce:transition-none starting:scale-[0.97] starting:opacity-0"
                  ),
                  children: content
                }
              )
            }
          ),
          document.body
        )
      ]
    }
  );
}

// src/ui/primitives/IconButton.tsx


var sizes2 = { sm: "size-8", md: "size-10", lg: "size-12" };
var iconSizes2 = { sm: "[&>svg]:size-4.5", md: "[&>svg]:size-5", lg: "[&>svg]:size-6" };
var IconButton = _react.forwardRef.call(void 0, function IconButton2({
  label,
  icon,
  size = "md",
  tone = "neutral",
  variant = "quiet",
  tooltip = true,
  tooltipPlacement,
  pressed,
  loading = false,
  disabled,
  className,
  type = "button",
  ...props
}, ref) {
  const content = tooltip === true ? label : tooltip || void 0;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Tooltip, { content, decorative: content === label, placement: tooltipPlacement, className, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      ref,
      type,
      "aria-label": label,
      "aria-pressed": pressed,
      "aria-busy": loading || void 0,
      disabled: disabled || loading,
      className: cx(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        sizes2[size],
        pressed ? "bg-deva-chip-bg text-deva-chip-ink not-disabled:hover:brightness-95" : toneClasses[variant][tone],
        pressableClasses(tone === "inherit")
      ),
      ...props,
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: cx("inline-flex", iconSizes2[size]), children: loading ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Spinner, {}) : icon })
    }
  ) });
});

// src/ui/primitives/icons.tsx

function Icon({ children, ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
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
function FirstPageIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M6 5v14M18 6l-6 6 6 6" }) });
}
function LastPageIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M18 5v14M6 6l6 6-6 6" }) });
}
function EyeIcon({ off, ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "3" }),
    off && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M3 3l18 18" })
  ] });
}
function UserIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "8", r: "4" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" })
  ] });
}
function LockIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M8 11V7a4 4 0 018 0v4" })
  ] });
}
function SearchIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "11", cy: "11", r: "7" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M20 20l-3.5-3.5" })
  ] });
}
function CloseIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M6 6l12 12M18 6L6 18" }) });
}
function ChevronRightIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M9 6l6 6-6 6" }) });
}
function ChevronDownIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M6 9l6 6 6-6" }) });
}
function FilterIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "16", cy: "6", r: "2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "10", cy: "12", r: "2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "18", cy: "18", r: "2" })
  ] });
}
function UploadIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M14 3v5h5M12 17v-6M9.5 13.5L12 11l2.5 2.5" })
  ] });
}
function WarnIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 3l10 18H2z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 10v5M12 18h0" })
  ] });
}
function InfoIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 11v5M12 8h0" })
  ] });
}
function CheckCircleIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M8 12.5l2.5 2.5L16 9.5" })
  ] });
}
function ErrorIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 7.5v5.5M12 16.5h0" })
  ] });
}
function CheckIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M5 12.5l4.5 4.5L19 7.5" }) });
}
function PlusIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 5v14M5 12h14" }) });
}
function MinusIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M5 12h14" }) });
}
function EditIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M14.5 6.5l3 3" })
  ] });
}
function TrashIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" }) });
}
function PrintIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M7 9V3h10v6M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M7 14h10v7H7z" })
  ] });
}
function MoreIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "5", r: "1" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "19", r: "1" })
  ] });
}
function RefreshIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M20 11a8 8 0 10-.9 4.5" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M20 4v7h-7" })
  ] });
}
function DownloadIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" }) });
}
function ArrowLeftIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M19 12H5M11 6l-6 6 6 6" }) });
}
function ChevronLeftIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M15 6l-6 6 6 6" }) });
}
function ChevronUpIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M6 15l6-6 6 6" }) });
}
function CalendarIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M8 3v4M16 3v4M3 10h18" })
  ] });
}
function ClockIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M12 7v5l3.5 2" })
  ] });
}
function BellIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Icon, { ...props, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M18 9a6 6 0 10-12 0c0 6-2.5 7.5-2.5 7.5h17S18 15 18 9z" }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M10 20a2.2 2.2 0 004 0" })
  ] });
}
function MenuIcon(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { ...props, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M4 6h16M4 12h16M4 18h16" }) });
}

// src/ui/primitives/Alert.tsx

var tones = {
  soft: {
    error: ["bg-deva-danger-bg", "text-deva-danger"],
    warn: ["bg-deva-warn-bg", "text-deva-warn"],
    ok: ["bg-deva-ok-bg", "text-deva-ok"],
    info: ["bg-deva-chip-bg", "text-deva-chip-ink"]
  },
  outline: {
    error: ["border border-deva-danger bg-deva-surface", "text-deva-danger"],
    warn: ["border border-deva-warn bg-deva-surface", "text-deva-warn"],
    ok: ["border border-deva-ok bg-deva-surface", "text-deva-ok"],
    info: ["border border-deva-chip-ink bg-deva-surface", "text-deva-chip-ink"]
  },
  solid: {
    error: ["bg-deva-danger", "text-deva-surface"],
    warn: ["bg-deva-warn", "text-deva-surface"],
    ok: ["bg-deva-ok", "text-deva-surface"],
    info: ["bg-deva-action", "text-deva-on-action"]
  }
};
var icons = { error: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ErrorIcon, {}), warn: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, WarnIcon, {}), ok: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CheckCircleIcon, {}), info: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, InfoIcon, {}) };
function Alert({
  tone = "error",
  variant = "soft",
  title,
  children,
  action,
  onClose,
  closeLabel = "Cerrar",
  icon,
  square = false,
  dense = false,
  role,
  className,
  ...props
}) {
  const [surface, ink] = tones[variant][tone];
  const shownIcon = icon === void 0 ? icons[tone] : icon;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      role: role != null ? role : tone === "error" ? "alert" : "status",
      className: cx(
        "flex items-start gap-3 px-4 text-sm",
        !square && "rounded-deva",
        dense ? "py-1" : "py-3",
        surface,
        ink,
        className
      ),
      ...props,
      children: [
        shownIcon && // Con botón de acción el primer renglón mide lo que mide el botón.
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: cx("flex h-5 shrink-0 items-center [&>svg]:size-5", !!action && "mt-2"), children: shownIcon }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-1 flex-wrap items-start gap-x-3 gap-y-2", children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: cx("min-w-0 flex-1 basis-56", !!action && "py-2", ink), children: [
            title && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "font-semibold", children: title }),
            children
          ] }),
          action && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0", children: action })
        ] }),
        onClose && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          IconButton,
          {
            size: "sm",
            tone: "inherit",
            label: closeLabel,
            icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CloseIcon, {}),
            onClick: onClose,
            className: action ? "mt-0.5 -mr-2" : "-my-1.5 -mr-2"
          }
        )
      ]
    }
  );
}

// src/ui/primitives/FieldGroup.tsx


// src/ui/primitives/fieldParts.tsx

var hasContent = (node) => node !== void 0 && node !== null && node !== false && node !== "";
function RequiredMark() {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: " *" });
}
var colors = { default: "text-deva-ink-soft", warn: "text-deva-warn", error: "text-deva-danger" };
function FieldHelper({ id, tone = "default", children, className }) {
  if (!hasContent(children)) return null;
  const error = tone === "error";
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "p",
    {
      id,
      role: error ? "alert" : void 0,
      className: cx("text-xs", colors[tone], className),
      children
    },
    error ? "error" : "help"
  );
}

// src/ui/primitives/FieldGroup.tsx

function useGroupMessages({ helperText, error }) {
  const id = _react.useId.call(void 0, );
  const invalid = hasContent(error);
  const message = error === true ? void 0 : error;
  const errorFromHelper = invalid && !hasContent(message);
  const parts = [
    { id: `${id}-help`, content: errorFromHelper ? void 0 : helperText, isError: false },
    { id: `${id}-error`, content: invalid ? errorFromHelper ? helperText : message : void 0, isError: true }
  ].filter((part) => hasContent(part.content));
  return {
    invalid,
    describedBy: parts.map((part) => part.id).join(" ") || void 0,
    messages: parts.map(
      (part) => part.isError ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { id: part.id, role: "alert", className: "mt-1.5 flex items-start gap-1.5 text-xs text-deva-danger", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ErrorIcon, { className: "size-4 shrink-0" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: part.content })
      ] }, "error") : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: part.id, className: "mt-1.5 text-xs text-deva-ink-soft", children: part.content }, "help")
    )
  };
}
function FieldGroupBase({
  label,
  hideLabel = false,
  row = false,
  required = false,
  helperText,
  error,
  role,
  contentClassName,
  className,
  children,
  "aria-describedby": describedBy,
  ...props
}) {
  const labelId = `${_react.useId.call(void 0, )}-legend`;
  const group = useGroupMessages({ helperText, error });
  const radios = role === "radiogroup";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "fieldset",
    {
      role,
      "aria-labelledby": labelId,
      "aria-describedby": [describedBy, group.describedBy].filter(Boolean).join(" ") || void 0,
      "aria-required": radios && required || void 0,
      "aria-invalid": radios && group.invalid || void 0,
      className: cx("min-w-0 border-0 p-0", className),
      ...props,
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "legend", { id: labelId, className: hideLabel ? "sr-only" : "mb-2 p-0 text-sm font-semibold text-deva-ink", children: [
          label,
          required && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: " *" }),
            !radios && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: " (obligatorio)" })
          ] })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "div",
          {
            className: contentClassName != null ? contentClassName : row ? "flex flex-wrap items-center gap-x-5 gap-y-2" : "flex flex-col items-start gap-2",
            children
          }
        ),
        group.messages
      ]
    }
  );
}
function FieldGroup(props) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, FieldGroupBase, { ...props });
}

// src/ui/primitives/ToggleButton.tsx


var SIZES = {
  sm: { box: "min-h-9 py-1 text-sm", padding: "px-3", bare: "px-6", icon: "w-4 [&>svg]:size-4" },
  md: { box: "min-h-11 py-1.5 text-base", padding: "px-4", bare: "px-[30px]", icon: "w-5 [&>svg]:size-5" }
};
var ToggleButton = _react.forwardRef.call(void 0, function ToggleButton2({ pressed, onChange, icon, size = "md", fullWidth = false, className, onClick, children, ...props }, ref) {
  const sizes3 = SIZES[size];
  const shown = pressed ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, CheckIcon, {}) : icon;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "button",
    {
      ref,
      type: "button",
      "aria-pressed": pressed,
      onClick: (event) => {
        onClick == null ? void 0 : onClick(event);
        if (!event.defaultPrevented) onChange(!pressed);
      },
      className: cx(
        // Mismo grosor de letra encendido o apagado: en negrita se ensancharía y correría a los vecinos.
        "inline-flex items-center justify-center gap-2 rounded-deva border text-center leading-tight font-medium",
        sizes3.box,
        shown ? sizes3.padding : sizes3.bare,
        pressed ? "border-deva-action bg-deva-action/10 text-deva-action not-disabled:hover:bg-deva-action/20" : "border-deva-ink-soft/50 bg-deva-surface text-deva-ink not-disabled:hover:bg-deva-surface-2",
        pressableClasses(false),
        "disabled:cursor-not-allowed",
        fullWidth && "w-full",
        className
      ),
      ...props,
      children: [
        shown && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: cx("inline-flex shrink-0 justify-center", sizes3.icon), children: shown }),
        children
      ]
    }
  );
});

// src/ui/primitives/ToggleGroup.tsx


function ToggleGroup({
  label,
  value,
  onChange,
  options,
  allowEmpty = false,
  size = "md",
  fullWidth = false,
  ...group
}) {
  const lockedId = `${_react.useId.call(void 0, )}-locked`;
  const on = options.filter((option) => value.includes(option.value));
  const locked = !allowEmpty && on.length === 1 ? on[0].value : void 0;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    FieldGroupBase,
    {
      ...group,
      label,
      contentClassName: fullWidth ? "grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-2" : "flex flex-wrap gap-2",
      children: [
        options.map((option) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          ToggleButton,
          {
            pressed: value.includes(option.value),
            icon: option.icon,
            size,
            fullWidth,
            disabled: option.disabled,
            "aria-describedby": option.value === locked ? lockedId : void 0,
            onChange: (pressed) => {
              if (!pressed && option.value === locked) return;
              onChange(
                options.filter((item) => item.value === option.value ? pressed : value.includes(item.value)).map((item) => item.value)
              );
            },
            children: [
              option.adornment,
              option.label
            ]
          },
          option.value
        )),
        locked !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: lockedId, className: "sr-only", children: "Tiene que quedar al menos una" })
      ]
    }
  );
}

// src/ui/primitives/Skeleton.tsx

var VARIANTS = {
  text: "block h-4 w-full rounded-deva",
  rect: "block rounded-deva",
  circle: "block rounded-full"
};
function Skeleton({ variant = "text", width, height, className, style, ...rest }) {
  const size = { ...style };
  if (width !== void 0) size.width = width;
  if (height !== void 0) size.height = height;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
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
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...rest, className: cx("space-y-2", className), children: Array.from({ length: lines }, (_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Skeleton, { width: lines > 1 && index === lines - 1 ? "60%" : void 0 }, index)) });
}
function SkeletonGroup({ label = "Cargando\u2026", children, ...rest }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...rest, role: "status", "aria-busy": "true", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: label }),
    children
  ] });
}

// src/ui/components/Select.tsx



// src/ui/primitives/floatingLabel.ts
var FLOATING_LABEL = "pointer-events-none absolute bg-linear-to-b from-transparent from-50% to-deva-surface to-50% px-1 transition-[top,left,font-size,color,translate] duration-150 motion-reduce:transition-none";
var FIELD_HEIGHT = { md: "h-14 text-base", sm: "h-10 text-sm" };
var LABEL_REST = {
  md: "top-1/2 -translate-y-1/2 text-base",
  sm: "top-1/2 -translate-y-1/2 text-sm"
};
function fieldLook(size, hideLabel, compact = false) {
  return { size: size != null ? size : compact ? "sm" : "md", hideLabel: hideLabel != null ? hideLabel : compact };
}

// src/ui/primitives/listNav.ts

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
  const buffer = _react.useRef.call(void 0, "");
  const timer = _react.useRef.call(void 0, void 0);
  _react.useEffect.call(void 0, () => () => clearTimeout(timer.current), []);
  const type = _react.useCallback.call(void 0, 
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
  const active = _react.useCallback.call(void 0, () => buffer.current !== "", []);
  return { type, active };
}
var isTypeaheadKey = (event) => event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

// src/ui/primitives/popup.ts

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
  const latest = _react.useRef.call(void 0, { refs, onOutside });
  latest.current = { refs, onOutside };
  _react.useEffect.call(void 0, () => {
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
  required,
  size: sizeProp,
  hideLabel: hideLabelProp,
  compact = false,
  className
}) {
  const { size, hideLabel } = fieldLook(sizeProp, hideLabelProp, compact);
  const autoId = _react.useId.call(void 0, );
  const baseId = id != null ? id : autoId;
  const labelId = `${baseId}-label`;
  const valueId = `${baseId}-value`;
  const listId = `${baseId}-listbox`;
  const helperId = `${baseId}-helper`;
  const optionId = (index) => `${baseId}-option-${index}`;
  const buttonRef = _react.useRef.call(void 0, null);
  const anchorRef = _react.useRef.call(void 0, null);
  const popupRef = _react.useRef.call(void 0, null);
  const [openState, setOpen] = _react.useState.call(void 0, false);
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const [highlighted, setHighlighted] = _react.useState.call(void 0, -1);
  const typeahead = useTypeahead();
  const open = openState && !disabled;
  const entries = emptyOption === void 0 ? [...options] : [{ value: "", label: emptyOption }, ...options];
  const labels = entries.map((entry) => entry.label);
  const disabledFlags = entries.map((entry) => Boolean(entry.disabled));
  const selectedIndex = entries.findIndex((entry) => entry.value === value);
  const displayText = selectedIndex >= 0 ? entries[selectedIndex].label : "";
  const floated = displayText !== "" || open || focused;
  const showPlaceholder = displayText === "" && Boolean(placeholder) && (hideLabel || floated);
  const rect = useAnchorRect(open, anchorRef);
  _react.useEffect.call(void 0, () => {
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
  const labelClasses = hideLabel ? "sr-only" : cx(
    FLOATING_LABEL,
    floated ? "top-0 left-3 -translate-y-1/2 text-xs" : cx(LABEL_REST[size], "left-3.5"),
    (focused || open) && !error ? "text-deva-action" : "text-deva-ink-soft"
  );
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: cx(!sets(className, "w") && "w-full", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ref: anchorRef, className: "relative has-[>button:disabled]:opacity-60", children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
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
          "aria-required": required || void 0,
          "aria-describedby": hasContent(helperText) ? helperId : void 0,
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
            "flex w-full items-center justify-between gap-2 rounded-deva border bg-deva-surface pr-3 pl-3.5 text-left text-deva-ink transition-[border-color,box-shadow] duration-150 focus:outline-none",
            FIELD_HEIGHT[size],
            error ? "border-deva-danger focus:shadow-[inset_0_0_0_1px_var(--deva-danger)]" : cx(
              "hover:border-deva-ink-soft focus:border-deva-action focus:shadow-[inset_0_0_0_1px_var(--deva-action)]",
              open ? "border-deva-action" : "border-deva-ink-soft/50"
            )
          ),
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { id: valueId, className: cx("block truncate", showPlaceholder && "text-deva-ink-soft"), children: displayText || (showPlaceholder ? placeholder : "") }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              ChevronDownIcon,
              {
                className: cx("size-4 shrink-0 text-deva-ink-soft transition-transform duration-150", open && "rotate-180")
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { id: labelId, className: labelClasses, children: [
        label,
        required && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, RequiredMark, {})
      ] }),
      name && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "input", { type: "hidden", name, value })
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, FieldHelper, { id: helperId, tone: error ? "error" : "default", className: "mt-1 ml-3.5", children: helperText }),
    open && _reactdom.createPortal.call(void 0, 
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          ref: popupRef,
          style: popupStyle(rect, { minWidth: rect == null ? void 0 : rect.width }),
          className: "z-[1500] overflow-auto rounded-[10px] border border-deva-line bg-deva-surface py-1 font-deva text-deva-ink shadow-deva-md",
          onMouseDown: (event) => event.preventDefault(),
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { id: listId, role: "listbox", "aria-labelledby": labelId, children: entries.map((entry, index) => {
            const isSelected = index === selectedIndex;
            return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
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

// src/ui/components/Pagination.tsx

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
  variant = "pages",
  showFirstLast = false,
  siblingCount = 1,
  boundaryCount = 1,
  pageSize,
  total,
  hasNext,
  pageSizeOptions = [],
  onPageSizeChange,
  disabled = false,
  className
}) {
  const simple = variant === "simple";
  const unknown = total === -1 || total === void 0 && pageCount === void 0 && hasNext !== void 0;
  const count = unknown ? 0 : pageCount != null ? pageCount : total !== void 0 && pageSize ? Math.ceil(total / pageSize) : 0;
  const first = page <= 1;
  const last = unknown ? hasNext === false : page >= count;
  const items = simple ? [] : pageItems(count, page, siblingCount, boundaryCount);
  let summary;
  if (total === 0) summary = "Sin resultados";
  else if (pageSize !== void 0 && (unknown || total !== void 0)) {
    const from = formatNumber((page - 1) * pageSize + 1);
    const to = formatNumber(unknown ? page * pageSize : Math.min(page * pageSize, total));
    if (!unknown) summary = `${from}\u2013${to} de ${formatNumber(total)}`;
    else summary = hasNext === false ? `${from}\u2013${to}` : `${from}\u2013${to} de m\xE1s de ${to}`;
  }
  const sizes3 = onPageSizeChange && pageSize !== void 0 && pageSizeOptions.length > 1 ? [.../* @__PURE__ */ new Set([...pageSizeOptions, pageSize])].sort((a, b) => a - b) : [];
  const arrow = (label, icon, off, target) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: simple ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, IconButton, { size: "sm", label, icon, disabled: disabled || off, onClick: () => onChange(target) }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "button",
    {
      type: "button",
      "aria-label": label,
      disabled: disabled || off,
      onClick: () => onChange(target),
      className: cx(buttonBase, "text-deva-ink hover:bg-deva-surface-2 [&>svg]:size-4"),
      children: icon
    }
  ) });
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      className: cx(
        "flex flex-wrap items-center gap-y-2 font-deva",
        simple ? "justify-end gap-x-6" : "justify-between gap-x-3"
      ),
      children: [
        (sizes3.length > 0 || summary !== void 0) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "div",
          {
            className: cx(
              "flex flex-wrap items-center gap-y-2 text-sm text-deva-ink-soft",
              simple ? "gap-x-6" : "gap-x-4"
            ),
            children: [
              sizes3.length > 0 && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", children: "Filas" }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  Select,
                  {
                    label: "Filas por p\xE1gina",
                    hideLabel: true,
                    size: "sm",
                    className: "w-20",
                    disabled,
                    value: String(pageSize),
                    options: sizes3.map((size) => ({ value: String(size), label: String(size) })),
                    onChange: (value) => onPageSizeChange(Number(value))
                  }
                )
              ] }),
              summary !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { "aria-live": "polite", className: "tabular-nums", children: summary })
            ]
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "nav", { "aria-label": "Paginaci\xF3n", className, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { className: "flex flex-wrap items-center gap-1", children: [
          showFirstLast && arrow("Primera p\xE1gina", /* @__PURE__ */ _jsxruntime.jsx.call(void 0, FirstPageIcon, {}), first, 1),
          arrow("P\xE1gina anterior", /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ChevronLeftIcon, {}), first, page - 1),
          items.map(
            (item) => typeof item === "number" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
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
            ) }, item) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { className: "inline-flex h-9 min-w-9 items-center justify-center text-deva-ink-soft", children: "\u2026" }, item)
          ),
          arrow("P\xE1gina siguiente", /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ChevronRightIcon, {}), last, page + 1),
          showFirstLast && !unknown && arrow("\xDAltima p\xE1gina", /* @__PURE__ */ _jsxruntime.jsx.call(void 0, LastPageIcon, {}), last, count)
        ] }) })
      ]
    }
  );
}

// src/ui/primitives/Checkbox.tsx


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
  className,
  labelClassName,
  labelledBy,
  describedBy
}) {
  const autoId = _react.useId.call(void 0, );
  const inputId = id != null ? id : autoId;
  const helperId = `${inputId}-helper`;
  const ref = _react.useRef.call(void 0, null);
  _react.useEffect.call(void 0, () => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, checked]);
  const filled = checked || indeterminate;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className, children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "label",
      {
        className: cx(
          labelClassName != null ? labelClassName : "inline-flex items-center gap-2.5",
          "cursor-pointer has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-60"
        ),
        children: [
          /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "relative inline-flex shrink-0", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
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
                "aria-labelledby": labelledBy,
                "aria-describedby": cx(describedBy, !!helperText && helperId) || void 0,
                onChange: (event) => {
                  if (!disabled) onChange(event.target.checked);
                },
                className: "peer sr-only"
              }
            ),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              "span",
              {
                "aria-hidden": true,
                className: cx(
                  "flex size-5 items-center justify-center rounded border-2 transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-deva-action",
                  filled ? "bg-deva-action text-deva-on-action" : "bg-deva-surface",
                  error ? "border-deva-danger" : filled ? "border-deva-action" : "border-deva-ink-soft/60"
                ),
                children: filled && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    className: "size-4",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "3",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: indeterminate ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M6 12h12" }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: "M5 12.5l4.5 4.5L19 7.5" })
                  }
                )
              }
            )
          ] }),
          label && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: labelClassName ? "flex min-w-0 flex-1 items-center gap-3" : "text-sm text-deva-ink", children: label })
        ]
      }
    ),
    helperText && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { id: helperId, className: cx("mt-1 ml-7 text-xs", error ? "text-deva-danger" : "text-deva-ink-soft"), children: helperText })
  ] });
}

// src/ui/components/DataTable/DataTable.tsx


// src/ui/components/DataTable/columns.tsx

var ALIGN2 = { start: "text-left", center: "text-center", end: "text-right" };
var alignOf = (column) => {
  var _a;
  return (_a = column.align) != null ? _a : column.numeric ? "end" : void 0;
};
function columnClasses(column) {
  const align = alignOf(column);
  return cx(align && ALIGN2[align], column.numeric && "tabular-nums", column.className);
}
var CELL_HEIGHT = { normal: "h-14", compact: "h-10" };
var CELL_PADDING = { normal: "px-4 py-2", compact: "px-4 py-1.5" };
var columnStyle = (column) => ({ width: column.width });
var inner = (value) => value === void 0 ? void 0 : Math.max(value - 32, 0);
var NO_WRAP_WIDTH = 320;
function cellContent(column, content) {
  const { noWrap, minWidth, maxWidth, width } = column;
  if (!noWrap && minWidth === void 0 && maxWidth === void 0) return content;
  const limit = maxWidth != null ? maxWidth : noWrap ? typeof width === "number" ? width : NO_WRAP_WIDTH : void 0;
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ref: noWrap ? (element) => {
        var _a;
        if (element) element.title = (_a = element.textContent) != null ? _a : "";
      } : void 0,
      style: { minWidth: inner(minWidth), maxWidth: inner(limit) },
      className: noWrap ? "truncate *:truncate" : void 0,
      children: content
    }
  );
}

// src/ui/components/DataTable/rowClick.ts
var INTERACTIVE = [
  "a",
  "button",
  "input",
  "select",
  "textarea",
  "label",
  "summary",
  "[role=button]",
  "[role=link]",
  "[role=menuitem]",
  "[role=menuitemcheckbox]",
  "[role=menuitemradio]",
  "[role=checkbox]",
  "[role=radio]",
  "[role=switch]",
  "[role=combobox]",
  "[role=option]",
  "[role=tab]",
  "[contenteditable]:not([contenteditable=false])",
  "[tabindex]",
  "[data-no-row-click]"
].join(",");
function fromControl(target, row) {
  if (!row.contains(target)) return true;
  for (let element = target; element && element !== row; element = element.parentElement) {
    if (element.matches(INTERACTIVE)) return true;
  }
  return false;
}
function selectingText(row, before) {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || String(selection) === before) return false;
  return row.contains(selection.anchorNode) || row.contains(selection.focusNode);
}
var opensRow = (target, row, before) => !fromControl(target, row) && !selectingText(row, before);

// src/ui/components/DataTable/SelectCell.tsx


function SelectCell({ label, checked, disabled, reason, onChange, className }) {
  const shift = _react.useRef.call(void 0, false);
  const box = /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Checkbox,
    {
      className: "flex",
      ariaLabel: label,
      checked,
      disabled,
      onChange: (value) => {
        onChange(value, shift.current);
        shift.current = false;
      }
    }
  );
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "td",
    {
      "data-no-row-click": true,
      className: cx("w-12 px-3.5 py-1 select-none", className),
      onMouseDownCapture: (event) => {
        shift.current = event.shiftKey;
      },
      onKeyDownCapture: (event) => {
        shift.current = event.shiftKey;
      },
      onClickCapture: (event) => {
        if (event.shiftKey) shift.current = true;
      },
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex", children: reason ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "data-reason": "", className: "inline-flex", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Tooltip, { content: reason, decorative: true, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "inline-flex", children: box }) }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: reason })
      ] }) : box })
    }
  );
}

// src/ui/components/DataTable/sort.ts
var collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });
var isEmpty = (value) => value === null || value === void 0 || value === "" || Number.isNaN(value) || value instanceof Date && Number.isNaN(value.getTime());
var isText = (value) => typeof value === "string";
function compare(a, b) {
  if (isText(a) || isText(b)) return collator.compare(String(a), String(b));
  return Number(a) - Number(b);
}
function sortRows(rows, columns, sort) {
  var _a;
  const get = sort && ((_a = columns.find((column) => column.key === sort.key)) == null ? void 0 : _a.sortValue);
  if (!sort || !get) return rows;
  const sign = sort.direction === "asc" ? 1 : -1;
  return rows.map((row, index) => ({ row, index, value: get(row) })).sort((a, b) => {
    const emptyA = isEmpty(a.value);
    const emptyB = isEmpty(b.value);
    if (emptyA || emptyB) return Number(emptyA) - Number(emptyB) || a.index - b.index;
    return compare(a.value, b.value) * sign || a.index - b.index;
  }).map((entry) => entry.row);
}
function nextSort(column, sort) {
  var _a;
  const first = (_a = column.sortFirst) != null ? _a : "asc";
  if ((sort == null ? void 0 : sort.key) !== column.key) return { key: column.key, direction: first };
  if (sort.direction !== first) return null;
  return { key: column.key, direction: first === "asc" ? "desc" : "asc" };
}
function shallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.is(a[key], b[key]));
}
function sameRows(a, b) {
  return a.length === b.length && a.every((row, index) => shallowEqual(row, b[index]));
}

// src/ui/components/DataTable/TableHead.tsx

var ARIA_SORT = { asc: "ascending", desc: "descending" };
function TableHead({
  columns,
  sort,
  onSort,
  selection,
  bar,
  expandable,
  chevron,
  sticky
}) {
  const cell = cx("h-[42px]", sticky && "bg-deva-surface shadow-[inset_0_-1px_0_var(--deva-line)]");
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "thead", { className: sticky ? "sticky top-0 z-10" : void 0, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "tr", { className: cx("border-b border-deva-line", bar && "relative"), children: [
    selection && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "th", { scope: "col", className: cx(cell, "w-12 px-3.5 py-1"), children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Checkbox, { className: "flex", ariaLabel: "Marcar todas", ...selection }) }),
      bar && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "absolute top-1/2 left-12 flex -translate-y-1/2 items-center gap-3 text-left text-sm font-medium text-deva-ink", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "font-semibold tabular-nums", children: bar.label }),
        bar.actions,
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Button, { variant: "quiet", tone: "action", size: "sm", onClick: bar.onClear, children: "Desmarcar todo" })
      ] })
    ] }),
    expandable && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { scope: "col", className: cx(cell, "w-12 px-2"), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only", children: "Detalle" }) }),
    columns.map((column) => {
      const direction = (sort == null ? void 0 : sort.key) === column.key ? sort.direction : void 0;
      const sortable = Boolean(column.sortValue);
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "th",
        {
          scope: "col",
          "aria-sort": sortable ? direction ? ARIA_SORT[direction] : "none" : void 0,
          "aria-label": column.headerLabel,
          style: columnStyle(column),
          className: cx(
            cell,
            "px-4 py-1 text-xs font-semibold whitespace-nowrap text-deva-ink-soft",
            columnClasses(column)
          ),
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { "data-covered": bar ? "" : void 0, className: bar ? "pointer-events-none opacity-0" : void 0, children: sortable ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "button",
            {
              type: "button",
              "aria-label": column.headerLabel,
              tabIndex: bar ? -1 : void 0,
              onClick: () => onSort(nextSort(column, sort)),
              className: cx(
                "group inline-flex cursor-pointer items-center align-middle gap-1 rounded font-semibold hover:text-deva-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deva-action",
                alignOf(column) === "end" && "flex-row-reverse",
                direction && "text-deva-ink"
              ),
              children: [
                column.header,
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  ArrowLeftIcon,
                  {
                    className: cx(
                      "size-3.5 shrink-0 transition-[rotate,opacity] duration-150 motion-reduce:transition-none",
                      direction === "desc" ? "-rotate-90" : "rotate-90",
                      !direction && "opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60"
                    )
                  }
                )
              ]
            }
          ) : column.header })
        },
        column.key
      );
    }),
    chevron && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "th", { "aria-hidden": true, className: cx(cell, "w-12") })
  ] }) });
}

// src/ui/components/DataTable/usePagination.ts

function usePagination(pagination, total, sortSignature) {
  var _a, _b;
  const [internal, setInternal] = _react.useState.call(void 0, 1);
  const [chosen, setChosen] = _react.useState.call(void 0, null);
  if (chosen && chosen.base !== (pagination == null ? void 0 : pagination.pageSize)) setChosen(null);
  const size = chosen && chosen.base === (pagination == null ? void 0 : pagination.pageSize) ? chosen.size : (_a = pagination == null ? void 0 : pagination.pageSize) != null ? _a : Math.max(total, 1);
  const requested = (_b = pagination == null ? void 0 : pagination.page) != null ? _b : internal;
  const count = Math.max(1, Math.ceil(total / size));
  const page = Math.min(Math.max(requested, 1), count);
  const goTo = (next) => {
    var _a2;
    setInternal(next);
    if (next !== requested) (_a2 = pagination == null ? void 0 : pagination.onPageChange) == null ? void 0 : _a2.call(pagination, next);
  };
  const lastSort = _react.useRef.call(void 0, sortSignature);
  _react.useEffect.call(void 0, () => {
    if (!pagination) return;
    if (lastSort.current !== sortSignature) {
      lastSort.current = sortSignature;
      goTo(1);
    } else if (total > 0 && requested > count) {
      goTo(count);
    }
  });
  return {
    page,
    size,
    start: (page - 1) * size,
    goTo,
    setSize(next) {
      var _a2;
      setChosen({ base: pagination.pageSize, size: next });
      (_a2 = pagination.onPageSizeChange) == null ? void 0 : _a2.call(pagination, next);
      goTo(1);
    }
  };
}

// src/ui/components/DataTable/useRowFocus.ts

var FOCUSABLE = 'button:not(:disabled),a[href],input:not(:disabled),select,textarea,[tabindex="0"]';
function useRowFocus(keys, fallback) {
  const bodyRef = _react.useRef.call(void 0, null);
  const [lastUsed, setLastUsed] = _react.useState.call(void 0, );
  const focused = _react.useRef.call(void 0, null);
  const tabKey = lastUsed !== void 0 && keys.includes(lastUsed) ? lastUsed : fallback != null ? fallback : keys[0];
  const rowElements = () => {
    var _a, _b;
    return Array.from((_b = (_a = bodyRef.current) == null ? void 0 : _a.querySelectorAll(":scope > tr[data-row-key]")) != null ? _b : []);
  };
  _react.useLayoutEffect.call(void 0, () => {
    var _a;
    const last = focused.current;
    if (!last) return;
    const rows = rowElements();
    const index = rows.findIndex((row) => row.getAttribute("data-row-key") === last.key);
    if (index >= 0) last.index = index;
    if (document.activeElement && document.activeElement !== document.body) return;
    const neighbor = rows[Math.min(last.index, rows.length - 1)];
    if (!neighbor) return;
    (_a = neighbor.hasAttribute("tabindex") ? neighbor : neighbor.querySelector(FOCUSABLE)) == null ? void 0 : _a.focus();
  });
  return {
    bodyRef,
    tabKey,
    trackFocus: (key) => ({
      onFocus: (event) => {
        if (!event.currentTarget.contains(event.target)) return;
        focused.current = { key, index: keys.indexOf(key) };
        setLastUsed(key);
      },
      // Al sacar o mover la fila React no avisa: ahí queda anotada y el efecto de arriba la recupera.
      onBlur: () => {
        focused.current = null;
      }
    }),
    /** Devuelve si la tecla era para moverse entre filas. */
    move(event, key) {
      var _a;
      const index = keys.indexOf(key);
      const target = {
        ArrowUp: index - 1,
        ArrowDown: index + 1,
        Home: 0,
        End: keys.length - 1
      }[event.key];
      if (target === void 0) return false;
      event.preventDefault();
      (_a = rowElements()[target]) == null ? void 0 : _a.focus();
      return true;
    }
  };
}

// src/ui/components/DataTable/useScrollEdges.ts

function useScrollEdges() {
  const ref = _react.useRef.call(void 0, null);
  const [edges, setEdges] = _react.useState.call(void 0, { left: false, right: false, gutter: 0 });
  const last = _react.useRef.call(void 0, edges);
  const measure = () => {
    const element = ref.current;
    if (!element) return;
    const next = {
      left: element.scrollLeft > 0,
      right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
      // La barra de scroll vertical: la sombra va adentro.
      gutter: Math.max(element.offsetWidth - element.clientWidth, 0)
    };
    const previous = last.current;
    if (next.left === previous.left && next.right === previous.right && next.gutter === previous.gutter) return;
    last.current = next;
    setEdges(next);
  };
  _react.useLayoutEffect.call(void 0, measure);
  _react.useLayoutEffect.call(void 0, () => {
    if (!ref.current || typeof ResizeObserver === "undefined") return void 0;
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, edges, onScroll: measure };
}

// src/ui/components/DataTable/useSelection.ts

function useSelection(selection, rows, rowKey) {
  var _a;
  const anchor = _react.useRef.call(void 0, null);
  const selected = (_a = selection == null ? void 0 : selection.selected) != null ? _a : [];
  const marked = new Set(selected);
  const canSelect = (row) => {
    var _a2, _b;
    return (_b = (_a2 = selection == null ? void 0 : selection.isRowSelectable) == null ? void 0 : _a2.call(selection, row)) != null ? _b : true;
  };
  const selectable = selection ? rows.filter(canSelect) : [];
  const count = selectable.filter((row) => marked.has(rowKey(row))).length;
  const set = (keys, checked) => {
    const changed = new Set(keys);
    selection == null ? void 0 : selection.onChange(
      checked ? [...selected, ...keys.filter((key) => !marked.has(key))] : selected.filter((key) => !changed.has(key))
    );
  };
  return {
    selected,
    isSelected: (key) => marked.has(key),
    canSelect,
    anySelectable: selectable.length > 0,
    all: selectable.length > 0 && count === selectable.length,
    some: count > 0 && count < selectable.length,
    toggleAll: (checked) => set(selectable.map(rowKey), checked),
    toggle(key, checked, range2) {
      let keys = [key];
      const order = rows.map(rowKey);
      const from = range2 && anchor.current !== null ? order.indexOf(anchor.current) : -1;
      if (from >= 0) {
        const to = order.indexOf(key);
        keys = rows.slice(Math.min(from, to), Math.max(from, to) + 1).filter(canSelect).map(rowKey);
      }
      anchor.current = key;
      set(keys, checked);
    }
  };
}

// src/ui/components/DataTable/DataTable.tsx

function Cell({ primary, secondary }) {
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-sm font-semibold text-deva-ink", children: primary }),
    secondary && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-xs text-deva-ink-soft", children: secondary })
  ] });
}
var TONES = {
  warn: "bg-deva-warn-bg",
  danger: "bg-deva-danger-bg",
  ok: "bg-deva-ok-bg",
  muted: "bg-deva-surface-2"
};
var SKELETON_ROWS = 6;
function skeletonSide(column) {
  const align = alignOf(column);
  return align === "end" ? "ml-auto" : align === "center" ? "mx-auto" : void 0;
}
function DataTable(props) {
  var _a, _b, _c, _d;
  const {
    columns,
    rows,
    rowKey,
    onRowClick,
    empty,
    loading = false,
    error,
    onRetry,
    footer,
    label,
    caption,
    onSortedRowsChange,
    rowLabel,
    isRowActive,
    rowTone,
    selection,
    selectionBar,
    pagination,
    minWidth = 760,
    maxHeight,
    density = "normal",
    renderExpanded,
    onExpandedChange
  } = props;
  const baseId = _react.useId.call(void 0, );
  const visible = columns.filter((column) => !column.hidden);
  const [ownSort, setOwnSort] = _react.useState.call(void 0, (_a = props.defaultSort) != null ? _a : null);
  const sort = props.sort !== void 0 ? props.sort : ownSort;
  const changeSort = (next) => {
    var _a2;
    setOwnSort(next);
    (_a2 = props.onSortChange) == null ? void 0 : _a2.call(props, next);
  };
  const sorted = _react.useMemo.call(void 0, () => sortRows(rows, columns, sort), [rows, columns, sort]);
  const notified = _react.useRef.call(void 0, );
  _react.useEffect.call(void 0, () => {
    if (!onSortedRowsChange) return;
    const previous = notified.current;
    notified.current = sorted;
    if (!previous || !sameRows(previous, sorted)) onSortedRowsChange(sorted);
  });
  const pages = usePagination(pagination, sorted.length, sort ? `${sort.key} ${sort.direction}` : "");
  const shown = pagination ? sorted.slice(pages.start, pages.start + pages.size) : sorted;
  const marks = useSelection(selection, sorted, rowKey);
  const marking = Boolean(selection) && marks.selected.length > 0;
  const [ownExpanded, setOwnExpanded] = _react.useState.call(void 0, []);
  const expanded = (_b = props.expanded) != null ? _b : ownExpanded;
  const toggleExpanded = (key) => {
    const next = expanded.includes(key) ? expanded.filter((other) => other !== key) : [...expanded, key];
    setOwnExpanded(next);
    onExpandedChange == null ? void 0 : onExpandedChange(next);
  };
  const keys = shown.map(rowKey);
  const activeRow = isRowActive && shown.find(isRowActive);
  const focus = useRowFocus(keys, activeRow ? rowKey(activeRow) : void 0);
  const scroll = useScrollEdges();
  const leading = (selection ? 1 : 0) + (renderExpanded ? 1 : 0);
  const span = leading + visible.length + (onRowClick ? 1 : 0);
  const cellHeight = CELL_HEIGHT[density];
  const sticky = maxHeight !== void 0;
  const pinnedFoot = sticky ? "bg-deva-surface shadow-[inset_0_1px_0_var(--deva-line)]" : void 0;
  const hasFooter = rows.length > 0 && visible.some((column) => column.footer !== void 0);
  const selectedOnPress = _react.useRef.call(void 0, "");
  const handleKeyDown = (event, row, key) => {
    if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return;
    if (focus.move(event, key)) return;
    if (event.key === "Enter") {
      event.preventDefault();
      onRowClick(row);
    } else if (event.key === " " && selection) {
      event.preventDefault();
      if (marks.canSelect(row)) marks.toggle(key, !marks.isSelected(key), event.shiftKey);
    }
  };
  const dataRow = (row, index) => {
    var _a2, _b2, _c2, _d2, _e;
    const key = keys[index];
    const position = (pagination ? pages.start : 0) + index + 1;
    const name = (_a2 = rowLabel == null ? void 0 : rowLabel(row)) != null ? _a2 : `fila ${position}`;
    const active = Boolean(isRowActive == null ? void 0 : isRowActive(row));
    const marked = Boolean(selection) && marks.isSelected(key);
    const tone = (_b2 = rowTone == null ? void 0 : rowTone(row)) != null ? _b2 : void 0;
    const open = Boolean(renderExpanded) && expanded.includes(key);
    const detailId = `${baseId}-detail-${position}`;
    const background = active ? "bg-deva-action/20" : marked ? "bg-deva-action/10" : tone && TONES[tone];
    const selectable = marks.canSelect(row);
    const cell = cx(cellHeight, CELL_PADDING[density], "*:align-middle");
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _react.Fragment, { children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "tr",
        {
          "data-row-key": key,
          "data-tone": tone,
          "data-active": active ? "" : void 0,
          "aria-current": active ? "true" : void 0,
          "aria-label": rowLabel == null ? void 0 : rowLabel(row),
          tabIndex: onRowClick ? key === focus.tabKey ? 0 : -1 : void 0,
          onMouseDown: () => {
            selectedOnPress.current = String(window.getSelection());
          },
          onClick: onRowClick ? (event) => {
            const before = selectedOnPress.current;
            selectedOnPress.current = "";
            if (opensRow(event.target, event.currentTarget, before)) onRowClick(row);
          } : void 0,
          onKeyDown: onRowClick ? (event) => handleKeyDown(event, row, key) : void 0,
          ...focus.trackFocus(key),
          className: cx(
            "border-b border-deva-line last:border-b-0",
            background,
            // La fila abierta tiene además una marca al costado: no depende sólo del color.
            active && "[&>td:first-child]:shadow-[inset_3px_0_0_var(--deva-action)]",
            onRowClick && "cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deva-action",
            onRowClick && (background ? "hover:brightness-95" : "hover:bg-deva-surface-2")
          ),
          children: [
            selection && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              SelectCell,
              {
                label: `Marcar ${(_d2 = (_c2 = selection.label) == null ? void 0 : _c2.call(selection, row)) != null ? _d2 : name}`,
                checked: marked,
                disabled: !selectable,
                reason: selectable ? void 0 : (_e = selection.selectableReason) == null ? void 0 : _e.call(selection, row),
                onChange: (checked, range2) => marks.toggle(key, checked, range2),
                className: cellHeight
              }
            ),
            renderExpanded && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { "data-no-row-click": true, className: cx(cellHeight, "w-12 px-2 py-1"), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
              IconButton,
              {
                size: "sm",
                label: `Detalle de ${name}`,
                tooltip: false,
                icon: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  ChevronRightIcon,
                  {
                    className: cx(
                      "transition-transform duration-150 motion-reduce:transition-none",
                      open && "rotate-90"
                    )
                  }
                ),
                "aria-expanded": open,
                "aria-controls": open ? detailId : void 0,
                onClick: () => toggleExpanded(key)
              }
            ) }),
            visible.map((column) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { style: columnStyle(column), className: cx(cell, columnClasses(column)), children: cellContent(column, column.cell(row)) }, column.key)),
            onRowClick && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: cx(cellHeight, "pr-3 text-deva-ink-soft/60"), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ChevronRightIcon, { className: "size-4" }) })
          ]
        }
      ),
      open && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "tr", { id: detailId, className: "border-b border-deva-line bg-deva-surface-2 last:border-b-0", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { colSpan: span, className: "px-4 py-3", children: renderExpanded(row) }) })
    ] }, key);
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "relative overflow-hidden rounded-xl border border-deva-line bg-deva-surface", children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden", children: loading && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "h-full w-1/3 animate-pulse bg-deva-action motion-reduce:animate-none" }) }),
    error && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "p-3", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      Alert,
      {
        action: onRetry && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          Button,
          {
            size: "sm",
            variant: "outline",
            tone: "danger",
            loading,
            loadingLabel: "Reintentando",
            onClick: onRetry,
            children: "Reintentar"
          }
        ),
        children: error
      }
    ) }),
    loading && rows.length === 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "status", className: "sr-only", children: "Cargando\u2026" }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "relative", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          ref: scroll.ref,
          onScroll: scroll.onScroll,
          style: { maxHeight },
          className: sticky ? cx("overflow-auto scroll-pt-[42px]", hasFooter && "scroll-pb-14") : "overflow-x-auto",
          children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "table",
            {
              "aria-label": label,
              "aria-busy": loading || void 0,
              style: { minWidth },
              className: "w-full border-collapse text-left",
              children: [
                caption && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "caption", { className: "px-4 py-3 text-left text-sm font-semibold text-deva-ink", children: caption }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  TableHead,
                  {
                    columns: visible,
                    sort,
                    onSort: changeSort,
                    selection: selection && {
                      checked: marks.all,
                      indeterminate: marks.some,
                      disabled: !marks.anySelectable,
                      onChange: marks.toggleAll
                    },
                    bar: marking ? {
                      label: (_d = (_c = selection.countLabel) == null ? void 0 : _c.call(selection, marks.selected.length)) != null ? _d : `Selecci\xF3n: ${marks.selected.length}`,
                      actions: typeof selectionBar === "function" ? selectionBar(marks.selected) : selectionBar,
                      onClear: () => selection.onChange([])
                    } : void 0,
                    expandable: Boolean(renderExpanded),
                    chevron: Boolean(onRowClick),
                    sticky
                  }
                ),
                /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                  "tbody",
                  {
                    ref: focus.bodyRef,
                    className: cx(
                      // Sin esto, un número o un texto sueltos salen más grandes que las celdas armadas.
                      "text-sm transition-opacity duration-150 motion-reduce:transition-none",
                      loading && rows.length > 0 && "opacity-60"
                    ),
                    children: [
                      shown.map(dataRow),
                      rows.length === 0 && loading && Array.from({ length: SKELETON_ROWS }, (_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                        "tr",
                        {
                          "data-skeleton": "",
                          "aria-hidden": "true",
                          className: "border-b border-deva-line last:border-b-0",
                          children: Array.from({ length: span }, (_2, column) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: cx(cellHeight, CELL_PADDING[density]), children: column < leading + visible.length && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                            Skeleton,
                            {
                              width: column < leading ? 20 : `${80 - (index + column) % 3 * 15}%`,
                              className: column < leading ? void 0 : skeletonSide(visible[column - leading])
                            }
                          ) }, column))
                        },
                        index
                      )),
                      rows.length === 0 && !loading && !error && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "tr", { children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { colSpan: span, className: "px-4 py-12 text-center", children: empty != null ? empty : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "text-base font-semibold text-deva-ink", children: "No hay resultados" }) }) })
                    ]
                  }
                ),
                hasFooter && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "tfoot",
                  {
                    className: cx("border-t border-deva-line text-sm text-deva-ink", sticky && "sticky bottom-0 z-10"),
                    children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "tr", { className: "font-bold", children: [
                      Array.from({ length: leading }, (_, index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: pinnedFoot }, index)),
                      visible.map((column) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                        "td",
                        {
                          style: columnStyle(column),
                          className: cx("px-4 py-3", columnClasses(column), pinnedFoot),
                          children: typeof column.footer === "function" ? column.footer(sorted) : column.footer
                        },
                        column.key
                      )),
                      onRowClick && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "td", { className: pinnedFoot })
                    ] })
                  }
                )
              ]
            }
          )
        }
      ),
      scroll.edges.left && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          "aria-hidden": true,
          "data-shadow": "left",
          className: "pointer-events-none absolute inset-y-0 left-0 z-20 w-4 bg-linear-to-r from-deva-ink/15 to-transparent"
        }
      ),
      scroll.edges.right && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "div",
        {
          "aria-hidden": true,
          "data-shadow": "right",
          style: { right: scroll.edges.gutter },
          className: "pointer-events-none absolute inset-y-0 z-20 w-4 bg-linear-to-l from-deva-ink/15 to-transparent"
        }
      )
    ] }),
    pagination && rows.length > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "border-t border-deva-line px-4 py-2", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      Pagination,
      {
        variant: "simple",
        page: pages.page,
        pageSize: pages.size,
        total: sorted.length,
        pageSizeOptions: pagination.pageSizeOptions,
        onChange: pages.goTo,
        onPageSizeChange: pages.setSize
      }
    ) }),
    footer && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "border-t border-deva-line px-4 py-2.5 text-sm text-deva-ink-soft", children: footer })
  ] });
}

// src/ui/primitives/Card.tsx

var PADDINGS = { none: "p-0", sm: "p-3", md: "p-5" };
function Card({
  as = "div",
  padding = "md",
  onClick,
  interactive,
  highlighted = false,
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
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Tag,
    {
      ...rest,
      role: isInteractive ? "button" : rest.role,
      tabIndex: isInteractive ? 0 : rest.tabIndex,
      onClick: isInteractive ? onClick : void 0,
      onKeyDown: isInteractive ? handleKeyDown : onKeyDown,
      className: cx(
        "rounded-deva border bg-deva-surface font-deva text-deva-ink shadow-deva-sm",
        highlighted ? "border-deva-action" : "border-deva-line",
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
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...rest, className: cx("flex items-start justify-between gap-3 px-5 pt-5 pb-2", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Heading, { className: "text-base font-semibold tracking-[-0.01em] text-deva-ink", children: title }),
      description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "mt-0.5 text-sm text-deva-ink-soft", children: description })
    ] }),
    action && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0", children: action })
  ] });
}
function CardContent({ className, ...rest }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { ...rest, className: cx("px-5 py-3 text-sm", className) });
}
function CardFooter({ className, ...rest }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "div",
    {
      ...rest,
      className: cx("flex flex-wrap items-center justify-end gap-2 border-t border-deva-line px-5 py-3", className)
    }
  );
}

// src/ui/components/EmptyState.tsx

var SIZES2 = {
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
  const s = SIZES2[size];
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "div",
    {
      ...rest,
      "data-size": size,
      className: cx("flex flex-col items-center px-4 text-center font-deva text-deva-ink", s.box, className),
      children: [
        icon && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", className: cx("mb-1 inline-flex text-deva-ink-soft", s.icon), children: icon }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Heading, { className: cx("font-semibold tracking-[-0.01em]", s.title), children: title }),
        description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: cx("max-w-sm text-deva-ink-soft", s.text), children: description }),
        action && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-2", children: action })
      ]
    }
  );
}

// src/ui/components/ErrorState.tsx

function ErrorState({ message, onRetry, retrying = false, size = "md", ...props }) {
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Alert,
    {
      ...props,
      tone: "warn",
      variant: "outline",
      role: "presentation",
      dense: size === "sm",
      action: onRetry && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        Button,
        {
          size: "sm",
          variant: "outline",
          tone: "warn",
          loading: retrying,
          loadingLabel: "Reintentando",
          onClick: onRetry,
          children: "Reintentar"
        }
      ),
      children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { role: "alert", children: message })
    }
  );
}

// src/ui/charts/palette.ts
var CATEGORY_TONES = ["blue", "orange", "teal", "amber", "violet", "pink"];
var chartVars = [
  "[--deva-chart-1:#1E73BE]",
  "[--deva-chart-2:#f47230]",
  "[--deva-chart-3:#00b894]",
  "[--deva-chart-4:#f2a600]",
  "[--deva-chart-5:#6a4ce2]",
  "[--deva-chart-6:#ee7fac]",
  "[[data-theme=dark]_&]:[--deva-chart-1:#338ced]",
  "[[data-theme=dark]_&]:[--deva-chart-2:#e76624]",
  "[[data-theme=dark]_&]:[--deva-chart-3:#00a888]",
  "[[data-theme=dark]_&]:[--deva-chart-4:#d28e05]",
  "[[data-theme=dark]_&]:[--deva-chart-5:#9887ef]",
  "[[data-theme=dark]_&]:[--deva-chart-6:#e24d8b]"
].join(" ");
function chartColor(i) {
  return Number.isInteger(i) && i >= 0 && i < CATEGORY_TONES.length ? `var(--deva-chart-${i + 1})` : "var(--deva-ink-soft)";
}
var CATEGORY_SOFT = {
  blue: "bg-[color-mix(in_srgb,var(--deva-chart-1)_20%,var(--deva-surface))]",
  orange: "bg-[color-mix(in_srgb,var(--deva-chart-2)_20%,var(--deva-surface))]",
  teal: "bg-[color-mix(in_srgb,var(--deva-chart-3)_20%,var(--deva-surface))]",
  amber: "bg-[color-mix(in_srgb,var(--deva-chart-4)_20%,var(--deva-surface))]",
  violet: "bg-[color-mix(in_srgb,var(--deva-chart-5)_20%,var(--deva-surface))]",
  pink: "bg-[color-mix(in_srgb,var(--deva-chart-6)_20%,var(--deva-surface))]"
};
var CATEGORY_BORDER = {
  blue: "border-(--deva-chart-1)",
  orange: "border-(--deva-chart-2)",
  teal: "border-(--deva-chart-3)",
  amber: "border-(--deva-chart-4)",
  violet: "border-(--deva-chart-5)",
  pink: "border-(--deva-chart-6)"
};
var CATEGORY_SOLID = {
  blue: "bg-(--deva-chart-1)",
  orange: "bg-(--deva-chart-2)",
  teal: "bg-(--deva-chart-3)",
  amber: "bg-(--deva-chart-4)",
  violet: "bg-(--deva-chart-5)",
  pink: "bg-(--deva-chart-6)"
};

// src/ui/components/ChartCard.tsx


var MARKS = { line: "h-0.5 w-3 rounded-full", rect: "size-2.5 rounded-sm" };
function ChartCard({
  title,
  description,
  actions,
  series,
  hidden = [],
  onToggleSeries,
  legendMark = "rect",
  legend,
  table,
  loading = false,
  error,
  onRetry,
  empty,
  height = 280,
  footnote,
  headingLevel = 3,
  className,
  children,
  ...rest
}) {
  const titleId = _react.useId.call(void 0, );
  const [asTable, setAsTable] = _react.useState.call(void 0, false);
  const Heading = `h${headingLevel}`;
  const drawing = Boolean(children);
  const waiting = loading && !drawing;
  const blocked = Boolean(error) || Boolean(empty) || waiting;
  const showTable = asTable && Boolean(table) && !blocked;
  const mark = (index) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "span",
    {
      "aria-hidden": "true",
      "data-series-mark": legendMark,
      style: { backgroundColor: chartColor(index) },
      className: cx("inline-block shrink-0", MARKS[legendMark])
    }
  );
  const automatic = () => {
    if (!series || series.length < 2) return null;
    if (!onToggleSeries) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "ul", { "aria-label": "Leyenda", className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-deva-ink-soft", children: series.map((item, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "li", { className: "inline-flex items-center gap-1.5", children: [
        mark(index),
        item.label
      ] }, item.key)) });
    }
    const shown = series.map((item) => item.key).filter((key) => !hidden.includes(key));
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      ToggleGroup,
      {
        label: "Series",
        hideLabel: true,
        size: "sm",
        className: "mt-3",
        value: shown,
        options: series.map((item, index) => ({ value: item.key, label: item.label, adornment: mark(index) })),
        onChange: (next) => {
          const changed = series.find((item) => next.includes(item.key) !== shown.includes(item.key));
          if (changed) onToggleSeries(changed.key);
        }
      }
    );
  };
  const body = () => {
    var _a;
    if (error) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex h-full flex-col justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, ErrorState, { size: "sm", message: error, onRetry, retrying: loading }) });
    }
    if (waiting) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, SkeletonGroup, { className: "h-full", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Skeleton, { variant: "rect", height: height === "auto" ? 120 : "100%" }) });
    }
    if (empty) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex h-full flex-col justify-center", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, EmptyState, { size: "sm", title: empty, headingLevel: 6 }) });
    }
    if (showTable && table) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        DataTable,
        {
          label: title,
          columns: table.columns,
          rows: table.rows,
          rowKey: (_a = table.rowKey) != null ? _a : ((row) => String(table.rows.indexOf(row))),
          density: "compact",
          minWidth: table.columns.length * 104,
          maxHeight: height === "auto" ? void 0 : height - 2
        }
      );
    }
    return children;
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, Card, { ...rest, as: "section", "aria-labelledby": titleId, className: cx(chartVars, "min-w-0", className), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-start justify-between gap-x-3 gap-y-2", children: [
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "min-w-0", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Heading, { id: titleId, className: "text-base font-semibold tracking-[-0.01em] text-deva-ink", children: title }),
        description && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "mt-0.5 text-sm text-deva-ink-soft", children: description })
      ] }),
      (actions || table) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-wrap items-center gap-2", children: [
        actions,
        table && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Button, { variant: "quiet", size: "sm", disabled: blocked, onClick: () => setAsTable(!showTable), children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "grid", children: ["Ver como tabla", "Ver gr\xE1fico"].map((text, i) => {
          const off = showTable !== (i === 1);
          return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "span",
            {
              "aria-hidden": off || void 0,
              className: cx("col-start-1 row-start-1", off && "invisible"),
              children: text
            },
            text
          );
        }) }) })
      ] })
    ] }),
    legend != null ? legend : automatic(),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "div",
      {
        "data-chart-body": "",
        "aria-busy": loading || void 0,
        style: { height },
        className: cx(
          "relative mt-3 transition-opacity duration-150 motion-reduce:transition-none",
          loading && !waiting && !error && "opacity-60"
        ),
        children: body()
      }
    ),
    footnote && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { className: "mt-2 text-xs text-deva-ink-soft", children: footnote })
  ] });
}





















































































exports.cx = cx; exports.sets = sets; exports.Spinner = Spinner; exports.toneClasses = toneClasses; exports.pressableClasses = pressableClasses; exports.buttonClasses = buttonClasses; exports.Button = Button; exports.placeFloating = placeFloating; exports.useAnchorRect = useAnchorRect; exports.Tooltip = Tooltip; exports.IconButton = IconButton; exports.FirstPageIcon = FirstPageIcon; exports.LastPageIcon = LastPageIcon; exports.EyeIcon = EyeIcon; exports.UserIcon = UserIcon; exports.LockIcon = LockIcon; exports.SearchIcon = SearchIcon; exports.CloseIcon = CloseIcon; exports.ChevronRightIcon = ChevronRightIcon; exports.ChevronDownIcon = ChevronDownIcon; exports.FilterIcon = FilterIcon; exports.UploadIcon = UploadIcon; exports.WarnIcon = WarnIcon; exports.InfoIcon = InfoIcon; exports.CheckCircleIcon = CheckCircleIcon; exports.ErrorIcon = ErrorIcon; exports.CheckIcon = CheckIcon; exports.PlusIcon = PlusIcon; exports.MinusIcon = MinusIcon; exports.EditIcon = EditIcon; exports.TrashIcon = TrashIcon; exports.PrintIcon = PrintIcon; exports.MoreIcon = MoreIcon; exports.RefreshIcon = RefreshIcon; exports.DownloadIcon = DownloadIcon; exports.ArrowLeftIcon = ArrowLeftIcon; exports.ChevronLeftIcon = ChevronLeftIcon; exports.ChevronUpIcon = ChevronUpIcon; exports.CalendarIcon = CalendarIcon; exports.ClockIcon = ClockIcon; exports.BellIcon = BellIcon; exports.MenuIcon = MenuIcon; exports.Alert = Alert; exports.hasContent = hasContent; exports.RequiredMark = RequiredMark; exports.FieldHelper = FieldHelper; exports.useGroupMessages = useGroupMessages; exports.FieldGroupBase = FieldGroupBase; exports.FieldGroup = FieldGroup; exports.ToggleButton = ToggleButton; exports.ToggleGroup = ToggleGroup; exports.FLOATING_LABEL = FLOATING_LABEL; exports.FIELD_HEIGHT = FIELD_HEIGHT; exports.LABEL_REST = LABEL_REST; exports.fieldLook = fieldLook; exports.Skeleton = Skeleton; exports.SkeletonText = SkeletonText; exports.SkeletonGroup = SkeletonGroup; exports.nextEnabled = nextEnabled; exports.firstEnabled = firstEnabled; exports.lastEnabled = lastEnabled; exports.matchTypeahead = matchTypeahead; exports.useTypeahead = useTypeahead; exports.isTypeaheadKey = isTypeaheadKey; exports.useClickOutside = useClickOutside; exports.Select = Select; exports.Pagination = Pagination; exports.Checkbox = Checkbox; exports.Cell = Cell; exports.DataTable = DataTable; exports.Card = Card; exports.CardHeader = CardHeader; exports.CardContent = CardContent; exports.CardFooter = CardFooter; exports.EmptyState = EmptyState; exports.ErrorState = ErrorState; exports.CATEGORY_TONES = CATEGORY_TONES; exports.chartVars = chartVars; exports.chartColor = chartColor; exports.CATEGORY_SOFT = CATEGORY_SOFT; exports.CATEGORY_BORDER = CATEGORY_BORDER; exports.CATEGORY_SOLID = CATEGORY_SOLID; exports.ChartCard = ChartCard;
