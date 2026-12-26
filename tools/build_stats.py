#!/usr/bin/env python3
"""Render data/stats.json into every page that shows the figures, then refresh the root page.

Usage: python3 tools/build_stats.py   (from the repository root; safe to run repeatedly)

Edit only data/stats.json. A figure always keeps ONE organisation's own count: when that
organisation publishes a new number, replace value, period, source, url (and text if needed).
Newly reported cases that are not yet in that count go in the figure's "since" list as
{"n": 1, "slug": "<article slug>"}; empty the list when the organisation's count catches up.
"""
import csv, datetime, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, "site")
LANGS = ["fa", "ar", "en", "fr", "de"]
T = {
    "period": dict(fa="بازهٔ زمانی", ar="الفترة", en="Period", fr="Période", de="Zeitraum"),
    "def": dict(fa="تعریف", ar="التعريف", en="Definition", fr="Définition", de="Definition"),
    "since": dict(fa="+{n} مورد تازه‌گزارش‌شده پس از این شمارش", ar="+{n} حالات جديدة أُبلغ عنها بعد هذه الحصيلة",
                  en="+{n} newly reported since this count", fr="+{n} signalées depuis ce décompte", de="+{n} neu gemeldet seit dieser Zählung"),
    "updated": dict(fa="آخرین به‌روزرسانی ارقام", ar="آخر تحديث للأرقام", en="Figures last updated", fr="Dernière mise à jour des chiffres", de="Zahlen zuletzt aktualisiert"),
    "chart": dict(fa="اعدام‌های ثبت‌شده در ۲۰۲۶، به تفکیک منبع", ar="الإعدامات المسجّلة في 2026 حسب المصدر", en="Executions recorded in 2026, by source",
                  fr="Exécutions recensées en 2026, par source", de="Erfasste Hinrichtungen 2026 nach Quelle"),
    "note": dict(fa="هر منبع بازهٔ زمانی و روش خود را دارد؛ این ارقام جمع زده نمی‌شوند.", ar="لكل مصدر فترته ومنهجيته؛ ولا تُجمع هذه الأرقام.",
                 en="Each source has its own period and method; these figures are not added together.", fr="Chaque source a sa période et sa méthode ; ces chiffres ne s’additionnent pas.",
                 de="Jede Quelle hat ihren eigenen Zeitraum und ihre eigene Methode; die Zahlen werden nicht addiert."),
}
MONTHS = {
    "ar": "يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر".split(),
    "en": "January February March April May June July August September October November December".split(),
    "fr": "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(),
    "de": "Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split(),
    "fa": "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(),
}
FA = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")


def jalali(d):
    gy, gm, gd = d.year, d.month, d.day
    gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
    gy2 = gy + 1 if gm > 2 else gy
    days = 355666 + 365 * gy + (gy2 + 3) // 4 - (gy2 + 99) // 100 + (gy2 + 399) // 400 + gd + gdm[gm - 1]
    jy = -1595 + 33 * (days // 12053); days %= 12053
    jy += 4 * (days // 1461); days %= 1461
    if days > 365:
        jy += (days - 1) // 365; days = (days - 1) % 365
    return (jy, 1 + days // 31, 1 + days % 31) if days < 186 else (jy, 7 + (days - 186) // 30, 1 + (days - 186) % 30)


def date(iso, l):
    d = datetime.date.fromisoformat(iso)
    if l == "fa":
        y, m, dd = jalali(d)
        return f"{dd} {MONTHS['fa'][m - 1]} {y}".translate(FA)
    return f"{d.day}{'.' if l == 'de' else ''} {MONTHS[l][d.month - 1]} {d.year}"


def num(n, l):
    s = f"{n:,}"
    return {"fa": s.replace(",", "٬").translate(FA), "fr": s.replace(",", "\u202f"), "de": s.replace(",", "'")}.get(l, s)


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def fig(f, l, up, definition=False):
    d = f"<b>{T['def'][l]}:</b> " if definition else ""
    out = (f'<div class="fig"><strong>{num(f["value"], l)}</strong><p>{d}{esc(f["text"][l])}</p>'
           f'<small>{T["period"][l]}: <bdi dir="ltr">{f["period"]}</bdi> · <a dir="ltr" href="{esc(f["url"])}" rel="noopener nofollow" target="_blank">{esc(f["source"])}</a></small>')
    since = f.get("since") or []
    if since:
        n = sum(x["n"] for x in since)
        out += f'<a class="since" href="{up}news/{since[-1]["slug"]}.html">{T["since"][l].format(n=num(n, l))}</a>'
    return out + "</div>"


def stamp(S, l):
    return f'<p class="muted small">{T["updated"][l]}: <time datetime="{S["updated"]}">{date(S["updated"], l)}</time></p>'


def chart(S, l):
    rows = [(c["name"], S["figures"][c["id"]]) for c in S["chart"]]
    top = max(f["value"] for _, f in rows)
    g = "".join(
        f'<g transform="translate(0,{4 + 76 * i})"><text x="0" y="16" class="cl">{n} · {f["period"]}</text>'
        f'<rect x="0" y="26" width="{round(560 * f["value"] / top)}" height="30" rx="6" class="cb"/>'
        f'<text x="{round(560 * f["value"] / top) + 10}" y="48" class="cv">{num(f["value"], l)}</text></g>' for i, (n, f) in enumerate(rows))
    label = T["chart"][l] + ": " + ", ".join(f"{n} {f['value']}" for n, f in rows)
    return (f'<figure class="chart"><figcaption><b>{T["chart"][l]}</b></figcaption><svg viewBox="0 0 680 {76 * len(rows) - 2}" role="img" aria-label="{label}">{g}</svg>'
            f'<p class="note">{T["note"][l]}</p></figure>')


def put(path, name, html):
    p = os.path.join(SITE, path)
    s = open(p, encoding="utf-8", newline="").read()
    a, b = f"<!--stats:{name}-->", f"<!--/stats:{name}-->"
    if s.count(a) != 1 or s.count(b) != 1:
        sys.exit(f"{path}: marker {name} missing")
    new = s[: s.index(a) + len(a)] + html + s[s.index(b):]
    if new != s:
        open(p, "w", encoding="utf-8", newline="").write(new)
        print("updated", path)


def root_page():
    """site/index.html is the Persian home page with its links moved up one level."""
    s = open(os.path.join(SITE, "fa/index.html"), encoding="utf-8", newline="").read()

    def link(m):
        u = m[2]
        if re.match(r"[a-z]+:|#|/", u):
            return m[0]
        return f'{m[1]}="{u[3:] if u.startswith("../") else "fa/" + u}"'

    s = re.sub(r'\b(href|src|action|data-search)="([^"]+)"', link, s)
    s = s.replace('data-root=".."', 'data-root=""').replace("url('../", "url('")
    if "../" in re.sub(r"https?://\S+", "", s):
        sys.exit("root page: unconverted relative link")
    p = os.path.join(SITE, "index.html")
    if s != open(p, encoding="utf-8", newline="").read():
        open(p, "w", encoding="utf-8", newline="").write(s)
        print("updated index.html")


def main():
    S = json.load(open(os.path.join(ROOT, "data/stats.json"), encoding="utf-8"))
    F = S["figures"]
    for k, f in F.items():
        assert isinstance(f["value"], int) and f["url"].startswith("https://") and all(f["text"].get(l) for l in LANGS), k
        for x in f.get("since") or []:
            assert x["n"] > 0 and all(os.path.exists(os.path.join(SITE, l, "news", x["slug"] + ".html")) for l in LANGS), (k, x)
    for l in LANGS:
        put(f"{l}/index.html", "home", '<div class="figrow">' + "".join(fig(F[i], l, "") for i in S["home"]) + "</div>" + stamp(S, l))
        put(f"{l}/memorial/index.html", "memorial", "".join(fig(F[i], l, "../", True) for i in S["memorial"]))
        out = stamp(S, l)
        for sec in S["sections"]:
            out += (f'\n<section class="stats sp"><div class="wrap"><div class="sh"><h2>{esc(sec["title"][l])}</h2></div><div class="figrow">'
                    + "".join(fig(F[i], l, "") for i in sec["figures"]) + "</div></div></section>")
            if sec.get("chart"):
                out += "\n" + chart(S, l)
        put(f"{l}/stats.html", "all", out + "\n")
    b = io.StringIO()
    w = csv.writer(b, lineterminator="\n")
    w.writerow("value,definition_en,definition_fa,period,source,source_url,newly_reported_since,note".split(","))
    for sec in S["sections"]:
        for i in sec["figures"]:
            f = F[i]
            w.writerow([f["value"], f["text"]["en"], f["text"]["fa"], f["period"], f["source"], f["url"], sum(x["n"] for x in f.get("since") or []),
                        "minimum count; figures from different organisations must not be added"])
    open(os.path.join(SITE, "stats.csv"), "w", encoding="utf-8-sig", newline="").write(b.getvalue())
    root_page()


main()
