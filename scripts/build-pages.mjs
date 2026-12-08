/**
 * build-pages.mjs — The Manushy Works
 * Generates the shared header / contact column / "Side A" ending / footer
 * on every page and writes the six HTML files into docs/.
 *
 * Usage:  node scripts/build-pages.mjs
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DOCS = join(__dirname, "..", "docs");

const PHONE_DISPLAY = "+91 98997 89506";
const PHONE_TEL = "tel:+919899789506";
const WHATSAPP = "https://wa.me/919899789506";
const YEAR = new Date().getFullYear();

const PAGES = [
  { file: "index.html", label: "Home" },
  { file: "shop.html", label: "Shop" },
  { file: "projects.html", label: "Projects" },
  { file: "pricing.html", label: "Pricing" },
  { file: "reviews.html", label: "Reviews" },
  { file: "faq.html", label: "FAQ" },
];

/* ---------- tiny helpers ---------- */

const svg = (paths, extra = "") =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra ? " " + extra : ""}>${paths}</svg>`;

const ICONS = {
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>'),
  chat: svg('<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.6-4.9A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>'),
  pin: svg('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  sparkle: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/>'),
};

const img = (src, alt, loading = "lazy") =>
  `<img src="images/${src}" alt="${alt}" loading="${loading}" decoding="async">`;

/* ---------- shared chrome ---------- */

function header(current) {
  const links = PAGES.map((p) => {
    const active = p.file === current ? ' aria-current="page"' : "";
    return `          <a href="${p.file}"${active}>${p.label}</a>`;
  }).join("\n");

  return `    <header class="site-header">
      <div class="wrap">
        <nav class="nav-pill" aria-label="Main">
          <a class="brand" href="index.html">The <span>Manushy</span> Works</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
            <span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>
            Menu
          </button>
          <div class="nav" id="primary-nav" data-open="false">
${links}
            <a class="btn btn--wisteria" href="${PHONE_TEL}">${ICONS.phone}Call us</a>
          </div>
        </nav>
      </div>
    </header>`;
}

function contactColumn() {
  return `        <aside class="contact-col reveal" aria-label="Contact us">
          <div class="contact-col__media">
            ${img("pink-phone.jpg", "A pink rotary telephone on a lilac background")}
            <span class="sticker">Ring ring!</span>
          </div>
          <div class="contact-col__body">
            <h2>Just give us a ring.</h2>
            <p>Orders, prices, what’s in stock or a deadline that’s way too close — ask us directly.</p>
            <a class="btn btn--wisteria" href="${PHONE_TEL}">${ICONS.phone}${PHONE_DISPLAY}</a>
            <a class="btn btn--mint" href="${WHATSAPP}" target="_blank" rel="noopener">${ICONS.chat}WhatsApp us</a>
            <address>
              ${ICONS.pin}
              <span>Dwarka Sector 6, New Delhi</span>
            </address>
          </div>
        </aside>`;
}

function sideA() {
  return `      <section class="side-a reveal" aria-labelledby="side-a-title">
        <div class="side-a__text">
          <span class="tag">That’s the end of side A</span>
          <h2 id="side-a-title">Now it’s your turn to talk.</h2>
          <p>Tell us who it’s for, or what’s due — we’ll handle the rest (and the glitter).</p>
          <div class="btn-row">
            <a class="btn btn--ink" href="${PHONE_TEL}">${ICONS.phone}Call ${PHONE_DISPLAY}</a>
            <a class="btn btn--mint" href="${WHATSAPP}" target="_blank" rel="noopener">${ICONS.chat}WhatsApp</a>
          </div>
        </div>
        <div class="side-a__media">
          ${img("smile-headphones.jpg", "A pink cassette tape wearing headphones, smiling")}
          <div class="on-air">
            <span class="on-air__label">On air</span>
            <div class="on-air__number" data-typewriter="${PHONE_DISPLAY}"><span class="typing-cursor" aria-hidden="true"></span></div>
          </div>
        </div>
      </section>`;
}

function footer() {
  return `    <footer class="site-footer">
      <div class="wrap">
        <a class="brand" href="index.html">The <span>Manushy</span> Works</a>
        <p>Stationery, gifts & custom projects · Dwarka Sec 6, New Delhi</p>
        <p>© ${YEAR} The Manushy Works</p>
      </div>
    </footer>`;
}

function splash() {
  return `    <div class="splash" id="splash" role="presentation">
      <div class="splash__inner">
        <p class="splash__hey">Hey!</p>
        <p class="splash__line">
          <span class="w">Looking</span> <span class="w">for</span> <span class="w">something</span> <span class="w">for</span> <span class="w">a</span> <span class="w">loved</span> <span class="w">one…</span><br>
          <span class="w">or</span> <span class="w"><span class="hl hl--mint">totally forgotten</span></span> <span class="w">an</span> <span class="w">important</span> <span class="w">project?</span>
        </p>
        <div class="dots" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
      </div>
    </div>`;
}

function shell(mainContent) {
  return `    <main class="main" id="main">
      <div class="wrap">
        <div class="shell">
          <div class="main__col">
${mainContent}
          </div>
${contactColumn()}
${sideA()}
        </div>
      </div>
    </main>`;
}

function page({ file, title, description, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
  <script>document.documentElement.classList.add("js");</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
${splash()}
${header(file)}
${shell(body)}
${footer()}
  <script src="script.js"></script>
</body>
</html>
`;
}

/* ---------- page bodies ---------- */

const home = `
          <section class="hero reveal" aria-labelledby="home-title">
            <div class="hero__corner" aria-hidden="true"></div>
            <span class="tag">A stationery & gift shop · Dwarka Sec 6</span>
            <h1 id="home-title">We keep your <span class="hl hl--mint">quick buys</span>. We also make your <span class="hl hl--lilac">thoughtful</span> (or totally <span class="hl hl--blue">forgotten</span>) projects.</h1>
            <p class="hero__note">Stationery, gifts and handmade things in Dwarka Sector 6 — plus custom project files, holiday homework and greeting cards made right here, by hand, in designs your teacher has definitely never seen before.</p>
            <div class="btn-row">
              <a class="btn btn--mint" href="shop.html">Visit the shop</a>
              <a class="btn btn--wisteria" href="projects.html">See custom projects</a>
            </div>
          </section>

          <div class="polaroid-row reveal">
            <span class="sticker">Deadline saved!</span>
            <figure class="polaroid">
              ${img("teachers-day-floral-card.jpeg", "Hand-painted Happy Teacher's Day card with yellow, blue, lilac and pink flowers")}
              <figcaption>Hand-painted cards</figcaption>
            </figure>
            <figure class="polaroid">
              ${img("rhinestone-envelopes-tray.jpeg", "A tray of decorative envelopes in pink, gold, blue and copper with string ties")}
              <figcaption>Rhinestone envelopes</figcaption>
            </figure>
            <figure class="polaroid">
              ${img("mass-media-cover.jpeg", "A Mass Media project cover made with torn purple paper, a stack of books and a butterfly")}
              <figcaption>Project covers</figcaption>
            </figure>
          </div>

          <div class="marquee" aria-hidden="true">
            <div class="marquee__track">
              <span>Project files</span><span>Summer holiday homework</span><span>Lab manuals</span><span>Handmade greeting cards</span><span>Rhinestone envelopes</span><span>Decorative paper crafts</span>
              <span>Project files</span><span>Summer holiday homework</span><span>Lab manuals</span><span>Handmade greeting cards</span><span>Rhinestone envelopes</span><span>Decorative paper crafts</span>
            </div>
          </div>

          <section class="section" aria-labelledby="glance-title">
            <div class="section__head reveal">
              <h2 id="glance-title">The good stuff, at a glance.</h2>
              <span class="sticker sticker--sooth">Good to know</span>
            </div>
            <div class="grid grid--3">
              <div class="card card--mint reveal">
                <p class="big">~3 days</p>
                <h3>Projects start here</h3>
                <p>A customised project file usually takes at least about 3 days, depending on the work.</p>
              </div>
              <div class="card card--sooth reveal">
                <p class="big">100%</p>
                <h3>Customised everything</h3>
                <p>Your theme, your colours, your reference pictures. Pages, covers and decoration are all made to your requirements.</p>
              </div>
              <div class="card card--wisteria reveal">
                <p class="big">Bulk & urgent</p>
                <h3>Orders discussed</h3>
                <p>Need a whole class set or needed it yesterday? Both can be discussed — shipping is charged extra.</p>
              </div>
            </div>
          </section>

          <section class="section" aria-labelledby="doors-title">
            <div class="section__head reveal">
              <h2 id="doors-title">What are you here for today?</h2>
            </div>
            <div class="grid grid--3">
              <a class="door reveal" href="shop.html">
                <div class="door__media">${img("teachers-day-strip-cards.jpeg", "A table full of colourful folded Teacher's Day cards with names")}</div>
                <div class="door__body">
                  <h3>Little handmade things</h3>
                  <p>Cards, envelopes and paper crafts you can pick up in the shop.</p>
                  <span class="door__go">Shop →</span>
                </div>
              </a>
              <a class="door reveal" href="projects.html">
                <div class="door__media">${img("subject-files-trio.jpeg", "Three bound project files: English, Economics and Mass Media")}</div>
                <div class="door__body">
                  <h3>Custom project files</h3>
                  <p>Homework files, school projects and lab manuals, decorated to impress.</p>
                  <span class="door__go">Projects →</span>
                </div>
              </a>
              <a class="door reveal" href="shop.html">
                <div class="door__media">${img("rhinestone-envelopes-collage.jpeg", "Eight rhinestone-decorated envelopes including Om and Ganesha designs")}</div>
                <div class="door__body">
                  <h3>Rhinestone envelopes</h3>
                  <p>Wedding-ready envelopes with rhinestones — great gifts for special occasions.</p>
                  <span class="door__go">Envelopes →</span>
                </div>
              </a>
            </div>
          </section>`;

const shop = `
          <section class="hero reveal" aria-labelledby="shop-title">
            <div class="hero__corner" aria-hidden="true"></div>
            <span class="tag">Shop · handmade in-house</span>
            <h1 id="shop-title">Little handmade things for <span class="hl hl--lilac">big moments</span>.</h1>
            <p class="hero__note">Drop by the shop to pick up the handmade items we have ready, or tell us what you need and we’ll make it customised for you.</p>
            <div class="btn-row">
              <a class="btn btn--wisteria" href="${PHONE_TEL}">${ICONS.phone}${PHONE_DISPLAY}</a>
              <a class="btn btn--mint" href="${WHATSAPP}" target="_blank" rel="noopener">${ICONS.chat}WhatsApp us</a>
            </div>
          </section>

          <section class="section" aria-labelledby="shop-grid-title">
            <div class="section__head reveal">
              <h2 id="shop-grid-title">On the shelves right now.</h2>
              <span class="sticker">Made by hand</span>
            </div>
            <div class="grid grid--2">
              <article class="door reveal">
                <div class="door__media">${img("teachers-day-strip-cards.jpeg", "A table full of colourful folded Teacher's Day cards with names")}</div>
                <div class="door__body">
                  <h3>Handmade greeting cards</h3>
                  <p>Painted, folded and decorated one at a time — for teachers, friends, family and anyone who deserves a proper card.</p>
                </div>
              </article>
              <article class="door reveal">
                <div class="door__media">${img("rhinestone-envelopes-collage.jpeg", "Eight rhinestone-decorated envelopes including Om and Ganesha designs")}</div>
                <div class="door__body">
                  <h3>Rhinestone envelopes</h3>
                  <p>Decorated paper envelopes with rhinestones — Om and Ganesha designs included. Wonderful for weddings and special occasions.</p>
                </div>
              </article>
              <article class="door reveal">
                <div class="door__media">${img("rhinestone-envelopes-tray.jpeg", "A tray of decorative envelopes in pink, gold, blue and copper with string ties")}</div>
                <div class="door__body">
                  <h3>Envelope sets</h3>
                  <p>Pink, gold, blue, copper — with proper string ties. Sets for gifting, shagun, invitations and celebrations.</p>
                </div>
              </article>
              <article class="door reveal">
                <div class="door__media">${img("teachers-day-floral-card.jpeg", "Hand-painted Happy Teacher's Day card with yellow, blue, lilac and pink flowers")}</div>
                <div class="door__body">
                  <h3>Personalised cards & crafts</h3>
                  <p>Decorative paper crafts and personalised cards for birthdays, farewells, weddings and totally forgotten occasions.</p>
                </div>
              </article>
            </div>

            <div class="note reveal">
              ${ICONS.sparkle}
              <span>Note: greeting cards and customised envelopes are generally sold as a set, not individually.</span>
            </div>
          </section>`;

const projects = `
          <section class="hero reveal" aria-labelledby="projects-title">
            <div class="hero__corner" aria-hidden="true"></div>
            <span class="tag">Custom projects · made to submit</span>
            <h1 id="projects-title">Project files that make teachers <span class="hl hl--mint">stop and look twice</span>.</h1>
            <p class="hero__note">Bring us a topic and a deadline. We’ll turn it into a file with real craft — torn-paper covers, mandalas, collages and decoration that actually matches your subject.</p>
            <div class="btn-row">
              <a class="btn btn--wisteria" href="${PHONE_TEL}">${ICONS.phone}Start your project</a>
              <a class="btn btn--mint" href="${WHATSAPP}" target="_blank" rel="noopener">${ICONS.chat}WhatsApp your topic</a>
            </div>
          </section>

          <section class="section" aria-labelledby="make-title">
            <div class="section__head reveal">
              <h2 id="make-title">What we make.</h2>
              <span class="sticker sticker--wisteria">Deadline saved!</span>
            </div>
            <div class="grid grid--3">
              <div class="card card--mint reveal">
                <h3>Summer holiday homework files</h3>
                <p>The whole holiday’s work, bound and decorated so it looks like you spent the break on it.</p>
              </div>
              <div class="card card--sooth reveal">
                <h3>School project files</h3>
                <p>Subject covers, inner pages, essays, posters and collages — laid out properly and decorated to your theme.</p>
              </div>
              <div class="card card--wisteria reveal">
                <h3>Lab manuals</h3>
                <p>Neat, practical and easy to follow — with just enough decoration to make it yours.</p>
              </div>
            </div>
          </section>

          <section class="section" aria-labelledby="gallery-title">
            <div class="section__head reveal">
              <h2 id="gallery-title">Straight from our table.</h2>
            </div>
            <div class="gallery">
              <figure class="shot reveal">
                ${img("mass-media-cover.jpeg", "A Mass Media project cover made with torn purple paper, a stack of books and a butterfly")}
                <figcaption>Mass Media cover — torn paper, books & a butterfly</figcaption>
              </figure>
              <figure class="shot reveal">
                ${img("subject-files-trio.jpeg", "Three bound project files: English, Economics and Mass Media")}
                <figcaption>Three bound files: English, Economics, Mass Media</figcaption>
              </figure>
              <figure class="shot reveal">
                ${img("third-level-project.jpeg", "Pages of The Third Level English project showing an essay, poster and collage")}
                <figcaption>“The Third Level” — essay, poster, collage</figcaption>
              </figure>
              <figure class="shot reveal">
                ${img("english-cover.jpeg", "An English project cover with a mandala and torn newspaper")}
                <figcaption>English cover — mandala & torn newspaper</figcaption>
              </figure>
            </div>
          </section>

          <section class="section" aria-labelledby="steps-title">
            <div class="section__head reveal">
              <h2 id="steps-title">Three steps, zero panic.</h2>
              <span class="sticker sticker--sooth">Easy</span>
            </div>
            <div class="steps">
              <div class="step reveal">
                <h3>Tell us the topic</h3>
                <p>Call or WhatsApp with your topic and your deadline. We’ll tell you straight away what’s possible.</p>
              </div>
              <div class="step reveal">
                <h3>Pick your look</h3>
                <p>Choose a theme, colours and how decorated you want it — simple and elegant, or full sparkle.</p>
              </div>
              <div class="step reveal">
                <h3>Collect or get it shipped</h3>
                <p>Ready in about 3 days or more, depending on the work. Shipping is charged extra.</p>
              </div>
            </div>
          </section>`;

const pricing = `
          <section class="hero reveal" aria-labelledby="pricing-title">
            <div class="hero__corner" aria-hidden="true"></div>
            <span class="tag">Pricing</span>
            <h1 id="pricing-title">Honest prices, depending on <span class="hl hl--mint">pages & decoration.</span></h1>
            <p class="hero__note">The pricing depends on the number of pages, level of decoration, and the customer’s requirements.</p>
          </section>

          <section class="section" aria-labelledby="files-price-title">
            <div class="price-block price-block--mint reveal">
              <span class="sticker sticker--frosting">No surprises</span>
              <h2 id="files-price-title">Customised project files</h2>
              <ul class="price-list">
                <li><span>20-page fully decorated project file</span> <span class="amount">₹1,000–₹1,200 approximately</span></li>
                <li><span>30–40-page fully decorated project file</span> <span class="amount">Around ₹1,500</span></li>
                <li><span>30–40-page semi-decorated project file</span> <span class="amount">₹1,000–₹1,200</span></li>
                <li><span>20-page minimally decorated project file</span> <span class="amount">Around ₹800–₹900</span></li>
              </ul>
              <p class="note">${ICONS.sparkle}<span>The final price may vary depending on the design, materials, and customisation requested.</span></p>
            </div>

            <div class="price-block price-block--sooth reveal">
              <h2>Envelopes & greeting cards</h2>
              <p>Customised paper envelopes, including rhinestone-decorated envelopes, are available at approximately <strong>₹30 per envelope</strong>. Bulk orders can be priced accordingly, depending on the quantity and design requirements.</p>
              <p>Greeting cards are also available in different designs and packaging options, with prices depending on the customisation and quantity ordered.</p>
            </div>

            <div class="note reveal">
              ${ICONS.sparkle}
              <span>Shipping fees are charged extra. A customised project takes at least about 3 days, depending on the work.</span>
            </div>
          </section>`;

const reviews = `
          <section class="hero reveal" aria-labelledby="reviews-title">
            <div class="hero__corner" aria-hidden="true"></div>
            <span class="tag">Reviews</span>
            <h1 id="reviews-title">Straight from our customers’ <span class="hl hl--lilac">chats</span>.</h1>
            <p class="hero__note">Real screenshots, exactly as they came in. We didn’t edit a word.</p>
          </section>

          <section class="section" aria-label="Customer review screenshots">
            <figure class="review reveal">
              ${img("review-english.jpeg", "Screenshot of a customer's chat reviewing an English project file")}
              <figcaption class="review__caption">Myyy goddd
How beautiful ❤️ it is
So nice so nice
Excellent work</figcaption>
            </figure>
            <figure class="review reveal">
              ${img("review-mass-media.jpeg", "Screenshot of a customer's chat reviewing a Mass Media project file")}
              <figcaption class="review__caption">Awesomeee 😎
Nice
I think crafting is so beautiful here 😊✨</figcaption>
            </figure>
            <figure class="review reveal">
              ${img("review-video.jpeg", "Screenshot of a customer's chat reacting to a video of a finished project")}
              <figcaption class="review__caption">No wordsss so beautiful 😭🙏
Even I could not have such ideas
Too good
Mtlb sachme ngl tooo good</figcaption>
            </figure>
          </section>`;

const faq = `
          <section class="hero reveal" aria-labelledby="faq-title">
            <div class="hero__corner" aria-hidden="true"></div>
            <span class="tag">FAQ</span>
            <h1 id="faq-title">Everything you were about to <span class="hl hl--blue">WhatsApp us</span> about.</h1>
            <p class="hero__note">Quick answers about time, customisation, sets, bulk orders and pricing.</p>
          </section>

          <section class="section" aria-label="Frequently asked questions">
            <div class="faq-list reveal">
              <div class="faq-item">
                <h2 class="sr-only">How many days does it take to make a project file?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a1">
                  How many days does it take to make a project file?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a1">Usually 3–4 days to a week, depending on the level of decoration and customisation.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">Can I customise the pages according to my requirements?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a2">
                  Can I customise the pages according to my requirements?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a2">Yes! We offer customised pages, colours and designs based on the customer’s preferences.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">Do you make only heavily decorated files or simple ones too?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a3">
                  Do you make only heavily decorated files or simple ones too?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a3">We make both! From simple and elegant to heavily decorated files. The price varies according to the design and effort involved.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">Are greeting cards and envelopes available separately?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a4">
                  Are greeting cards and envelopes available separately?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a4">Greeting cards and customised envelopes are generally provided as a set, not individually.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">Can I choose my own theme or design?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a5">
                  Can I choose my own theme or design?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a5">Absolutely! You can share your preferred theme, colour combination or reference pictures.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">Do you take bulk orders?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a6">
                  Do you take bulk orders?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a6">Yes, bulk orders can be accommodated with prior notice.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">Can I place an urgent order?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a7">
                  Can I place an urgent order?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a7">Yes, depending on the workload and time available. Urgent orders can be discussed beforehand.</p>
              </div>
              <div class="faq-item">
                <h2 class="sr-only">How is the price decided?</h2>
                <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a8">
                  How is the price decided?
                  <span class="chev" aria-hidden="true">+</span>
                </button>
                <p class="faq-a" id="faq-a8">Pricing depends on the materials, size, decoration, design complexity and level of customisation.</p>
              </div>
            </div>

            <div class="note reveal">
              ${ICONS.sparkle}
              <span>Shipping fees are charged extra, and a customised project takes at least about 3 days, depending on the work.</span>
            </div>
          </section>`;

/* ---------- build ---------- */

const bodies = { "index.html": home, "shop.html": shop, "projects.html": projects, "pricing.html": pricing, "reviews.html": reviews, "faq.html": faq };

const meta = {
  "index.html": {
    title: "The Manushy Works — Stationery, gifts & custom projects · Dwarka Sec 6",
    description:
      "The Manushy Works is a stationery and gift shop in Dwarka Sector 6, New Delhi. Handmade greeting cards, rhinestone envelopes and custom project files, holiday homework and lab manuals.",
  },
  "shop.html": {
    title: "Shop — Handmade cards, rhinestone envelopes & crafts | The Manushy Works",
    description:
      "Handmade greeting cards, rhinestone-decorated envelopes, envelope sets and personalised paper crafts at The Manushy Works, Dwarka Sec 6, New Delhi.",
  },
  "projects.html": {
    title: "Custom project files, holiday homework & lab manuals | The Manushy Works",
    description:
      "Customised summer holiday homework files, school project files and lab manuals with creative covers and decoration. Ready in about 3 days or more.",
  },
  "pricing.html": {
    title: "Pricing — Honest prices for project files & envelopes | The Manushy Works",
    description:
      "Clear, honest pricing for customised project files, rhinestone envelopes and greeting cards at The Manushy Works, Dwarka Sec 6, New Delhi.",
  },
  "reviews.html": {
    title: "Reviews — Straight from our customers' chats | The Manushy Works",
    description: "Real customer chat screenshots reviewing project files and crafts made by The Manushy Works.",
  },
  "faq.html": {
    title: "FAQ — Timelines, customisation, bulk & urgent orders | The Manushy Works",
    description: "Answers about project timelines, customisation options, card and envelope sets, bulk orders, urgent orders and pricing.",
  },
};

mkdirSync(DOCS, { recursive: true });

for (const p of PAGES) {
  const html = page({
    file: p.file,
    title: meta[p.file].title,
    description: meta[p.file].description,
    body: bodies[p.file],
  });
  writeFileSync(join(DOCS, p.file), html, "utf8");
  console.log("wrote docs/" + p.file);
}

writeFileSync(join(DOCS, ".nojekyll"), "", "utf8");
console.log("wrote docs/.nojekyll");
