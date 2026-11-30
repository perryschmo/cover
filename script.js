const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

const wizard = document.querySelector('#service-wizard');
const form = document.querySelector('#guided-form');
const selectedService = document.querySelector('#selected-service');
const serviceName = document.querySelector('#wizard-service-name');
const dynamicQuestions = document.querySelector('#dynamic-questions');
const progress = document.querySelector('#wizard-progress');
const stepCount = document.querySelector('#wizard-step-count');
const stepCaption = document.querySelector('#wizard-step-caption');
const detailsPanel = document.querySelector('#wizard-details');
const contactPanel = document.querySelector('#wizard-contact');
const reviewPanel = document.querySelector('#wizard-review');
const continueButton = document.querySelector('#to-contact');
const wizardStatus = document.querySelector('#wizard-status');

let currentStep = 1;

const questionSets = {
  'Cleaning & Maintenance': [
    {
      name: 'cover_condition',
      label: 'How is your cover doing?',
      type: 'choice',
      required: true,
      options: [
        'Looks good — due for routine service',
        'Could use a thorough cleaning',
        'Dirty, stained, or has debris buildup',
        'Not sure — I’d like it checked'
      ]
    },
    {
      name: 'cover_type',
      label: 'What kind of cover do you have?',
      type: 'choice',
      required: true,
      options: [
        'Automatic safety cover',
        'Manual cover',
        'Not sure'
      ]
    },
    {
      name: 'last_service',
      label: 'When was it last serviced?',
      type: 'choice',
      required: false,
      options: [
        'Within the last year',
        '1–2 years ago',
        'More than 2 years ago',
        'I’m not sure'
      ]
    }
  ],

  'Pool Cover Repairs': [
    {
      name: 'repair_issue',
      label: 'What seems to be happening?',
      type: 'choice',
      required: true,
      options: [
        'Cover won’t open or close',
        'Cover is moving unevenly or getting stuck',
        'Tears, holes, or fabric damage',
        'Track, rope, or hardware issue',
        'Motor or switch issue',
        'Something else / not sure'
      ]
    },
    {
      name: 'cover_operable',
      label: 'Can the cover still move?',
      type: 'choice',
      required: true,
      options: [
        'Yes, but not smoothly',
        'Only part way',
        'No, it is stuck',
        'Not applicable / not sure'
      ]
    },
    {
      name: 'repair_timing',
      label: 'How soon do you need help?',
      type: 'choice',
      required: false,
      options: [
        'As soon as possible',
        'Within the next few weeks',
        'Just looking for guidance'
      ]
    }
  ],

  'Replacement Pool Covers': [
    {
      name: 'replacement_reason',
      label: 'What has you considering a replacement?',
      type: 'choice',
      required: true,
      options: [
        'The fabric is worn or damaged',
        'The cover is aging',
        'I’m interested in upgrading',
        'I’m buying or managing a home with an existing cover',
        'Other / not sure'
      ]
    },
    {
      name: 'pool_size',
      label: 'How would you describe your pool size?',
      type: 'choice',
      required: false,
      options: [
        'Small / compact',
        'Average residential pool',
        'Large pool',
        'Custom or unusual shape',
        'Not sure'
      ]
    },
    {
      name: 'existing_system',
      label: 'Does the pool already have an automatic cover system?',
      type: 'choice',
      required: true,
      options: [
        'Yes',
        'No',
        'Not sure'
      ]
    }
  ],

  'New System Installations': [
    {
      name: 'project_stage',
      label: 'Where are you in your project?',
      type: 'choice',
      required: true,
      options: [
        'Planning a new pool',
        'Pool is under construction',
        'Existing pool — exploring options',
        'Ready to discuss installation'
      ]
    },
    {
      name: 'pool_type',
      label: 'What best describes the pool?',
      type: 'choice',
      required: true,
      options: [
        'New residential pool',
        'Existing residential pool',
        'Commercial / community pool',
        'Not sure yet'
      ]
    },
    {
      name: 'pool_shape',
      label: 'How would you describe the pool shape?',
      type: 'choice',
      required: false,
      options: [
        'Rectangle',
        'Freeform / curved',
        'Custom shape',
        'Not sure'
      ]
    }
  ],

  'Property Management Partnership': [
    {
      name: 'company_type',
      label: 'What type of properties do you manage?',
      type: 'choice',
      required: true,
      options: [
        'Single-family homes',
        'Multi-family / HOA communities',
        'Luxury or vacation properties',
        'A mix of property types'
      ]
    },
    {
      name: 'property_volume',
      label: 'About how many properties may need support?',
      type: 'choice',
      required: false,
      options: [
        '1–5',
        '6–20',
        '21–50',
        'More than 50',
        'Varies'
      ]
    },
    {
      name: 'partnership_need',
      label: 'What kind of support are you looking for?',
      type: 'choice',
      required: true,
      options: [
        'Routine maintenance',
        'Repairs and troubleshooting',
        'Ongoing service partner',
        'A combination of services'
      ]
    }
  ],

  'Pool Builder / Contractor Partnership': [
    {
      name: 'partner_role',
      label: 'Which best describes your business?',
      type: 'choice',
      required: true,
      options: [
        'Pool builder',
        'General contractor',
        'Landscape / design professional',
        'Other trade partner'
      ]
    },
    {
      name: 'project_volume',
      label: 'How often do you anticipate needing pool cover support?',
      type: 'choice',
      required: false,
      options: [
        'Occasional projects',
        'A few projects per year',
        'Monthly / ongoing',
        'Still exploring'
      ]
    },
    {
      name: 'partner_interest',
      label: 'What are you interested in?',
      type: 'choice',
      required: true,
      options: [
        'New system installation subcontracting',
        'Replacement covers',
        'Service and repair support',
        'A combination'
      ]
    }
  ]
};

function renderQuestions(service) {
  const questions = questionSets[service] || [
    {
      name: 'request_type',
      label: 'What can we help you with?',
      type: 'choice',
      required: true,
      options: [
        'Cleaning or maintenance',
        'A repair',
        'A replacement cover',
        'A new installation',
        'Business partnership',
        'Not sure yet'
      ]
    }
  ];

  dynamicQuestions.innerHTML = questions.map((q, index) => `
    <fieldset class="question-block">
      <legend>
        ${index + 1}. ${q.label}${q.required ? ' *' : ''}
      </legend>

      <div class="choice-grid">
        ${q.options.map(option => `
          <label class="choice-option">
            <input
              type="radio"
              name="${q.name}"
              value="${option.replaceAll('"', '&quot;')}"
              ${q.required ? 'required' : ''}
            >
            <span>${option}</span>
          </label>
        `).join('')}
      </div>
    </fieldset>
  `).join('');

  dynamicQuestions
    .querySelectorAll('input[type="radio"]')
    .forEach(input => input.addEventListener('change', updateContinue));

  updateContinue();
}

function updateContinue() {
  const requiredGroups = [
    ...dynamicQuestions.querySelectorAll('fieldset')
  ].filter(fs => fs.querySelector('input[required]'));

  continueButton.disabled = requiredGroups.some(
    fs => !fs.querySelector('input:checked')
  );
}

function setStep(step) {
  currentStep = step;

  wizard.dataset.step = String(step);

  detailsPanel.hidden = step !== 1;
  contactPanel.hidden = step !== 2;
  reviewPanel.hidden = step !== 3;

  progress.style.width = `${step / 3 * 100}%`;

  stepCount.textContent = `Step ${step} of 3`;

  stepCaption.textContent = [
    'A little about your request',
    'Your contact details',
    'Review your request'
  ][step - 1];

  wizardStatus.textContent = '';

  wizard.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

function selectService(service) {
  selectedService.value = service;
  serviceName.textContent = service;

  renderQuestions(service);
  setStep(1);

  document
    .querySelector('#guided-inquiry')
    .classList.add('is-active');
}

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    selectService(link.dataset.service);
  });
});

document.querySelector('#change-service').addEventListener('click', () => {
  document
    .querySelector('#services')
    .scrollIntoView({ behavior: 'smooth' });
});

continueButton.addEventListener('click', () => {
  setStep(2);
});

document.querySelector('#back-details').addEventListener('click', () => {
  setStep(1);
});

document.querySelector('#back-contact').addEventListener('click', () => {
  setStep(2);
});

document.querySelector('#to-review').addEventListener('click', () => {
  const requiredContact = [
    ...contactPanel.querySelectorAll('[required]')
  ];

  const invalid = requiredContact.find(el => !el.checkValidity());

  if (invalid) {
    invalid.reportValidity();
    return;
  }

  const summary = [];

  summary.push(['Service', selectedService.value]);

  dynamicQuestions.querySelectorAll('fieldset').forEach(fs => {
    const legend = fs.querySelector('legend')
      ?.textContent
      .replace(/^\d+\.\s*/, '')
      .replace(' *', '');

    const chosen = fs.querySelector('input:checked');

    if (chosen) {
      summary.push([legend, chosen.value]);
    }
  });

  summary.push(['Name', form.elements.name.value]);
  summary.push(['Phone', form.elements.phone.value]);
  summary.push(['Email', form.elements.email.value]);
  summary.push(['Pool city / ZIP', form.elements.location.value]);

  document.querySelector('#review-summary').innerHTML =
    summary.map(([label, value]) => `
      <div>
        <span>${label}</span>
        <b>${String(value).replace(/[&<>"']/g, c => ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[c]))}</b>
      </div>
    `).join('');

  setStep(3);
});

/*
  PRODUCTION INTEGRATION REQUIRED:

  The guided form posts to /api/inquiries.

  Build the endpoint to:

  1. Validate submissions.
  2. Rate-limit submissions.
  3. Securely deliver inquiries to info@cover-care.com
     or the agreed CRM.
  4. Apply California-only access restrictions at the
     hosting edge to pages, this endpoint and future
     scheduling/booking routes.

  Do not treat browser-side checks as a geographic
  access-control boundary.
*/
