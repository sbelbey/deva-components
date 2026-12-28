"use strict";Object.defineProperty(exports, "__esModule", {value: true});// src/ui/primitives/number.ts
function round(value, decimals) {
  const sign = value < 0 ? -1 : 1;
  const [mantissa, exponent = "0"] = String(Math.abs(value)).split("e");
  const shifted = Math.round(Number(`${mantissa}e${Number(exponent) + decimals}`));
  const [digits, power = "0"] = String(shifted).split("e");
  return sign * Number(`${digits}e${Number(power) - decimals}`) || 0;
}
var THOUSANDS = /^[1-9]\d{0,2}(\.\d{3})+$/;
function parseLocaleNumber(text, { decimals } = {}) {
  let body = text.replace(/[\s$%]/g, "");
  const negative = body.startsWith("-");
  if (negative) body = body.slice(1);
  const ambiguous = (decimals != null ? decimals : 0) >= 3 && body.split(".").length === 2;
  if (body.includes(",")) {
    if (!/^[\d.]*,\d*$/.test(body)) return null;
    body = body.replace(/\./g, "").replace(",", ".");
  } else if (THOUSANDS.test(body) && !ambiguous) {
    body = body.replace(/\./g, "");
  }
  if (!/^(\d+\.?\d*|\.\d+)$/.test(body)) return null;
  const value = (negative ? -1 : 1) * Number(body);
  if (!Number.isFinite(value)) return null;
  return decimals === void 0 ? value || 0 : round(value, decimals);
}
function formatLocaleNumber(value, { decimals = 10, minDecimals = 0, grouping = true } = {}) {
  if (value === null || value === void 0 || !Number.isFinite(value)) return "";
  const rounded = round(value, decimals);
  const text = new Intl.NumberFormat("es-AR", {
    useGrouping: false,
    minimumFractionDigits: Math.min(minDecimals, decimals),
    maximumFractionDigits: decimals
  }).format(rounded);
  if (!grouping) return text;
  const [whole, fraction] = text.split(",");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, ".");
  return fraction === void 0 ? grouped : `${grouped},${fraction}`;
}




exports.parseLocaleNumber = parseLocaleNumber; exports.formatLocaleNumber = formatLocaleNumber;
