(function () {
  const byId = (id) => document.getElementById(id);

  function element(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);

    Object.entries(attributes).forEach(([name, value]) => {
      if (value !== undefined && value !== null) node.setAttribute(name, value);
    });

    children.flat().forEach((child) => {
      if (child instanceof Node) node.append(child);
      else if (child !== null && child !== undefined && child !== false) node.append(document.createTextNode(String(child)));
    });

    return node;
  }

  function createLink(item, className = "") {
    const external = /^https?:\/\//i.test(item.href);
    return element("a", {
      href: item.href,
      class: className,
      ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})
    }, item.label);
  }

  function createIcon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "button-icon");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", name === "download"
      ? "M12 3v12m0 0 5-5m-5 5-5-5M5 17v4h14v-4"
      : "M5 12h14m-6-6 6 6-6 6");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("stroke-width", "1.8");
    svg.append(path);
    return svg;
  }

  function createSocialIcon(label) {
    const isLinkedIn = label.toLowerCase().includes("linkedin");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "social-icon");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", isLinkedIn
      ? "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.44v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56c0 .95.79 1.72 1.77 1.72h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"
      : "M12 .5a12 12 0 0 0-3.8 23.38c.6.1.82-.26.82-.58v-2.03c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12.01 12.01 0 0 0 12 .5z");
    path.setAttribute("fill", "currentColor");
    svg.append(path);
    return svg;
  }

  function createChips(items) {
    return element("ul", { class: "chips" }, items.map((item) => element("li", {}, item)));
  }

  const site = SITE;
  document.title = `${site.name} — ${site.role.replace(/\s*\/\s*/g, "/")}`;
  byId("brand").textContent = site.name;
  site.nav.forEach((item) => byId("site-nav").append(createLink(item)));

  const currentExperience = site.experience.find((item) => item.current);
  byId("hero-role").textContent = currentExperience
    ? `${currentExperience.role} @ ${currentExperience.company}`
    : site.role;

  const titleWords = site.hero.title.trim().split(/\s+/);
  byId("hero-title").append(
    document.createTextNode(`${titleWords.slice(0, -1).join(" ")}${titleWords.length > 1 ? " " : ""}`),
    element("span", { class: "gradient-text" }, titleWords[titleWords.length - 1])
  );
  byId("hero-tagline").textContent = site.hero.tagline;
  byId("hero-intro").textContent = site.hero.intro;
  site.hero.buttons.forEach((button) => {
    let node;
    if (button.resume && site.resumePath) {
      node = createLink({ ...button, href: site.resumePath }, "button button-outline");
      node.setAttribute("download", "Ahrar-Ahmad-Resume.pdf");
    } else if (button.resume) {
      node = element("button", {
        class: "button button-outline",
        type: "button",
        disabled: true,
        title: "Resume PDF is not included in the project"
      }, button.label);
      byId("resume-note").hidden = false;
      byId("resume-note").textContent = "Resume PDF not added.";
    } else {
      node = createLink(button, `button ${button.primary ? "button-primary" : "button-outline"}`.trim());
    }

    if (button.icon) node.append(createIcon(button.icon));
    byId("hero-actions").append(node);
  });
  byId("hero-actions").append(byId("resume-note"));

  site.contact.links.forEach((item) => {
    byId("hero-socials").append(element("li", {}, element("a", {
      href: item.href,
      class: "social-link",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": item.label
    }, createSocialIcon(item.label))));
  });
  site.hero.glance.forEach((item) => {
    byId("glance").append(element("div", {}, element("dt", {}, item.label), element("dd", {}, item.value)));
  });

  site.projects.forEach((project, index) => {
    const heading = element("div", { class: "project-heading" },
      element("p", { class: "category" }, project.category),
      element("h3", {}, project.title)
    );
    const details = element("div", { class: "project-details" },
      element("p", { class: "project-subtitle" }, project.subtitle),
      element("p", {}, project.description),
      createChips(project.tags)
    );

    if (project.links && project.links.length) {
      details.append(element("div", { class: "project-links" }, project.links.map((item) => createLink(item))));
    }

    byId("projects-list").append(element("article", { class: "project" },
      element("div", { class: "project-mark", "aria-hidden": "true" }, String(index + 1).padStart(2, "0")),
      heading,
      details
    ));
  });

  site.experience.forEach((item) => {
    byId("experience-list").append(
      element("li", { class: `experience-card${item.current ? " is-current" : ""}` },
        element("p", { class: `experience-status${item.current ? " is-current" : " is-previous"}` }, item.current ? "Current" : "Previous"),
        element("h3", {}, item.company),
        element("p", { class: "experience-meta" }, `${item.role} · ${item.period}`),
        element("p", { class: "experience-description" }, item.description)
      )
    );
  });

  site.skills.forEach((group) => {
    const isExploring = group.group === "Currently Exploring";
    const className = isExploring ? "skill is-exploring" : "skill";
    const heading = isExploring
      ? element("h3", {}, element("span", { class: "status-dot", "aria-hidden": "true" }), group.group)
      : element("h3", {}, group.group);
    byId("skills-list").append(element("div", { class: className },
      heading,
      createChips(group.items)
    ));
  });

  site.education.degrees.forEach((degree) => {
    byId("education-list").append(element("article", { class: "degree" },
      element("h3", {}, degree.title),
      element("p", {}, degree.school),
      element("p", { class: "degree-detail" }, degree.detail)
    ));
  });
  byId("education-list").append(element("div", { class: "certifications", "aria-label": "Certifications" },
    element("h3", {}, "Certifications"),
    element("ul", {}, site.education.certifications.map((certification) => element("li", {}, certification)))
  ));

  byId("contact-text").textContent = site.contact.text;
  const emailLink = byId("contact-mail");
  emailLink.href = `mailto:${site.contact.email}`;
  emailLink.textContent = site.contact.email;
  byId("contact-location").textContent = site.location;

  const contactLinks = [
    { label: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}` },
    ...site.contact.links
  ];
  contactLinks.forEach((item) => byId("contact-links").append(element("li", {}, createLink(item))));
  byId("footer").append(element("p", {}, site.footer));
})();
