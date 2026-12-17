const MODES = {
  data: {
    units: {
      KB: { label: "KB (1000 B)", factor: 1e3 },
      MB: { label: "MB (1000 KB)", factor: 1e6 },
      GB: { label: "GB (1000 MB)", factor: 1e9 },
      GiB: { label: "GiB (1024 MiB)", factor: 1024 ** 3 }
    },
    convert(val, from, to) {
      const num = Number(val);
      if (!Number.isFinite(num)) return "Enter a valid number";
      const bytes = num * this.units[from].factor;
      return formatNumber(bytes / this.units[to].factor);
    }
  },
  time: {
    units: {
      sec: { label: "Seconds", factor: 1 },
      min: { label: "Minutes", factor: 60 },
      hr: { label: "Hours", factor: 3600 },
      day: { label: "Days", factor: 86400 }
    },
    convert(val, from, to) {
      const num = Number(val);
      if (!Number.isFinite(num)) return "Enter a valid number";
      const seconds = num * this.units[from].factor;
      return formatNumber(seconds / this.units[to].factor);
    }
  },
  temp: {
    units: {
      C: { label: "Celsius (°C)" },
      F: { label: "Fahrenheit (°F)" },
      K: { label: "Kelvin (K)" }
    },
    convert(val, from, to) {
      const num = Number(val);
      if (!Number.isFinite(num)) return "Enter a valid number";
      let celsius;
      if (from === "C") celsius = num;
      else if (from === "F") celsius = ((num - 32) * 5) / 9;
      else celsius = num - 273.15;

      let out;
      if (to === "C") out = celsius;
      else if (to === "F") out = (celsius * 9) / 5 + 32;
      else out = celsius + 273.15;

      return formatNumber(out);
    }
  },
  base: {
    units: {
      "2": { label: "Binary (Base 2)" },
      "8": { label: "Octal (Base 8)" },
      "10": { label: "Decimal (Base 10)" },
      "16": { label: "Hex (Base 16)" }
    },
    convert(val, from, to) {
      const clean = String(val).trim();
      if (!clean) return "Enter a value";
      const parsed = parseInt(clean, Number(from));
      if (Number.isNaN(parsed)) return `Invalid base-${from} value`;
      return parsed.toString(Number(to)).toUpperCase();
    }
  }
};

function formatNumber(n) {
  if (!Number.isFinite(n)) return "—";
  return Number(n.toPrecision(8)).toString();
}

const modeSelect = document.getElementById("mode");
const fromSelect = document.getElementById("fromUnit");
const toSelect = document.getElementById("toUnit");
const inputEl = document.getElementById("inputValue");
const outputEl = document.getElementById("outputValue");

function populateUnits(modeKey, preferredFrom, preferredTo) {
  const mode = MODES[modeKey];
  const keys = Object.keys(mode.units);

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  for (const key of keys) {
    const optFrom = new Option(mode.units[key].label, key);
    const optTo = new Option(mode.units[key].label, key);
    fromSelect.add(optFrom);
    toSelect.add(optTo);
  }

  fromSelect.value = preferredFrom && mode.units[preferredFrom] ? preferredFrom : keys[0];
  toSelect.value = preferredTo && mode.units[preferredTo] ? preferredTo : keys[1] || keys[0];
}

function updateResult() {
  const mode = MODES[modeSelect.value];
  outputEl.textContent = mode.convert(inputEl.value, fromSelect.value, toSelect.value);
}

modeSelect.addEventListener("change", () => {
  populateUnits(modeSelect.value);
  updateResult();
});

fromSelect.addEventListener("change", updateResult);
toSelect.addEventListener("change", updateResult);
inputEl.addEventListener("input", updateResult);

populateUnits(modeSelect.value, "10", "16");
updateResult();
