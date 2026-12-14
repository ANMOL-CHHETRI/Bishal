(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const main = document.querySelector("main");
  const footer = document.querySelector(".site-footer");
  const reader = document.getElementById("reader");
  const readerKicker = document.getElementById("reader-kicker");
  const readerTitle = document.getElementById("reader-title");
  const readerBody = document.getElementById("reader-body");
  const readerClose = document.getElementById("reader-close");
  const year = document.getElementById("year");
  let lastFocus = null;

  const resources = {
    rabies: {
      kicker: "Animal Health Article",
      title: "Rabies Prevention & Vaccination Essentials for Communities",
      blocks: [
        { type: "p", text: "Rabies is a viral disease that attacks the nervous system. Once clinical signs appear, it is almost always fatal. In many communities, including across Nepal, dogs are the most common source of human exposure, usually through a bite or scratch." },
        { type: "p", text: "Prevention starts before anyone is injured. Regular vaccination of dogs, responsible pet care, and simple public awareness lower the risk for families, livestock keepers, and people who handle animals. Community vaccination drives work best when households know the date, bring dogs calmly, and understand that one campaign is part of a repeating schedule." },
        { type: "p", text: "If a person is bitten, scratched, or licked on broken skin by a mammal that could carry rabies, wash the wound thoroughly with soap and running water for about 15 minutes, then seek medical care the same day. Clinicians may advise post-exposure vaccination and, in some cases, rabies immunoglobulin. Waiting to see if the animal becomes ill, or relying on home remedies, leaves a dangerous gap." },
        { type: "p", text: "Neighbors can help by supporting dog vaccination, teaching children not to approach unfamiliar animals, and reporting bites promptly. Animal-health volunteers and local clinics are most effective when people already know what to do in the first hour." },
        { type: "note", text: "This is a community learning note from a veterinary student, not a diagnosis or a treatment plan. Follow the advice of a physician after any bite, and of a veterinarian for animal vaccination." }
      ]
    },
    amr: {
      kicker: "Animal Health Article",
      title: "Understanding Antimicrobial Resistance (AMR) in Livestock & Pets",
      blocks: [
        { type: "p", text: "Antimicrobial resistance develops when bacteria and other microbes change so that medicines which used to cure an infection no longer work. It is a One Health problem: people, animals, and the shared environment all influence it." },
        { type: "p", text: "In livestock and pets, antibiotics are sometimes given without a diagnosis, at the wrong dose, or stopped as soon as the animal looks better. Leftover drugs may be saved for the next illness or shared between animals. Those habits make resistant infections more likely, and those infections are harder and often more expensive to treat." },
        { type: "p", text: "A practical habit is to ask a veterinarian before using any antibiotic, give the full prescribed course, and keep a simple record of what was used. Human medicines should not be given to animals unless a veterinarian specifically directs it. Vaccination, clean housing, dry feed, and good hygiene prevent many illnesses and reduce the need for antibiotics in the first place." },
        { type: "p", text: "Awareness sessions help farmers and pet owners see AMR as a shared responsibility, not only a hospital topic. Careful use today protects treatment options for animals and people tomorrow." },
        { type: "note", text: "This briefing explains the idea of AMR for community education. It does not recommend a drug or a dose. Treatment decisions belong with a licensed veterinarian who has examined the animal." }
      ]
    },
    abc: {
      kicker: "Educational Video",
      title: "Humane Animal Birth Control (ABC): Why Community Participation Matters",
      blocks: [
        {
          type: "video",
          label: "Educational video",
          heading: "Lesson in preparation",
          text: "A short community film will be added here. The written outline below is the starter script."
        },
        { type: "p", text: "Animal Birth Control programs use humane sterilization, usually together with vaccination, to manage free-roaming dog populations over time. The aim is fewer unwanted litters, less suffering, and a lower rabies risk. The work depends on trained veterinary teams and on the trust of the neighborhood." },
        { type: "p", text: "Community participation decides whether a program lasts. Residents help by letting teams work safely, pointing out local dogs, and giving recently treated animals a quiet place to recover. A tipped ear or a temporary mark often means an animal has already been included, so teams can focus on dogs that still need care." },
        { type: "p", text: "Coordination covers the schedule, volunteer roles, household communication, and follow-up. When people understand the purpose, they are more willing to bring animals forward and to support vaccination at the same time. That is the field lesson this future video is meant to carry." },
        { type: "note", text: "Surgery and handling belong with trained veterinary teams. This outline is for public understanding and does not describe how to perform a procedure." }
      ]
    },
    seasonal: {
      kicker: "Veterinary News",
      title: "Seasonal Livestock Care & Disease Prevention Updates",
      blocks: [
        { type: "p", text: "Livestock care shifts with the weather. In warm, wet months, parasites, muddy housing, and infections linked to standing water need closer attention. In cold weather, young and thin animals need shelter from wind and a steady supply of feed. During hot spells, shade and clean drinking water help prevent heat stress." },
        { type: "p", text: "A simple seasonal check: watch appetite, coat, manure, and gait every day; keep vaccination and deworming on a calendar agreed with a local veterinarian; separate animals that look sick; and store feed where it stays dry. Small daily observations often catch a problem before it moves through a herd." },
        { type: "p", text: "Prevention updates travel fastest when they are local. Campus clinics, municipal programs, and community volunteers can share reminders about vaccination camps, feeding changes, and official alerts. This card is a starter briefing for that kind of update, not a live outbreak report." },
        { type: "note", text: "Check with a veterinarian or an official animal-health service before changing treatment or vaccination plans. Conditions differ by district and by season." }
      ]
    }
  };

  year.textContent = String(new Date().getFullYear());

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector(".visually-hidden").textContent = "Open menu";
  }

  function openNav() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.querySelector(".visually-hidden").textContent = "Close menu";
  }

  toggle.addEventListener("click", function () {
    if (toggle.getAttribute("aria-expanded") === "true") closeNav();
    else openNav();
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 880) closeNav();
  });

  const navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  const sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function onScroll() {
    header.classList.toggle("is-stuck", window.scrollY > 8);
    const marker = window.scrollY + header.offsetHeight + 32;
    let current = null;
    sections.forEach(function (section) {
      if (section.offsetTop <= marker) current = section;
    });
    navLinks.forEach(function (link) {
      const active = current && link.getAttribute("href") === "#" + current.id;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-in"); });
  }

  function setPageInert(on) {
    [header, main, footer].forEach(function (el) {
      if (el && "inert" in el) el.inert = on;
    });
  }

  function addBlock(block) {
    if (block.type === "video") {
      const stage = document.createElement("div");
      stage.className = "video-stage";
      const label = document.createElement("p");
      label.className = "video-label";
      label.textContent = block.label;
      const heading = document.createElement("p");
      heading.className = "video-title";
      heading.textContent = block.heading;
      const text = document.createElement("p");
      text.textContent = block.text;
      stage.append(label, heading, text);
      readerBody.append(stage);
      return;
    }
    const paragraph = document.createElement("p");
    if (block.type === "note") paragraph.className = "reader-note";
    paragraph.textContent = block.text;
    readerBody.append(paragraph);
  }

  function openReader(id) {
    const resource = resources[id];
    if (!resource) return;
    lastFocus = document.activeElement;
    readerKicker.textContent = resource.kicker;
    readerTitle.textContent = resource.title;
    readerBody.replaceChildren();
    resource.blocks.forEach(addBlock);
    reader.hidden = false;
    document.body.classList.add("locked");
    setPageInert(true);
    readerClose.focus();
  }

  function closeReader() {
    if (reader.hidden) return;
    reader.hidden = true;
    document.body.classList.remove("locked");
    setPageInert(false);
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll("[data-open]").forEach(function (button) {
    button.addEventListener("click", function () {
      openReader(button.getAttribute("data-open"));
    });
  });

  readerClose.addEventListener("click", closeReader);
  reader.addEventListener("click", function (event) {
    if (event.target === reader) closeReader();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (!reader.hidden) closeReader();
      else if (toggle.getAttribute("aria-expanded") === "true") closeNav();
      return;
    }
    if (event.key !== "Tab" || reader.hidden) return;
    const focusable = reader.querySelectorAll("button, [href], input, select, textarea");
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.body.classList.add("ready");
})();
