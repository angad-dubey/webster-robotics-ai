const programs = {
  explorers: {
    description: 'For first-time tinkerers. Playful projects that turn “how does it work?” into “I made it work!”',
    projects: [
      { label: 'A LITTLE SPARK', category: 'ELECTRONICS & DISCOVERY', title: 'Make a lightbulb moment.', description: 'Connect a simple circuit and discover the magic of making an LED glow.', skill: 'Curiosity meets circuits' },
      { label: 'HELLO, LITTLE ROBOT', category: 'BUILDING & ROBOTICS', title: 'Meet your first robot.', description: 'Build a friendly little rover and explore what makes wheels turn.', skill: 'Little builders, big smiles' },
      { label: 'IDEAS INTO ACTION', category: 'CODING & CREATIVITY', title: 'Code a little adventure.', description: "Snap together visual coding blocks to bring a character's story to life.", skill: 'Think it. Code it. Try it.' },
    ],
  },
  makers: {
    description: 'For growing problem-solvers. Connect ideas, experiment with sensors, and build things that respond.',
    projects: [
      { label: 'SENSE SOMETHING NEW', category: 'SENSORS & ELECTRONICS', title: 'A light that thinks.', description: 'Use a light sensor to make a night lamp that switches on when the room gets dark.', skill: 'Sense it. Solve it.' },
      { label: 'READY, SET, ROVER', category: 'ROBOTICS & LOGIC', title: 'Find a way around.', description: 'Build an obstacle-detecting rover and help it navigate a classroom challenge.', skill: 'A new route to discovery' },
      { label: 'A PLAYFUL CHALLENGE', category: 'CODING & GAME DESIGN', title: 'Make your own game.', description: 'Combine loops, conditions, and a little imagination to create a playable game.', skill: 'Level up your logic' },
    ],
  },
  innovators: {
    description: 'For tomorrow’s inventors. Turn real-world problems into thoughtful prototypes, with code and creativity.',
    projects: [
      { label: 'GROW A BIG IDEA', category: 'SMART SYSTEMS & SENSORS', title: 'Help a plant thrive.', description: 'Prototype a soil-moisture monitor and use sensor readings to decide when to water.', skill: 'Real problems. Clever ideas.' },
      { label: 'FOLLOW YOUR CURIOSITY', category: 'PROGRAMMABLE ROBOTICS', title: 'A robot with direction.', description: 'Program a line-following robot, then test and refine how it handles each turn.', skill: 'Build. Test. Make it better.' },
      { label: 'MEET MACHINE LEARNING', category: 'INTRODUCTORY AI & CODING', title: 'Teach a computer to see.', description: 'Explore image classification with everyday objects and discover why training data matters.', skill: 'Understand the ideas behind AI' },
    ],
  },
};

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

function closeMenu() {
  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('is-open', !isOpen);
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
});

navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 981px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

const tabs = [...document.querySelectorAll('[data-program]')];
const panel = document.querySelector('#program-panel');
const projectCards = [...document.querySelectorAll('.project-card')];

function selectProgram(tab) {
  const program = programs[tab.dataset.program];
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#program-description').textContent = program.description;
  projectCards.forEach((card, index) => {
    const project = program.projects[index];
    card.querySelector('.project-label').textContent = project.label;
    card.querySelector('.project-category').textContent = project.category;
    card.querySelector('h3').textContent = project.title;
    card.querySelector('.project-copy > p').textContent = project.description;
    card.querySelector('.skill-tag').textContent = project.skill;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectProgram(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    selectProgram(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

const planner = document.querySelector('#lab-planner');
const plannerForm = document.querySelector('#planner-form');
const formView = document.querySelector('#planner-form-view');
const successView = document.querySelector('#planner-success');
let plannerTrigger;

function showPlannerForm() {
  formView.hidden = false;
  successView.hidden = true;
  planner.setAttribute('aria-labelledby', 'planner-title');
  planner.setAttribute('aria-describedby', 'planner-intro');
  planner.scrollTop = 0;
}

document.querySelectorAll('[data-open-planner]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    plannerTrigger = trigger;
    closeMenu();
    showPlannerForm();
    planner.showModal();
    document.body.classList.add('dialog-open');
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => planner.close());
planner.addEventListener('click', (event) => {
  if (event.target !== planner) return;
  const bounds = planner.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    planner.close();
  }
});
planner.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  plannerTrigger?.focus();
});
document.querySelector('#plan-another').addEventListener('click', () => {
  plannerForm.reset();
  showPlannerForm();
  plannerForm.elements.namedItem('school').focus();
});

plannerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const schoolInput = plannerForm.elements.namedItem('school');
  const school = schoolInput.value.trim();
  schoolInput.setCustomValidity(school ? '' : 'Please enter your school’s name.');
  if (!plannerForm.reportValidity()) return;

  const values = new FormData(plannerForm);
  const brief = [
    'WEBSTER ROBOTICS & AI',
    'Your school robotics lab brief',
    '=============================',
    '',
    `School: ${school}`,
    `Classes: ${values.get('classes')}`,
    `Students per session: ${values.get('students')}`,
    `Available space: ${values.get('space')}`,
    '',
    'OUR BIG LITTLE IDEAS',
    values.get('goals').trim() || 'To explore together with the school team.',
    '',
    'DISCUSSION CHECKLIST',
    '- Available room size and layout',
    '- Preferred budget and setup timeline',
    '- Age-appropriate equipment and safe storage',
    '- Teacher training and ongoing support',
    '- Project schedule and learning goals',
    '',
    'This is a planning brief, not a quotation or submitted enquiry.',
    'No information has been stored or sent by the website.',
    '',
    'Small sparks. Lifelong learners.',
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a');
  const schoolSlug = school.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'school';
  download.href = url;
  download.download = `${schoolSlug}-robotics-lab-brief.txt`;
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  formView.hidden = true;
  successView.hidden = false;
  successView.querySelector('h2').id = 'planner-success-title';
  planner.setAttribute('aria-labelledby', 'planner-success-title');
  planner.setAttribute('aria-describedby', 'planner-status');
  document.querySelector('#planner-status').textContent = `Your lab brief for ${school} is ready. Check your browser's downloads to find it.`;
  planner.scrollTop = 0;
  document.querySelector('#plan-another').focus();
});
plannerForm.elements.namedItem('school').addEventListener('input', (event) => event.target.setCustomValidity(''));

document.querySelector('#year').textContent = new Date().getFullYear();
