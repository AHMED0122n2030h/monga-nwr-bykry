var LABELS = {"product_id":"معرف المنتج","name":"الاسم","price":"السعر","unit":"وحدة البيع"};
var FIELDS = ["product_id","name","price","unit"];
fetch(window.MONGA_DB_URL + "/" + window.MONGA_TABLE)
  .then(function (r) { return r.json(); })
  .then(function (d) {
    var box = document.getElementById("monga-grid");
    if (!box) return;
    var arr = d.data || d.items || [];
    if (!arr.length) { box.innerHTML = "<p style=\"color:#767676;font-size:13px\">مفيش بيانات لسه.</p>"; return; }
    box.innerHTML = arr.map(function (it) {
      var name = it[FIELDS[0]] || "";
      var rest = FIELDS.slice(1).map(function (f) {
        var v = it[f]; if (v === null || v === undefined) v = "";
        return "<div style=\"display:flex;justify-content:space-between;gap:8px;font-size:13px\"><span style=\"color:var(--muted,#767676)\">" + (LABELS[f] || f) + "</span><span style=\"font-weight:600\">" + String(v) + "</span></div>";
      }).join("");
      return "<article style=\"background:var(--surface,#fff);border:1px solid var(--line,#e7e7e7);border-radius:16px;padding:16px;display:grid;gap:10px\">" +
        "<h3 style=\"margin:0;font-size:16px\">" + String(name) + "</h3>" + rest + "</article>";
    }).join("");
  })
  .catch(function (e) { var b = document.getElementById("monga-grid"); if (b) b.innerHTML = "<p style=\"color:#b42318;font-size:13px\">مش قادر يجيب البيانات: " + e.message + "</p>"; });
