console.log("script.js loaded");

function scorePassword(p) {
  let score = 0;
  if (!p || p.length == 0) return 0;
  if (p.length >= 8) score += 1;
  if (p.length >= 12) score += 1;
  if (/[a-z]/.test(p)) score += 1;
  if (/[A-Z]/.test(p)) score += 1;
  if (/[0-9]/.test(p)) score += 1;
  if (/[^A-Za-z0-9]/.test(p)) score += 1;
  return score;
}

document.addEventListener("DOMContentLoaded", () => {
  const outEl = document.getElementById("out");
  const btn = document.getElementById("check");

  btn.onclick = async () => {
    const p = document.getElementById("pw").value;
    const s = scorePassword(p);
    const verdicts = ["Very weak","Weak","Okay","Good","Strong","Very strong","Excellent"];
    const verdict = verdicts[s] || "Unknown";
    outEl.innerText = `Score: ${s} — ${verdict}\n(Checking server...)`;

    try {
      const res = await fetch("/hash", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({password: p})
      });

      const j = await res.json();
      outEl.innerText = `Score: ${s} — ${verdict}\nHashed (demo): ${j.hashed.substring(0, 40)}...`;
    } catch (err) {
      console.error("Error:", err);
      outEl.innerText += `\nError: ${err}`;
    }
  };
});
