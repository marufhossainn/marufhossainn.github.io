const profile = window.PROFILE;
const $ = s => document.querySelector(s);
function node(tag, text, cls) {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function link(text, href, cls) {
  const a = node("a", text, cls);
  a.href = href;
  if (/^https?:\/\//i.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
}
function validWeb(s) { return typeof s === "string" && /^https?:\/\//i.test(s); }
const list = $("#project-list");
if (list) {
  profile.projects.forEach(p => {
    const card = node("article", "", "project-card");
    card.append(node("div", p.category + " · " + p.status, "meta"), node("h3", p.title), node("p", p.summary));
    card.append(link("View project →", "project.html?name=" + encodeURIComponent(p.slug), "text-link"));
    card.append(node("span", p.live ? "Live demo available" : "Live demo · Coming soon", "demo-status"));
    list.append(card);
  });
}
const contact = $("#contact-links");
if (contact) {
  for (const [label, value] of [["GitHub",profile.github],["LinkedIn",profile.linkedin],["Facebook",profile.facebook]]) {
    if (validWeb(value)) contact.append(link(label + " ↗", value, "secondary"));
    else {
      const pending = node("span", label, "demo-status");
      pending.setAttribute("aria-disabled","true"); contact.append(pending);
    }
  }
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) contact.append(link("Email me ↗", "mailto:" + profile.email, "primary"));
  else {
    const pending = node("span", "Email", "demo-status");
    pending.setAttribute("aria-disabled","true"); contact.append(pending);
  }
  if (validWeb(profile.cv) || /^[\w.-]+\.pdf$/i.test(profile.cv)) contact.append(link("Download CV ↗", profile.cv, "secondary"));
  if (contact.children.length) $("#contact-empty").hidden = true;
}
if ($("#year")) $("#year").textContent = new Date().getFullYear();
const menu = $("#menu"), nav = $("#navlinks");
if (menu) {
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open)); nav.classList.toggle("open", !open);
  });
  nav.addEventListener("click", e => {
    if (e.target.closest("a")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  });
}
const detail = $("#detail-content");
if (detail) {
  const slug = new URLSearchParams(location.search).get("name");
  const p = profile.projects.find(item => item.slug === slug);
  if (!p) {
    detail.append(node("h1", "Project not found"), link("Back to projects", "index.html#projects", "primary"));
  } else {
    document.title = p.title + " — " + profile.name;
    detail.append(node("div", p.category + " · " + p.status, "kicker"), node("h1", p.title), node("p", p.summary), node("h2", "Overview"), node("p", p.description), node("h2", "My contribution"), node("p", p.contribution));
    const tags = node("div", "", "tags");
    p.tools.forEach(t => tags.append(node("span", t)));
    detail.append(node("h2", "Tools & methods"), tags, node("h2", "Project focus"));
    const ul = node("ul"); p.notes.forEach(t => ul.append(node("li", t))); detail.append(ul);
    const actions = node("div", "", "actions");
    if (validWeb(p.github)) actions.append(link("Source ↗", p.github, "secondary"));
    if (validWeb(p.live)) actions.append(link("Live demo ↗", p.live, "primary"));
    else actions.append(node("span", "Live demo · Coming soon", "demo-status"));
    if (!validWeb(p.github)) actions.append(node("span", "Source · Coming soon", "demo-status"));
    detail.append(actions);
  }
}
