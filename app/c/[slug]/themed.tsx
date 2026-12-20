import { fullName, type Card, type Theme } from "@/lib/cards";

// The company-branded web card: the layout from the IQ Installs tap card (logo, photo beside
// the name, one big Save button, reach rows, company links, socials). Same backend as the
// default card: Save opens /c/<slug>/contact.vcf, the App Clip reads contact.json.

function pretty(phone: string) {
  const d = phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : phone;
}

function css(t: Theme, ink: string) {
  const r = `${t.radius ?? 0}px`;
  return `
.tc{--bg:${t.bg};--fg:${t.fg};--muted:${t.muted};--rule:${t.rule};--acc:${t.accent};--ink:${ink};
  min-height:100dvh;background:var(--bg);color:var(--fg);font-family:${t.bodyFont ?? "var(--font-body)"};
  font-size:16px;line-height:1.5;-webkit-text-size-adjust:100%;
  padding:max(26px,env(safe-area-inset-top)) 22px max(40px,env(safe-area-inset-bottom))}
.tc *{box-sizing:border-box}
.tc main{max-width:430px;margin:0 auto}
.tc .logo{display:block;width:100%;max-width:300px;height:auto;margin:6px 0 30px}
.tc .who{display:flex;gap:16px;align-items:center}
.tc .face{width:92px;height:92px;flex:0 0 92px;object-fit:cover;object-position:50% 25%;
  border-radius:${t.squarePhoto ? r : "50%"};border:1px solid var(--rule);display:block}
.tc h1{font-family:${t.displayFont ?? "var(--font-display)"};font-weight:600;font-size:36px;line-height:1.05;
  margin:0 0 6px;letter-spacing:-.01em;color:var(--fg)}
.tc .role{color:var(--muted);font-size:16px;margin:0}
@media (max-width:360px){.tc .face{width:72px;height:72px;flex-basis:72px}.tc h1{font-size:30px}}
.tc .save{display:flex;align-items:center;justify-content:center;width:100%;margin:28px 0 8px;padding:19px 18px;
  background:var(--acc);color:var(--ink);font-size:18px;font-weight:700;text-decoration:none;border-radius:${r}}
.tc .save:active{opacity:.86}
.tc .hint{color:var(--muted);font-size:13.5px;text-align:center;margin:0;display:none}
.tc[data-ios] .hint-ios,.tc[data-android] .hint-android{display:block}
.tc h2{font-family:inherit;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);
  margin:34px 0 0;padding-bottom:8px;border-bottom:1px solid var(--rule);font-weight:700}
.tc ul{list-style:none;margin:0;padding:0}
.tc li a{display:flex;align-items:baseline;gap:14px;padding:15px 2px;border-bottom:1px solid var(--rule);
  text-decoration:none;color:var(--fg)}
.tc li a:active{opacity:.75}
.tc .k{font-size:16px;font-weight:700;flex:1}
.tc .v{font-size:14px;color:var(--muted);text-align:right;font-variant-numeric:tabular-nums;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60%}
.tc .d{display:block;font-size:13.5px;color:var(--muted);font-weight:400;margin-top:2px}
.tc .txt{margin:20px 0 4px}
.tc .txt-l{display:block;font-size:14px;color:var(--muted);margin-bottom:8px}
.tc .txt-row{display:flex;gap:8px}
.tc .txt-row input{flex:1;min-width:0;font:inherit;font-size:16px;padding:14px 12px;border:1px solid var(--rule);
  border-radius:${r};background:rgba(0,0,0,.18);color:var(--fg)}
.tc .txt-row input::placeholder{color:var(--muted)}
.tc .txt-row input:focus{outline:2px solid var(--acc);outline-offset:-2px}
.tc .txt-row button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:${r};padding:14px 20px;
  background:var(--fg);color:var(--bg)}
.tc .txt-p{margin:9px 0 0;font-size:13px;color:var(--muted);min-height:1.15em}
.tc a:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.tc footer{margin-top:34px;color:var(--muted);font-size:13px}
`;
}

// Text box: the phone offers the visitor's own name from autofill, then the SMS opens with
// it filled in. Hidden until JS confirms a phone. iOS wants &body=, everyone else ?body=.
function textScript(num: string, first: string) {
  return `(function(){var N=${JSON.stringify(num)},F=${JSON.stringify(first)};
var f=document.getElementById("tc-txt"),i=document.getElementById("tc-who"),p=document.getElementById("tc-txtp");
if(!f||!i||!p)return;var u=navigator.userAgent;if(!/iPhone|iPad|iPod|Android/i.test(u))return;f.hidden=false;
var ios=/iPhone|iPad|iPod/i.test(u);
function c(v){return(v||"").replace(/\\s+/g," ").trim().slice(0,60)}
function b(n){return n?"Hi "+F+"! This is "+n+".":"Hi "+F+"!"}
function pv(){var n=c(i.value);p.textContent="Sends: \\u201C"+(n?b(n):"Hi "+F+"! This is \\u2026")+"\\u201D"}
i.addEventListener("input",pv);i.addEventListener("change",pv);
i.addEventListener("focus",function(){var l=i.value,k=0,t=setInterval(function(){if(i.value!==l){l=i.value;pv()}if(++k>24)clearInterval(t)},250)},{once:true});
f.addEventListener("submit",function(e){e.preventDefault();location.href="sms:"+N+(ios?"&":"?")+"body="+encodeURIComponent(b(c(i.value)))});
})()`;
}

// What the row shows on the right: @handle for Instagram, the site name otherwise.
function handle(url: string) {
  try {
    const u = new URL(url);
    const host = u.host.replace(/^www\./, "");
    const seg = u.pathname.split("/").filter(Boolean);
    if (host === "instagram.com" && seg[0]) return "@" + seg[0];
    return host;
  } catch {
    return url;
  }
}

function inkFor(hex: string) {
  const v = parseInt(hex.replace("#", ""), 16);
  const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin((v >> 16) & 255) + 0.7152 * lin((v >> 8) & 255) + 0.0722 * lin(v & 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.05 ? "#ffffff" : "#0A1628";
}

export default function ThemedCard({ card, theme }: { card: Card; theme: Theme }) {
  const name = fullName(card);
  const role = [card.jobTitle, card.organization].filter(Boolean).join(", ");
  const accent = theme.accent ?? card.accent ?? theme.fg;
  const socials = card.urls.filter((u) => u.label !== "homepage");
  const site = card.urls.find((u) => u.label === "homepage")?.value ?? card.website;

  return (
    <div className="tc" id="pvc" suppressHydrationWarning>
      {theme.fontsHref && <link rel="stylesheet" href={theme.fontsHref} precedence="default" />}
      <style dangerouslySetInnerHTML={{ __html: css(theme, inkFor(accent)) }} />
      <script
        dangerouslySetInnerHTML={{
          __html: `var u=navigator.userAgent,e=document.getElementById("pvc");if(/iPhone|iPad|iPod/.test(u))e.setAttribute("data-ios","");else if(/Android/.test(u))e.setAttribute("data-android","")`,
        }}
      />
      <main>
        {theme.logo && <img className="logo" src={theme.logo} alt={theme.logoAlt ?? card.organization ?? ""} width={1280} height={284} />}
        <div className="who">
          {card.photo && <img className="face" src={card.photo} alt={name} width={92} height={92} />}
          <div>
            <h1>{name}</h1>
            {role && <p className="role">{role}</p>}
          </div>
        </div>

        <a className="save" href={`/c/${card.slug}/contact.vcf`}>Add to contacts</a>
        <p className="hint hint-ios">On the card that opens, scroll down and tap Create New Contact.</p>
        <p className="hint hint-android">When the download finishes, tap Open to add it to Contacts.</p>
        {/* Android only: start the download once per phone, so the person goes straight to
            Open and Save. Never on iPhone, where it opens the preview whose checkmark only
            closes; iPhones get the App Clip instead. The button stays as the fallback. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(!/Android/i.test(navigator.userAgent))return;var K="pvc-auto-${card.slug}";try{if(localStorage.getItem(K))return;localStorage.setItem(K,"1")}catch(e){return}setTimeout(function(){var f=document.createElement("iframe");f.style.display="none";f.src="/c/${card.slug}/contact.vcf";document.body.appendChild(f)},700)})()`,
          }}
        />

        <h2>Reach {card.givenName}</h2>
        {card.textNumber && (
          <>
            <form className="txt" id="tc-txt" hidden suppressHydrationWarning>
              <label className="txt-l" htmlFor="tc-who">Text {card.givenName} so they know who it is</label>
              <div className="txt-row">
                <input id="tc-who" name="name" type="text" autoComplete="name" autoCapitalize="words" autoCorrect="off"
                  spellCheck={false} enterKeyHint="send" maxLength={60} placeholder="Your name" />
                <button type="submit">Text</button>
              </div>
              <p className="txt-p" id="tc-txtp">Sends: &ldquo;Hi {card.givenName}! This is&nbsp;&hellip;&rdquo;</p>
            </form>
            <script dangerouslySetInnerHTML={{ __html: textScript(card.textNumber, card.givenName) }} />
          </>
        )}
        <ul>
          {card.phones.map((p) => (
            <li key={p.value}>
              <a href={`tel:${p.value}`}><span className="k">Call or text</span><span className="v">{pretty(p.value)}</span></a>
            </li>
          ))}
          {card.emails.map((e) => (
            <li key={e.value}>
              <a href={`mailto:${e.value}`}><span className="k">Email</span><span className="v">{e.value}</span></a>
            </li>
          ))}
        </ul>

        {(theme.links?.length || site) && (
          <>
            <h2>{card.organization ?? "Website"}</h2>
            <ul>
              {site && (
                <li><a href={site}><span className="k">Website</span><span className="v">{site.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span></a></li>
              )}
              {theme.links?.map((l) => (
                <li key={l.href}>
                  <a href={l.href}><span className="k">{l.label}{l.detail && <span className="d">{l.detail}</span>}</span><span className="v">{l.action}</span></a>
                </li>
              ))}
            </ul>
          </>
        )}

        {socials.length > 0 && (
          <>
            <h2>Follow</h2>
            <ul>
              {socials.map((u) => (
                <li key={u.value}>
                  <a href={u.value} target="_blank" rel="noopener"><span className="k">{u.label}</span><span className="v">{handle(u.value)}</span></a>
                </li>
              ))}
            </ul>
          </>
        )}

        {theme.footer && <footer>{theme.footer}</footer>}
      </main>
    </div>
  );
}
