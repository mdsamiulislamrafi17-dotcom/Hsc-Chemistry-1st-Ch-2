// ============================================================================
// ERC-YAN HSC INTERACTIVE STUDY WEB APP — INTERACTIVE LABS & 2D DIAGRAMS (STEP 3)
// Subject: HSC রসায়ন ১ম পত্র — অধ্যায় ২: গুণগত রসায়ন (Qualitative Chemistry)
// Architecture: Zero-Rebuild Smooth Draggable Sliders (compute + draw via rAF)
// Contains: 8 Interactive HTML5 Canvas Simulations & 2D Exam Diagrams
// ============================================================================

(function () {
  function clamp(v, lo, hi) {
    const num = Number(v);
    if (!Number.isFinite(num)) return lo;
    return Math.max(lo, Math.min(hi, num));
  }

  function fmtExp(val, digits) {
    if (!Number.isFinite(val)) return "0";
    if (val === 0) return "0";
    const abs = Math.abs(val);
    if (abs >= 0.01 && abs < 10000) return val.toFixed(digits != null ? digits : 2);
    return val.toExponential(digits != null ? digits : 2);
  }

  function wavelengthToColor(nm) {
    if (!Number.isFinite(nm)) return "#22d3ee";
    if (nm < 380) return "#a855f7"; // UV
    if (nm < 424) return "#8b5cf6"; // Violet
    if (nm < 450) return "#6366f1"; // Indigo
    if (nm < 500) return "#38bdf8"; // Blue
    if (nm < 575) return "#22c55e"; // Green
    if (nm < 590) return "#facc15"; // Yellow
    if (nm < 647) return "#fb923c"; // Orange
    if (nm <= 780) return "#ef4444"; // Red
    return "#f43f5e"; // IR
  }

  function wavelengthToBnColor(nm) {
    if (nm < 10) return "এক্স-রে / গামা";
    if (nm < 380) return "অতিবেগুনি (UV — অদৃশ্য)";
    if (nm < 424) return "বেগুনি (Violet)";
    if (nm < 450) return "আসমানি/নীল (Indigo)";
    if (nm < 500) return "নীল/নীলাভ সবুজ (Blue)";
    if (nm < 575) return "সবুজ (Green)";
    if (nm < 590) return "হলুদ (Yellow)";
    if (nm < 647) return "কমলা (Orange)";
    if (nm <= 780) return "লাল (Red)";
    return "অবলোহিত (IR — অদৃশ্য)";
  }

  window.LAB_CONFIGS = [
    // ========================================================================
    // LAB 1: RUTHERFORD ALPHA SCATTERING
    // ========================================================================
    {
      id: "rutherford-alpha-scattering",
      title: "রাদারফোর্ডের α-কণা বিচ্ছুরণ ল্যাব",
      enTitle: "Rutherford α-Particle Scattering Lab",
      icon: "⚛️",
      badge: "2D Simulation",
      topicId: "atomic-models-rutherford-bohr",
      description: "স্বর্ণপাতের নিউক্লিয়াসে α-কণার (⁴₂He²⁺) বিক্ষেপণ কোণ ও প্রভাব দূরত্বের (Impact Parameter) সম্পর্ক পর্যবেক্ষণ করো।",
      formulaBar: "θ = 2 · arctan( k·Z·e² / (E·b) )  |  স্বর্ণপাত: 0.00004 cm  |  ZnS পর্দা",
      controls: [
        { key: "Z", label: "নিউক্লিয়াসের প্রোটন সংখ্যা (Z)", type: "range", min: 20, max: 92, step: 1, defaultValue: 79, unit: "" },
        { key: "E", label: "α-কণার গতিশক্তি (E)", type: "range", min: 2, max: 10, step: 0.5, defaultValue: 5.5, unit: "MeV" },
        { key: "b", label: "প্রভাব দূরত্ব (b)", type: "range", min: 2, max: 100, step: 1, defaultValue: 22, unit: "fm" }
      ],
      compute: function (state) {
        const Z = clamp(state.Z, 20, 92);
        const E = clamp(state.E, 2, 10);
        const b = clamp(state.b, 2, 100);
        // k * 2 * Z * e^2 in MeV·fm = 2 * 1.44 * Z = 2.88 * Z
        const dMin = (2.88 * Z) / E; // fm (head-on closest approach)
        const thetaRad = 2 * Math.atan(dMin / (2 * b));
        const thetaDeg = (thetaRad * 180) / Math.PI;
        let obs = "৯৯% সোজা ভেদ (ফাঁকা স্থান)";
        if (thetaDeg > 135) obs = "১৮০° ফিরে আসে (১/২০০০০ — ভারী নিউক্লিয়াস)";
        else if (thetaDeg > 25) obs = "বড় কোণে বিক্ষেপণ (ধনাত্মক কেন্দ্র)";
        return {
          readouts: [
            { label: "বিক্ষেপণ কোণ (θ)", value: thetaDeg.toFixed(1) + "°", color: "#22d3ee" },
            { label: "নিকটতম দূরত্ব (d_min)", value: dMin.toFixed(1) + " fm", color: "#facc15" },
            { label: "পর্যবেক্ষণ", value: obs, color: "#34d399" }
          ],
          data: { Z, E, b, dMin, thetaRad, thetaDeg }
        };
      },
      draw: function (ctx, w, h, state, comp, t) {
        const { Z, b, thetaRad, thetaDeg } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.56;
        const cy = h * 0.5;
        const screenR = Math.min(w, h) * 0.41;

        // ZnS fluorescent circular screen
        ctx.strokeStyle = "rgba(52, 211, 153, 0.45)";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, screenR, -Math.PI * 0.85, Math.PI * 0.85);
        ctx.stroke();

        ctx.fillStyle = "#34d399";
        ctx.font = "12px Inter, sans-serif";
        ctx.fillText("ZnS প্রতিপ্রভ পর্দা", cx + screenR * 0.35, cy - screenR + 12);

        // Gold foil thin vertical line
        ctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy - screenR * 0.78);
        ctx.lineTo(cx, cy + screenR * 0.78);
        ctx.stroke();
        ctx.setLineDash([]);

        // Nucleus
        const nucR = 10 + (Z / 92) * 8;
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, nucR * 2.2);
        grad.addColorStop(0, "#facc15");
        grad.addColorStop(0.5, "#f59e0b");
        grad.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, nucR * 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#060912";
        ctx.font = "bold 11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("+" + Math.round(Z), cx, cy + 4);
        ctx.textAlign = "left";

        // Alpha source box on left
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.5;
        ctx.fillRect(14, cy - 24, 52, 48);
        ctx.strokeRect(14, cy - 24, 52, 48);
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText("α উৎস", 22, cy + 4);

        // Animated deflected alpha beam
        const bPx = (b / 100) * (screenR * 0.65);
        const startX = 68;
        const startY = cy - bPx;
        const turnX = cx - Math.max(18, bPx * 0.6);
        const endX = cx + Math.cos(-thetaRad) * screenR;
        const endY = cy + Math.sin(-thetaRad) * screenR;

        // Guide trajectory
        ctx.strokeStyle = "rgba(34, 211, 238, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(turnX, startY, endX, endY);
        ctx.stroke();

        // Moving alpha particles along quadratic curve
        for (let i = 0; i < 4; i++) {
          const u = ((t * 0.55 + i * 0.25) % 1);
          const inv = 1 - u;
          const px = inv * inv * startX + 2 * inv * u * turnX + u * u * endX;
          const py = inv * inv * startY + 2 * inv * u * startY + u * u * endY;
          ctx.fillStyle = "#22d3ee";
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Flash on ZnS screen
        const pulse = 0.5 + 0.5 * Math.sin(t * 7);
        ctx.fillStyle = `rgba(52, 211, 153, ${0.4 + 0.5 * pulse})`;
        ctx.beginPath();
        ctx.arc(endX, endY, 6 + pulse * 4, 0, Math.PI * 2);
        ctx.fill();

        // Angle label
        ctx.fillStyle = "#f472b6";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText("θ = " + thetaDeg.toFixed(1) + "°", 16, 26);
      }
    },

    // ========================================================================
    // LAB 2: BOHR ATOM & RYDBERG HYDROGEN SPECTRUM
    // ========================================================================
    {
      id: "bohr-hydrogen-spectrum",
      title: "বোর পরমাণু ও হাইড্রোজেন বর্ণালি ল্যাব",
      enTitle: "Bohr Model & Rydberg Spectrum Lab",
      icon: "🌈",
      badge: "Interactive Lab",
      topicId: "electromagnetic-spectrum-and-rydberg",
      description: "ইলেকট্রনের উচ্চ শক্তিস্তর (n₂) থেকে নিম্ন শক্তিস্তরে (n₁) ধাপান্তরের ফলে সৃষ্ট তরঙ্গদৈর্ঘ্য, বর্ণালি সিরিজ, রঙ ও ফোটন শক্তি সরাসরি দেখো।",
      formulaBar: "1/λ = R_H · (1/n₁² − 1/n₂²) · Z²   |   E = hc/λ   |   R_H = 1.09678 × 10⁷ m⁻¹",
      controls: [
        { key: "n2", label: "উচ্চ শক্তিস্তর (n₂)", type: "range", min: 2, max: 7, step: 1, defaultValue: 4, unit: "" },
        { key: "n1", label: "নিম্ন শক্তিস্তর (n₁)", type: "range", min: 1, max: 6, step: 1, defaultValue: 2, unit: "" },
        { key: "Z", label: "পারমাণবিক সংখ্যা (Z: H=1, He⁺=2, Li²⁺=3)", type: "range", min: 1, max: 3, step: 1, defaultValue: 1, unit: "" }
      ],
      compute: function (state) {
        let n1 = Math.round(clamp(state.n1, 1, 6));
        let n2 = Math.round(clamp(state.n2, 2, 7));
        if (n2 <= n1) n2 = n1 + 1;
        const Z = Math.round(clamp(state.Z, 1, 3));
        const RH = 1.09678e7;
        const h = 6.626e-34;
        const c = 3.0e8;
        const invLam = RH * (1 / (n1 * n1) - 1 / (n2 * n2)) * Z * Z;
        const lamM = 1 / invLam;
        const lamNm = lamM * 1e9;
        const freq = c / lamM;
        const dE_J = h * freq;
        const dE_eV = dE_J / 1.602e-19;
        const seriesNames = ["", "লাইম্যান (UV)", "বামার (দৃশ্যমান)", "প্যাশ্চেন (IR)", "ব্র্যাকেট (IR)", "ফান্ড (IR)", "হামফ্রিস (IR)"];
        const series = seriesNames[n1] || "IR সিরিজ";
        const colorHex = wavelengthToColor(lamNm);
        const colorName = wavelengthToBnColor(lamNm);
        return {
          readouts: [
            { label: "তরঙ্গদৈর্ঘ্য (λ)", value: lamNm.toFixed(2) + " nm", color: colorHex },
            { label: "বর্ণ ও অঞ্চল", value: colorName, color: colorHex },
            { label: "সিরিজ (n₂→n₁)", value: series + " (" + n2 + "→" + n1 + ")", color: "#facc15" },
            { label: "ফোটন শক্তি (ΔE)", value: fmtExp(dE_J, 2) + " J (" + dE_eV.toFixed(2) + " eV)", color: "#34d399" }
          ],
          data: { n1, n2, Z, lamNm, freq, dE_J, dE_eV, colorHex, series }
        };
      },
      draw: function (ctx, w, h, state, comp, t) {
        const { n1, n2, Z, lamNm, colorHex } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.34;
        const cy = h * 0.46;
        const maxR = Math.min(w * 0.28, h * 0.38);

        // Draw shells 1..7
        for (let k = 1; k <= 7; k++) {
          const r = (k / 7) * maxR;
          ctx.strokeStyle = (k === n1 || k === n2) ? "rgba(34, 211, 238, 0.75)" : "rgba(148, 163, 184, 0.22)";
          ctx.lineWidth = (k === n1 || k === n2) ? 2 : 1;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Nucleus
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#060912";
        ctx.font = "bold 10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(Z === 1 ? "H" : Z === 2 ? "He⁺" : "Li²⁺", cx, cy + 3);
        ctx.textAlign = "left";

        // Orbiting electron jumping n2 -> n1
        const phase = (t * 0.5) % 1;
        const r2 = (n2 / 7) * maxR;
        const r1 = (n1 / 7) * maxR;
        const curR = phase < 0.55 ? r2 : r2 - ((phase - 0.55) / 0.45) * (r2 - r1);
        const ang = t * 2.2;
        const ex = cx + Math.cos(ang) * curR;
        const ey = cy + Math.sin(ang) * curR;

        ctx.fillStyle = "#22d3ee";
        ctx.beginPath();
        ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Transition arrow & emitted photon sine wave on right
        const waveStartX = cx + maxR + 24;
        const waveEndX = w - 24;
        const waveY = cy;
        ctx.strokeStyle = colorHex;
        ctx.lineWidth = 3;
        ctx.beginPath();
        const freqVis = clamp(1800 / Math.max(90, lamNm), 0.03, 0.35);
        for (let x = waveStartX; x <= waveEndX; x += 2) {
          const dx = x - waveStartX;
          const y = waveY + Math.sin(dx * freqVis - t * 8) * 18;
          if (x === waveStartX) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = colorHex;
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText("বিকিরিত ফোটন: λ = " + lamNm.toFixed(1) + " nm", waveStartX, waveY - 32);

        // Visible spectrum bar at bottom
        const barX = 24, barY = h - 38, barW = w - 48, barH = 16;
        const specGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        specGrad.addColorStop(0, "#7c3aed");
        specGrad.addColorStop(0.18, "#4f46e5");
        specGrad.addColorStop(0.32, "#0ea5e9");
        specGrad.addColorStop(0.52, "#22c55e");
        specGrad.addColorStop(0.65, "#facc15");
        specGrad.addColorStop(0.78, "#f97316");
        specGrad.addColorStop(1, "#ef4444");
        ctx.fillStyle = specGrad;
        ctx.fillRect(barX, barY, barW, barH);

        // Marker if visible
        if (lamNm >= 380 && lamNm <= 780) {
          const mx = barX + ((lamNm - 380) / 400) * barW;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(mx, barY - 6);
          ctx.lineTo(mx, barY + barH + 6);
          ctx.stroke();
        }
        ctx.fillStyle = "#94a3b8";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillText("380 nm (বেগুনি)", barX, barY - 6);
        ctx.fillText("780 nm (লাল)", barX + barW - 72, barY - 6);
      }
    },

    // ========================================================================
    // LAB 3: QUANTUM ORBITALS & NODAL PLANES 2D DIAGRAM
    // ========================================================================
    {
      id: "quantum-orbital-nodes",
      title: "অরবিটালের আকৃতি ও নোডাল তল ডায়াগ্রাম",
      enTitle: "Quantum Orbitals & Nodal Planes 2D Diagram",
      icon: "🧬",
      badge: "2D Diagram",
      topicId: "quantum-numbers-and-orbitals",
      description: "n ও l পরিবর্তন করে s, p, d, f অরবিটালের 2D আকৃতি, রেডিয়াল নোড (n−l−1), কৌণিক নোড (l) এবং d_z² ব্যতিক্রম পর্যবেক্ষণ করো।",
      formulaBar: "রেডিয়াল নোড = n − l − 1  |  কৌণিক নোড = l  |  মোট নোড = n − 1  |  সর্বোচ্চ e⁻ = 2(2l+1)",
      controls: [
        { key: "n", label: "প্রধান কোয়ান্টাম সংখ্যা (n)", type: "range", min: 1, max: 4, step: 1, defaultValue: 3, unit: "" },
        { key: "l", label: "সহকারী কোয়ান্টাম সংখ্যা (l: 0=s, 1=p, 2=d, 3=f)", type: "range", min: 0, max: 3, step: 1, defaultValue: 2, unit: "" },
        { key: "dz2Mode", label: "d-অরবিটাল ধরন (0 = সাধারণ d_xy, 1 = ব্যতিক্রম d_z²)", type: "range", min: 0, max: 1, step: 1, defaultValue: 0, unit: "" }
      ],
      compute: function (state) {
        const n = Math.round(clamp(state.n, 1, 4));
        const l = Math.min(n - 1, Math.round(clamp(state.l, 0, 3)));
        const dz2 = l === 2 && Math.round(clamp(state.dz2Mode, 0, 1)) === 1;
        const letters = ["s", "p", "d", "f"];
        const orbName = n + letters[l] + (dz2 ? " (d_z²)" : "");
        const radial = n - l - 1;
        const angular = l;
        const total = n - 1;
        const maxE = 2 * (2 * l + 1);
        const nodalText = dz2 ? "০টি তল + ২টি কোণকাকার পৃষ্ঠ" : angular + "টি নোডাল তল";
        return {
          readouts: [
            { label: "অরবিটাল", value: orbName, color: "#22d3ee" },
            { label: "রেডিয়াল নোড", value: radial + "টি", color: "#facc15" },
            { label: "কৌণিক নোড", value: nodalText, color: "#f472b6" },
            { label: "সর্বোচ্চ e⁻ (উপস্তর)", value: maxE + "টি (মোট নোড: " + total + ")", color: "#34d399" }
          ],
          data: { n, l, dz2, orbName, radial, angular, total }
        };
      },
      draw: function (ctx, w, h, state, comp, t) {
        const { l, dz2, radial, orbName } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.5;
        const cy = h * 0.5;
        const R = Math.min(w, h) * 0.34;
        const breath = 1 + 0.03 * Math.sin(t * 2.5);

        // Axes
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - R * 1.25, cy); ctx.lineTo(cx + R * 1.25, cy);
        ctx.moveTo(cx, cy - R * 1.25); ctx.lineTo(cx, cy + R * 1.25);
        ctx.stroke();

        if (l === 0) {
          // s orbital: concentric radial node rings
          const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, R * breath);
          g.addColorStop(0, "rgba(34, 211, 238, 0.75)");
          g.addColorStop(1, "rgba(34, 211, 238, 0.08)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, R * breath, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#f472b6";
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 2;
          for (let i = 1; i <= radial; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, (R * i) / (radial + 1), 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.setLineDash([]);
        } else if (l === 1) {
          // p orbital: horizontal dumbbell + vertical nodal plane
          ctx.fillStyle = "rgba(34, 211, 238, 0.6)";
          ctx.beginPath();
          ctx.ellipse(cx + R * 0.52 * breath, cy, R * 0.5 * breath, R * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(244, 114, 182, 0.6)";
          ctx.beginPath();
          ctx.ellipse(cx - R * 0.52 * breath, cy, R * 0.5 * breath, R * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#facc15";
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy - R * 1.1); ctx.lineTo(cx, cy + R * 1.1);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (l === 2 && dz2) {
          // d_z^2 special: vertical dumbbell + central donut ring + 2 conical nodal lines
          ctx.fillStyle = "rgba(34, 211, 238, 0.65)";
          ctx.beginPath();
          ctx.ellipse(cx, cy - R * 0.52 * breath, R * 0.24, R * 0.5 * breath, 0, 0, Math.PI * 2);
          ctx.ellipse(cx, cy + R * 0.52 * breath, R * 0.24, R * 0.5 * breath, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#f472b6";
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.ellipse(cx, cy, R * 0.48 * breath, R * 0.14, 0, 0, Math.PI * 2);
          ctx.stroke();
          // Conical nodal surfaces
          ctx.strokeStyle = "#facc15";
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx - R * 0.85, cy - R * 0.6); ctx.lineTo(cx + R * 0.85, cy + R * 0.6);
          ctx.moveTo(cx - R * 0.85, cy + R * 0.6); ctx.lineTo(cx + R * 0.85, cy - R * 0.6);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          // d_xy or f multi-lobe
          const lobes = l === 2 ? 4 : 6;
          for (let i = 0; i < lobes; i++) {
            const a = (i * Math.PI * 2) / lobes + Math.PI / lobes;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.fillStyle = i % 2 === 0 ? "rgba(34, 211, 238, 0.62)" : "rgba(244, 114, 182, 0.62)";
            ctx.beginPath();
            ctx.ellipse(R * 0.52 * breath, 0, R * 0.46 * breath, R * 0.22, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          // Nodal planes
          ctx.strokeStyle = "#facc15";
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 2;
          for (let j = 0; j < l; j++) {
            const na = (j * Math.PI) / l;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(na) * R * 1.1, cy - Math.sin(na) * R * 1.1);
            ctx.lineTo(cx + Math.cos(na) * R * 1.1, cy + Math.sin(na) * R * 1.1);
            ctx.stroke();
          }
          ctx.setLineDash([]);
        }

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText("অরবিটাল: " + orbName, 16, 26);
        ctx.fillStyle = "#facc15";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillText("হলুদ ড্যাশ রেখা = নোড / নোডাল তল (ψ² = 0)", 16, h - 14);
      }
    },

    // ========================================================================
    // LAB 4: SOLUBILITY CURVE & COOLING CRYSTALLIZATION
    // ========================================================================
    {
      id: "solubility-cooling-curve",
      title: "দ্রাব্যতা লেখচিত্র ও শীতলীকরণে অধঃক্ষেপ ল্যাব",
      enTitle: "Solubility Curve & Cooling Crystallization",
      icon: "📉",
      badge: "Graph + Lab",
      topicId: "solubility-and-factors",
      description: "KNO₃, গ্লোবার লবণ (Na₂SO₄·10H₂O — 32.4°C রূপান্তর বিন্দু) ও NaCl-এর দ্রাব্যতা লেখচিত্র এবং শীতলীকরণে কেলাসিত অধঃক্ষেপের ভর নির্ণয় করো।",
      formulaBar: "অধঃক্ষেপ Δm = [ (S₁ − S₂) / (100 + S₁) ] × M_সম্পৃক্ত  |  গ্লোবার লবণ রূপান্তর বিন্দু = 32.4°C",
      controls: [
        { key: "salt", label: "লবণ নির্বাচন (0=KNO₃, 1=গ্লোবার লবণ, 2=NaCl)", type: "range", min: 0, max: 2, step: 1, defaultValue: 0, unit: "" },
        { key: "T1", label: "প্রাথমিক তাপমাত্রা (T₁)", type: "range", min: 35, max: 90, step: 1, defaultValue: 80, unit: "°C" },
        { key: "T2", label: "শীতল তাপমাত্রা (T₂)", type: "range", min: 10, max: 50, step: 1, defaultValue: 25, unit: "°C" },
        { key: "M", label: "সম্পৃক্ত দ্রবণের ভর (M)", type: "range", min: 50, max: 500, step: 10, defaultValue: 150, unit: "g" }
      ],
      compute: function (state) {
        const saltIdx = Math.round(clamp(state.salt, 0, 2));
        const T1 = clamp(state.T1, 35, 90);
        const T2 = Math.min(T1 - 1, clamp(state.T2, 10, 50));
        const M = clamp(state.M, 50, 500);

        function solAt(idx, T) {
          if (idx === 0) return 13 + 0.65 * T + 0.012 * T * T; // KNO3 steep endothermic
          if (idx === 1) {
            // Na2SO4·10H2O peak at 32.4°C (~49.7 g/100g), then slight decrease
            return T <= 32.4 ? 5 + 1.38 * T : Math.max(42, 49.7 - 0.11 * (T - 32.4));
          }
          return 35.7 + 0.034 * T; // NaCl nearly flat
        }

        const names = ["KNO₃ (তাপহারী)", "Na₂SO₄·10H₂O (গ্লোবার লবণ)", "NaCl (প্রায় স্থির)"];
        const S1 = solAt(saltIdx, T1);
        const S2 = solAt(saltIdx, T2);
        const ppt = Math.max(0, ((S1 - S2) / (100 + S1)) * M);
        return {
          readouts: [
            { label: "লবণ", value: names[saltIdx], color: "#22d3ee" },
            { label: "S₁ (" + Math.round(T1) + "°C) → S₂ (" + Math.round(T2) + "°C)", value: S1.toFixed(1) + " → " + S2.toFixed(1), color: "#facc15" },
            { label: "কেলাসিত অধঃক্ষেপ (Δm)", value: ppt.toFixed(2) + " g", color: "#34d399" }
          ],
          data: { saltIdx, T1, T2, M, S1, S2, ppt, solAt }
        };
      },
      draw: function (ctx, w, h, state, comp) {
        const { saltIdx, T1, T2, S1, S2, ppt, solAt } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const padL = 48, padR = 24, padT = 26, padB = 36;
        const gw = w - padL - padR;
        const gh = h - padT - padB;

        // Axes
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + gh); ctx.lineTo(padL + gw, padT + gh);
        ctx.stroke();

        const xOf = T => padL + (T / 100) * gw;
        const yOf = S => padT + gh - Math.min(1, S / 180) * gh;

        // Curve
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let T = 0; T <= 95; T += 1) {
          const x = xOf(T), y = yOf(solAt(saltIdx, T));
          if (T === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Mark Glauber transition point at 32.4°C
        if (saltIdx === 1) {
          const tx = xOf(32.4), ty = yOf(solAt(1, 32.4));
          ctx.strokeStyle = "#f472b6";
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, padT + gh); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = "#f472b6";
          ctx.font = "bold 11px Inter, sans-serif";
          ctx.fillText("রূপান্তর বিন্দু 32.4°C", tx + 6, ty - 6);
        }

        // T1 & T2 points
        const p1x = xOf(T1), p1y = yOf(S1);
        const p2x = xOf(T2), p2y = yOf(S2);
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(p1x, p1y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#34d399";
        ctx.beginPath(); ctx.arc(p2x, p2y, 6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillText("তাপমাত্রা (°C)", padL + gw / 2 - 30, h - 10);
        ctx.fillText("দ্রাব্যতা", 6, padT + 10);
        ctx.fillStyle = "#34d399";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText("অধঃক্ষেপ = " + ppt.toFixed(2) + " g", padL + 12, padT + 18);
      }
    },

    // ========================================================================
    // LAB 5: Ksp vs Kip PRECIPITATION MIXER
    // ========================================================================
    {
      id: "ksp-kip-precipitation-mixer",
      title: "K_sp বনাম K_ip অধঃক্ষেপণ মিক্সার ল্যাব",
      enTitle: "Ksp vs Kip Precipitation & Dilution Mixer",
      icon: "⚖️",
      badge: "Interactive Lab",
      topicId: "solubility-product-ksp-kip",
      description: "দুটি দ্রবণের আয়তন ও ঘনমাত্রা পরিবর্তন করে মিশ্রণের K_ip ও K_sp তুলনা করো এবং তাৎক্ষণিক অধঃক্ষেপণ পর্যবেক্ষণ করো।",
      formulaBar: "C_mix = (V₁·C₁)/(V₁+V₂)  |  K_ip > K_sp → অধঃক্ষেপ পড়বে  |  K_ip ≤ K_sp → অধঃক্ষেপ পড়বে না",
      controls: [
        { key: "salt", label: "লবণ (0=AgCl, 1=CaF₂, 2=BaSO₄, 3=Mg(OH)₂)", type: "range", min: 0, max: 3, step: 1, defaultValue: 0, unit: "" },
        { key: "V1", label: "পাত্র-১ আয়তন (V₁)", type: "range", min: 10, max: 100, step: 5, defaultValue: 40, unit: "mL" },
        { key: "C1", label: "পাত্র-১ ঘনমাত্রা (×10⁻⁴ M)", type: "range", min: 1, max: 200, step: 1, defaultValue: 50, unit: "×10⁻⁴ M" },
        { key: "V2", label: "পাত্র-২ আয়তন (V₂)", type: "range", min: 10, max: 100, step: 5, defaultValue: 60, unit: "mL" },
        { key: "C2", label: "পাত্র-২ ঘনমাত্রা (×10⁻⁴ M)", type: "range", min: 1, max: 200, step: 1, defaultValue: 40, unit: "×10⁻⁴ M" }
      ],
      compute: function (state) {
        const idx = Math.round(clamp(state.salt, 0, 3));
        const V1 = clamp(state.V1, 10, 100);
        const C1 = clamp(state.C1, 1, 200) * 1e-4;
        const V2 = clamp(state.V2, 10, 100);
        const C2 = clamp(state.C2, 1, 200) * 1e-4;
        const Vt = V1 + V2;
        const A = (V1 * C1) / Vt;
        const B = (V2 * C2) / Vt;

        const salts = [
          { name: "AgCl (AB)", ksp: 1.8e-10, pB: 1 },
          { name: "CaF₂ (AB₂)", ksp: 4.0e-11, pB: 2 },
          { name: "BaSO₄ (AB)", ksp: 1.1e-10, pB: 1 },
          { name: "Mg(OH)₂ (AB₂)", ksp: 1.2e-11, pB: 2 }
        ];
        const s = salts[idx];
        const kip = A * Math.pow(B, s.pB);
        const willPpt = kip > s.ksp;
        return {
          readouts: [
            { label: "লবণ ও K_sp", value: s.name + " (" + fmtExp(s.ksp, 1) + ")", color: "#22d3ee" },
            { label: "আয়নিক গুণফল (K_ip)", value: fmtExp(kip, 2), color: willPpt ? "#f87171" : "#34d399" },
            { label: "মিশ্র ঘনমাত্রা [A], [B]", value: fmtExp(A, 2) + " M, " + fmtExp(B, 2) + " M", color: "#facc15" },
            { label: "সিদ্ধান্ত", value: willPpt ? "K_ip > K_sp ⇒ সাদা অধঃক্ষেপ পড়বে!" : "K_ip ≤ K_sp ⇒ অধঃক্ষেপ পড়বে না", color: willPpt ? "#f87171" : "#34d399" }
          ],
          data: { s, A, B, kip, willPpt }
        };
      },
      draw: function (ctx, w, h, state, comp, t) {
        const { s, kip, willPpt } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const bx = w * 0.32, by = h * 0.2, bw = 130, bh = h * 0.62;
        // Liquid inside beaker
        ctx.fillStyle = willPpt ? "rgba(226, 232, 240, 0.22)" : "rgba(34, 211, 238, 0.18)";
        ctx.fillRect(bx + 3, by + bh * 0.25, bw - 6, bh * 0.75 - 3);

        // Animated precipitate particles
        if (willPpt) {
          ctx.fillStyle = "#f8fafc";
          for (let i = 0; i < 28; i++) {
            const px = bx + 12 + ((i * 37) % (bw - 24));
            const fall = ((t * 35 + i * 19) % (bh * 0.65));
            const py = by + bh * 0.28 + fall;
            ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
          }
          // Settled precipitate mound
          ctx.fillStyle = "rgba(248, 250, 252, 0.88)";
          ctx.beginPath();
          ctx.ellipse(bx + bw / 2, by + bh - 10, bw * 0.42, 12, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Beaker outline
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by);
        ctx.stroke();

        // Log-scale comparison bars on right
        const gx = bx + bw + 36, gw = Math.max(80, w - gx - 24);
        const logKip = Math.log10(Math.max(1e-20, kip));
        const logKsp = Math.log10(Math.max(1e-20, s.ksp));
        const mapLog = lv => clamp((lv + 16) / 14, 0.05, 1) * gw;

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText("log₁₀ স্কেলে তুলনা:", gx, by + 20);

        ctx.fillStyle = "#22d3ee";
        ctx.fillRect(gx, by + 40, mapLog(logKsp), 20);
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillText("K_sp = " + fmtExp(s.ksp, 1), gx, by + 36);

        ctx.fillStyle = willPpt ? "#f87171" : "#34d399";
        ctx.fillRect(gx, by + 92, mapLog(logKip), 20);
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText("K_ip = " + fmtExp(kip, 2), gx, by + 88);

        ctx.fillStyle = willPpt ? "#f87171" : "#34d399";
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText(willPpt ? "অধঃক্ষেপ সৃষ্টি হয়েছে!" : "স্বচ্ছ দ্রবণ (অধঃক্ষেপ নেই)", gx, by + 145);
      }
    },

    // ========================================================================
    // LAB 6: FLAME TEST & COBALT BLUE GLASS SIMULATOR
    // ========================================================================
    {
      id: "flame-test-burner",
      title: "ভার্চুয়াল শিখা পরীক্ষা ও কোবাল্ট নীল কাচ ল্যাব",
      enTitle: "Bunsen Flame Test & Cobalt Blue Glass Lab",
      icon: "🔥",
      badge: "Interactive Lab",
      topicId: "flame-test-and-dry-analysis",
      description: "বিভিন্ন ধাতব আয়নের খালি চোখে ও কোবাল্ট নীল কাচের মধ্য দিয়ে শিখার বর্ণ এবং Be/Mg-এর ব্যতিক্রম পর্যবেক্ষণ করো।",
      formulaBar: "ধাতব লবণ + গাঢ় HCl → উদ্বায়ী MCl_n → বুনসেন শিখায় ইলেকট্রন উদ্দীপনা → দৃশ্যমান বর্ণ",
      controls: [
        { key: "ion", label: "ধাতব আয়ন (0=Na⁺, 1=K⁺, 2=Ca²⁺, 3=Cu²⁺, 4=Ba²⁺, 5=Li⁺, 6=Be²⁺/Mg²⁺)", type: "range", min: 0, max: 6, step: 1, defaultValue: 1, unit: "" },
        { key: "cobalt", label: "কোবাল্ট নীল কাচ (0 = খালি চোখে, 1 = নীল কাচে)", type: "range", min: 0, max: 1, step: 1, defaultValue: 0, unit: "" }
      ],
      compute: function (state) {
        const idx = Math.round(clamp(state.ion, 0, 6));
        const cobalt = Math.round(clamp(state.cobalt, 0, 1)) === 1;
        const ions = [
          { sym: "Na⁺", naked: "সোনালি হলুদ", nakedHex: "#facc15", cb: "বর্ণহীন (হলুদ শোষিত)", cbHex: "#38bdf8" },
          { sym: "K⁺", naked: "হালকা বেগুনি", nakedHex: "#c084fc", cb: "গোলাপি লাল", cbHex: "#f43f5e" },
          { sym: "Ca²⁺", naked: "ইটের মতো লাল", nakedHex: "#ea580c", cb: "হালকা সবুজ", cbHex: "#4ade80" },
          { sym: "Cu²⁺", naked: "উজ্জ্বল নীলাভ সবুজ", nakedHex: "#14b8a6", cb: "নীলাভ সবুজ", cbHex: "#2dd4bf" },
          { sym: "Ba²⁺", naked: "হলুদাভ সবুজ", nakedHex: "#a3e635", cb: "নীলাভ সবুজ", cbHex: "#34d399" },
          { sym: "Li⁺", naked: "গাঢ় লাল (Crimson)", nakedHex: "#dc2626", cb: "বেগুনি", cbHex: "#a855f7" },
          { sym: "Be²⁺ / Mg²⁺", naked: "কোনো বর্ণ নেই (উচ্চ IE)", nakedHex: "#3b82f6", cb: "কোনো বর্ণ নেই", cbHex: "#3b82f6" }
        ];
        const cur = ions[idx];
        const activeHex = cobalt ? cur.cbHex : cur.nakedHex;
        const activeTxt = cobalt ? cur.cb : cur.naked;
        return {
          readouts: [
            { label: "ধাতব আয়ন", value: cur.sym, color: "#22d3ee" },
            { label: "পর্যবেক্ষণ মাধ্যম", value: cobalt ? "কোবাল্ট নীল কাচ" : "খালি চোখ", color: "#facc15" },
            { label: "শিখার বর্ণ", value: activeTxt, color: activeHex }
          ],
          data: { cur, cobalt, activeHex, activeTxt, isNoColor: idx === 6 }
        };
      },
      draw: function (ctx, w, h, state, comp, t) {
        const { cur, cobalt, activeHex, activeTxt, isNoColor } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const cx = w * 0.5;
        const baseY = h - 34;

        // Bunsen burner barrel
        ctx.fillStyle = "#475569";
        ctx.fillRect(cx - 14, baseY - 62, 28, 62);
        ctx.fillStyle = "#334155";
        ctx.fillRect(cx - 38, baseY - 10, 76, 12);

        // Animated flame
        const sway = Math.sin(t * 7) * 5;
        const flameH = 115 + Math.sin(t * 11) * 6;
        const topY = baseY - 62 - flameH;

        const g = ctx.createRadialGradient(cx + sway * 0.5, baseY - 105, 8, cx, baseY - 100, flameH * 0.85);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.35, activeHex);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx - 16, baseY - 62);
        ctx.quadraticCurveTo(cx - 32, baseY - 115, cx + sway, topY);
        ctx.quadraticCurveTo(cx + 32, baseY - 115, cx + 16, baseY - 62);
        ctx.closePath();
        ctx.fill();

        // Platinum wire entering flame
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + 120, baseY - 105);
        ctx.lineTo(cx + 8, baseY - 95);
        ctx.stroke();

        // Optional Cobalt Blue Glass overlay
        if (cobalt) {
          ctx.fillStyle = "rgba(37, 99, 235, 0.28)";
          ctx.strokeStyle = "#60a5fa";
          ctx.lineWidth = 2;
          ctx.fillRect(cx - 65, topY - 12, 130, flameH + 20);
          ctx.strokeRect(cx - 65, topY - 12, 130, flameH + 20);
          ctx.fillStyle = "#93c5fd";
          ctx.font = "bold 11px Inter, sans-serif";
          ctx.fillText("কোবাল্ট নীল কাচ", cx - 44, topY + 4);
        }

        ctx.fillStyle = activeHex;
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText(cur.sym + " → " + activeTxt, 16, 26);
        if (isNoColor) {
          ctx.fillStyle = "#facc15";
          ctx.font = "11px Inter, sans-serif";
          ctx.fillText("ক্ষুদ্র আকার ও উচ্চ আয়নীকরণ শক্তির কারণে বিকিরণ UV অঞ্চলে পড়ে", 16, 46);
        }
      }
    },

    // ========================================================================
    // LAB 7: SOLVENT EXTRACTION MULTI-STEP EFFICIENCY
    // ========================================================================
    {
      id: "solvent-extraction-lab",
      title: "দ্রাবক নিষ্কাশন ও বহু-ধাপ দক্ষতা ল্যাব",
      enTitle: "Solvent Extraction Multi-Step Simulator",
      icon: "🧴",
      badge: "Interactive Lab",
      topicId: "solvent-extraction",
      description: "একই মোট জৈব দ্রাবক ১ বারে বনাম n বারে ভাগ করে ব্যবহার করলে নিষ্কাশনের শতকরা হার কীভাবে বাড়ে তা গাণিতিক ও দৃশ্যমানভাবে দেখো।",
      formulaBar: "w_n = w · [ V₁ / (V₁ + K_D · V₂) ]^n   |   নিষ্কাশন (%) = [(w − w_n) / w] × 100%",
      controls: [
        { key: "w", label: "প্রারম্ভিক দ্রবের ভর (w)", type: "range", min: 1, max: 10, step: 0.5, defaultValue: 5, unit: "g" },
        { key: "V1", label: "জলীয় দ্রবণের আয়তন (V₁)", type: "range", min: 50, max: 200, step: 10, defaultValue: 100, unit: "mL" },
        { key: "Vtot", label: "মোট জৈব দ্রাবক (V_total)", type: "range", min: 20, max: 200, step: 10, defaultValue: 100, unit: "mL" },
        { key: "KD", label: "বণ্টন গুণাঙ্ক (K_D = C_org / C_water)", type: "range", min: 1, max: 20, step: 1, defaultValue: 4, unit: "" },
        { key: "n", label: "নিষ্কাশনের ধাপ সংখ্যা (n)", type: "range", min: 1, max: 6, step: 1, defaultValue: 2, unit: "বার" }
      ],
      compute: function (state) {
        const w = clamp(state.w, 1, 10);
        const V1 = clamp(state.V1, 50, 200);
        const Vtot = clamp(state.Vtot, 20, 200);
        const KD = clamp(state.KD, 1, 20);
        const n = Math.round(clamp(state.n, 1, 6));
        const V2 = Vtot / n;
        const wOnce = w * (V1 / (V1 + KD * Vtot));
        const pctOnce = ((w - wOnce) / w) * 100;
        const wn = w * Math.pow(V1 / (V1 + KD * V2), n);
        const extracted = w - wn;
        const pctN = (extracted / w) * 100;
        return {
          readouts: [
            { label: "প্রতি ধাপে দ্রাবক (V₂)", value: V2.toFixed(1) + " mL (" + n + " বার)", color: "#22d3ee" },
            { label: "অবশিষ্ট দ্রব (w_n)", value: wn.toFixed(4) + " g", color: "#facc15" },
            { label: "নিষ্কাশিত ভর", value: extracted.toFixed(4) + " g (" + pctN.toFixed(2) + "%)", color: "#34d399" },
            { label: "১-ধাপের তুলনায় লাভ", value: "+" + Math.max(0, pctN - pctOnce).toFixed(2) + "% বেশি", color: "#f472b6" }
          ],
          data: { w, V1, Vtot, KD, n, V2, wn, pctOnce, pctN }
        };
      },
      draw: function (ctx, w, h, state, comp) {
        const { n, pctOnce, pctN } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        // Bar comparison on canvas
        const barX = 42, baseY = h - 42, maxH = h - 90;
        const bw = 64;

        // 1-step bar
        const h1 = (pctOnce / 100) * maxH;
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(barX, baseY - h1, bw, h1);
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText(pctOnce.toFixed(1) + "%", barX + 10, baseY - h1 - 8);
        ctx.fillText("১ ধাপে", barX + 12, baseY + 18);

        // n-step bar
        const x2 = barX + bw + 56;
        const h2 = (pctN / 100) * maxH;
        ctx.fillStyle = "#34d399";
        ctx.fillRect(x2, baseY - h2, bw, h2);
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText(pctN.toFixed(1) + "%", x2 + 10, baseY - h2 - 8);
        ctx.fillText(n + " ধাপে", x2 + 12, baseY + 18);

        // Separating funnel icon on right
        const fx = w * 0.76, fy = h * 0.44;
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(fx - 36, fy - 42);
        ctx.lineTo(fx + 36, fy - 42);
        ctx.lineTo(fx + 6, fy + 45);
        ctx.lineTo(fx - 6, fy + 45);
        ctx.closePath();
        ctx.stroke();

        // Organic top layer (richer color with higher extraction)
        ctx.fillStyle = `rgba(244, 114, 182, ${0.25 + (pctN / 100) * 0.65})`;
        ctx.beginPath();
        ctx.moveTo(fx - 28, fy - 24);
        ctx.lineTo(fx + 28, fy - 24);
        ctx.lineTo(fx + 18, fy + 4);
        ctx.lineTo(fx - 18, fy + 4);
        ctx.closePath();
        ctx.fill();

        // Aqueous bottom layer (fades as solute leaves)
        ctx.fillStyle = `rgba(34, 211, 238, ${0.15 + ((100 - pctN) / 100) * 0.6})`;
        ctx.beginPath();
        ctx.moveTo(fx - 18, fy + 4);
        ctx.lineTo(fx + 18, fy + 4);
        ctx.lineTo(fx + 6, fy + 44);
        ctx.lineTo(fx - 6, fy + 44);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillText("বিয়োজী ফানেল", fx - 34, fy + 66);
      }
    },

    // ========================================================================
    // LAB 8: CHROMATOGRAPHY TLC & Rf VALUE LAB
    // ========================================================================
    {
      id: "chromatography-tlc-rf",
      title: "TLC ক্রোমাটোগ্রাফি ও R_f মান সিমুলেটর",
      enTitle: "Thin-Layer Chromatography (TLC) & Rf Lab",
      icon: "📊",
      badge: "2D Diagram",
      topicId: "chromatography-complete",
      description: "সিলিকা জেল (SiO₂) পোলার স্থির দশায় ৩টি উপাদানের অতিক্রান্ত দূরত্ব পরিবর্তন করে R_f মান এবং পোলারিটি ক্রম যাচাই করো।",
      formulaBar: "R_f = a / c  (সর্বদা 0 < R_f < 1)  |  R_f কম ⇒ পোলারিটি বেশি (স্থির দশায় বেশি অধিশোষিত)",
      controls: [
        { key: "c", label: "দ্রাবকের অতিক্রান্ত দূরত্ব (c)", type: "range", min: 6, max: 15, step: 0.5, defaultValue: 12, unit: "cm" },
        { key: "a1", label: "উপাদান A দূরত্ব (a₁)", type: "range", min: 1, max: 14, step: 0.2, defaultValue: 4.2, unit: "cm" },
        { key: "a2", label: "উপাদান B দূরত্ব (a₂)", type: "range", min: 1, max: 14, step: 0.2, defaultValue: 7.8, unit: "cm" },
        { key: "a3", label: "উপাদান C দূরত্ব (a₃)", type: "range", min: 1, max: 14, step: 0.2, defaultValue: 9.6, unit: "cm" }
      ],
      compute: function (state) {
        const c = clamp(state.c, 6, 15);
        const a1 = Math.min(c - 0.3, clamp(state.a1, 0.5, 14.5));
        const a2 = Math.min(c - 0.3, clamp(state.a2, 0.5, 14.5));
        const a3 = Math.min(c - 0.3, clamp(state.a3, 0.5, 14.5));
        const rf1 = a1 / c, rf2 = a2 / c, rf3 = a3 / c;
        const ranked = [
          { k: "A", rf: rf1 },
          { k: "B", rf: rf2 },
          { k: "C", rf: rf3 }
        ].sort((x, y) => x.rf - y.rf);
        const polOrder = ranked.map(r => r.k).join(" > ");
        return {
          readouts: [
            { label: "R_f (A)", value: rf1.toFixed(3), color: "#f472b6" },
            { label: "R_f (B)", value: rf2.toFixed(3), color: "#facc15" },
            { label: "R_f (C)", value: rf3.toFixed(3), color: "#34d399" },
            { label: "পোলারিটি ক্রম", value: polOrder, color: "#22d3ee" }
          ],
          data: { c, a1, a2, a3, rf1, rf2, rf3, polOrder }
        };
      },
      draw: function (ctx, w, h, state, comp) {
        const { c, a1, a2, a3, rf1, rf2, rf3 } = comp.data;
        ctx.fillStyle = "#080d1a";
        ctx.fillRect(0, 0, w, h);

        const px = w * 0.24, py = 22, pw = w * 0.52, ph = h - 44;
        // TLC Silica Plate
        ctx.fillStyle = "#111827";
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 2;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeRect(px, py, pw, ph);

        const baseY = py + ph - 26;
        const maxSpan = ph - 52;
        const yOf = dist => baseY - (dist / 15) * maxSpan;

        // Baseline
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(px + 8, baseY); ctx.lineTo(px + pw - 8, baseY); ctx.stroke();

        // Solvent Front
        const sfY = yOf(c);
        ctx.strokeStyle = "#22d3ee";
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px + 6, sfY); ctx.lineTo(px + pw - 6, sfY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#22d3ee";
        ctx.font = "11px Inter, sans-serif";
        ctx.fillText("দ্রাবক সম্মুখপ্রান্ত c = " + c.toFixed(1) + " cm", px + 8, sfY - 6);

        // Spots A, B, C
        const spots = [
          { label: "A", dist: a1, rf: rf1, x: px + pw * 0.25, col: "#f472b6" },
          { label: "B", dist: a2, rf: rf2, x: px + pw * 0.50, col: "#facc15" },
          { label: "C", dist: a3, rf: rf3, x: px + pw * 0.75, col: "#34d399" }
        ];
        spots.forEach(sp => {
          const sy = yOf(sp.dist);
          ctx.fillStyle = sp.col;
          ctx.beginPath(); ctx.arc(sp.x, sy, 9, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "bold 11px Inter, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(sp.label + " (" + sp.rf.toFixed(2) + ")", sp.x, sy - 13);
          ctx.fillText(sp.label, sp.x, baseY + 15);
          ctx.textAlign = "left";
        });
      }
    }
  ];
})();
