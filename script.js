
// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  })
);

document.getElementById('year').textContent =
  new Date().getFullYear();

// Load content published through Decap CMS
async function loadWebsiteContent() {
  try {
    const response = await fetch('/content/site.yml');

    if (!response.ok) throw new Error('Content not found');

    const yamlText = await response.text();
    const content = jsyaml.load(yamlText);

    if (content.hero_heading) {
      document.querySelector('.hero h1').textContent =
        content.hero_heading;
    }

    if (content.hero_text) {
      document.querySelector('.hero-copy').textContent =
        content.hero_text;
    }

    if (content.about_text) {
      document.querySelector('.intro-grid .lead').textContent =
        content.about_text;
    }


    // Update service titles and descriptions from the CMS
    if (content.services?.length) {
      const cards = document.querySelectorAll('.service-card');

      content.services.forEach((service, index) => {
        const card = cards[index];
        if (!card) return;

        const heading = card.querySelector('h3');
        const description = card.querySelector('p');

        if (heading) {
          heading.textContent = service.title || '';
        }

        if (description) {
          description.textContent = service.description || '';
        }
      });
    }


    // Display photos from the CMS gallery
    if (content.gallery?.length) {
      const gallery = document.getElementById('website-gallery');

      if (gallery) {
        gallery.innerHTML = '';

        content.gallery.forEach(item => {
          if (!item.image) return;

          const card = document.createElement('div');
          card.className = 'gallery-item';

          const img = document.createElement('img');
          img.src = item.image;
          img.alt = item.caption || 'HM Global Logistics';

          card.appendChild(img);

          if (item.caption) {
            const caption = document.createElement('p');
            caption.textContent = item.caption;
            card.appendChild(caption);
          }

          gallery.appendChild(card);
        });
      }
    }

    if (content.hero_image) {
      document.querySelector('.hero').style.backgroundImage =
        `url("${content.hero_image}")`;
    }

    if (content.email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.href = `mailto:${content.email}`;
        link.textContent = content.email;
      });
    }

    if (content.phone) {
      const phoneLink = `tel:${content.phone.replace(/\s/g, '')}`;

      document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.href = phoneLink;
        link.textContent = content.phone;
      });
    }

  } catch (error) {
    console.log('Website content could not be loaded:', error);
  }
}

loadWebsiteContent();

// Existing quote form — preserved
const form = document.getElementById('quote-form');
const status = document.getElementById('form-status');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  const originalText = button.innerHTML;

  button.disabled = true;
  button.textContent = 'Sending…';
  status.textContent = '';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (response.ok) {
      status.textContent =
        'Thank you — your quote request has been sent. Our team will be in touch.';
      form.reset();
    } else {
      status.textContent =
        'Sorry, we could not send your request. Please email operations@hmgloballogistics.co.uk or call 07476 802339.';
    }
  } catch {
    status.textContent =
      'There was a connection problem. Please email operations@hmgloballogistics.co.uk or call 07476 802339.';
  } finally {
    button.disabled = false;
    button.innerHTML = originalText;
  }
});

