// ────────────────────────────────────────────────────────────
// JOB DATA
// Sourced from official Monolith forums: EMS Guide, New Player Guide,
// Job Board thread, Patch Update changelogs, and community guides.
// ────────────────────────────────────────────────────────────
const JOBS = [

  // ═══ EMERGENCY MEDICAL SERVICES ═══
  {
    cat: 'EMS',
    icon: '🏥',
    title: 'Medic Intern',
    org: 'Monolith Emergency Medical Services',
    salary: '$950',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Medic',
    desc: 'Entry-level EMS position. Responds to 911 calls, heals injured citizens with a first aid kit, and assists Paramedics. Cannot drive ambulances but may use all equipment inside them.',
    how: 'Visit the EMS Recruiter NPC found at any hospital. Requires Player Level 1 and Medic Level 1. Gain medic XP by healing players or completing EMS missions.',
  },
  {
    cat: 'EMS',
    icon: '🚑',
    title: 'Paramedic',
    org: 'Monolith Emergency Medical Services',
    salary: '$1,950',
    playerLvl: 5,
    empLvl: 10,
    empSkill: 'Medic',
    desc: 'Can spawn their own ambulance, respond to 911 calls independently, perform surgery to revive downed players, and train Medic Interns. Backbone of EMS operations.',
    how: 'Reach Player Level 5 and Medic Level 10 (gained via healing, reviving, and completing missions). Apply at any EMS Recruiter NPC at a hospital.',
  },
  {
    cat: 'EMS',
    icon: '🩺',
    title: 'EMS Director',
    org: 'Monolith Emergency Medical Services',
    salary: '$2,950',
    playerLvl: 25,
    empLvl: 50,
    empSkill: 'Medic',
    desc: 'Highest EMS rank. Oversees all EMS employees, can act as 911 dispatcher, spawns ambulances, accesses police radio for coordination, and can demote employees for cause.',
    how: 'Reach Player Level 25 and Medic Level 50. Apply at the EMS Recruiter NPC. This is a leadership role — requires demonstrated dedication to EMS duties.',
  },

  // ═══ POLICE DEPARTMENT ═══
  {
    cat: 'Government',
    icon: '👮',
    title: 'Police Cadet',
    org: 'Monoford Police Department',
    salary: '$950',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Police',
    desc: 'Entry-level officer. Handles parking violations via ticketing and vehicle towing. Rides along with Officers on patrol. Issued a lawbook in recent patches.',
    how: 'Visit the Police Department Job NPC. Player Level 1 minimum. This is the starting rank for all police careers — focus on patrol ride-alongs and basic law enforcement.',
  },
  {
    cat: 'Government',
    icon: '🚔',
    title: 'Police Officer',
    org: 'Monoford Police Department',
    salary: '$1,450',
    playerLvl: 5,
    empLvl: 10,
    empSkill: 'Police',
    desc: 'Backbone of the MPD. Goes on patrol, answers 911 calls, resolves conflicts, writes tickets, conducts traffic stops, and escorts Cadets. Has access to standard-issue firearms and vehicles.',
    how: 'Reach Player Level 5 and Police Employment Level 10. Apply at the Police Department Job NPC. Gain police XP by patrolling, issuing tickets, and responding to calls.',
  },
  {
    cat: 'Government',
    icon: '🕵️',
    title: 'Detective',
    org: 'Monoford Police Department',
    salary: '$1,750',
    playerLvl: 10,
    empLvl: 20,
    empSkill: 'Police',
    desc: 'Plainclothes officer who investigates crimes. Carries a handgun and operates undercover. Can gather evidence and conduct investigations that uniformed officers cannot.',
    how: 'Reach Player Level 10 and Police Level 20. Apply at the Police Department Job NPC. Detective is one of the most immersive roles — active RP is highly encouraged.',
  },
  {
    cat: 'Government',
    icon: '⭐',
    title: 'Police Sergeant',
    org: 'Monoford Police Department',
    salary: '$2,100',
    playerLvl: 15,
    empLvl: 30,
    empSkill: 'Police',
    desc: 'Supervises patrol officers, coordinates responses, issues orders in the field. Has greater authority and more gear than Officers.',
    how: 'Reach Player Level 15 and Police Level 30. Apply at the Police Department Job NPC.',
  },
  {
    cat: 'Government',
    icon: '🏅',
    title: 'Police Lieutenant',
    org: 'Monoford Police Department',
    salary: '$2,500',
    playerLvl: 20,
    empLvl: 40,
    empSkill: 'Police',
    desc: 'High command officer. Authorizes SWAT deployment, approves standby, coordinates department-wide operations. Significant administrative authority.',
    how: 'Reach Player Level 20 and Police Level 40. Apply at the Police Department Job NPC. Command-level commitment required.',
  },
  {
    cat: 'Government',
    icon: '🎖️',
    title: 'Police Captain',
    org: 'Monoford Police Department',
    salary: '$2,750',
    playerLvl: 25,
    empLvl: 45,
    empSkill: 'Police',
    desc: 'Approves SWAT patrols during state of emergency. Can appeal tickets, issue warrants, access police vehicles/clamps/props. Highest regular command before chief.',
    how: 'Reach Player Level 25 and Police Level 45. A long-term goal requiring consistent commitment to the police department.',
  },
  {
    cat: 'Government',
    icon: '👑',
    title: 'Police Chief',
    org: 'Monoford Police Department',
    salary: '$2,950',
    playerLvl: 30,
    empLvl: 50,
    empSkill: 'Police',
    desc: 'Highest authority in the MPD. Oversees all officers, sets department policy, and manages the entire force. Must follow the Monolith State Law Enforcement Policy Manual.',
    how: 'Reach Player Level 30 and Police Level 50. Typically the hardest police rank to achieve — requires long-term active service.',
  },
  {
    cat: 'Government',
    icon: '🤠',
    title: 'Pine County Deputy',
    org: 'Pine County Sheriff\'s Office',
    salary: '$1,500',
    playerLvl: 30,
    empLvl: 20,
    empSkill: 'Police',
    desc: 'Operates in Pine County rather than Monoford City, but remains beholden to the MPD chain of command. Patrols the rural outer areas of the map.',
    how: 'Reach Player Level 30 and Police Level 20. Apply at the Pine County Sheriff\'s Office Job NPC located in the Pine County area.',
  },

  // ═══ SWAT ═══
  {
    cat: 'Government',
    icon: '🪖',
    title: 'SWAT Officer',
    org: 'Special Weapons and Tactics Unit',
    salary: '$2,200',
    playerLvl: 15,
    empLvl: 25,
    empSkill: 'Police',
    desc: 'Heavily armed tactical unit of the MPD. Handles the most dangerous criminal situations. May only be deployed during an active state of emergency declared by a Captain or above.',
    how: 'Reach Player Level 15 and Police Level 25. SWAT is only active during emergencies — coordinate with Police Captains. Apply at the PD Job NPC.',
  },
  {
    cat: 'Government',
    icon: '🎯',
    title: 'SWAT Sniper',
    org: 'Special Weapons and Tactics Unit',
    salary: '$2,300',
    playerLvl: 20,
    empLvl: 30,
    empSkill: 'Police',
    desc: 'Specialized SWAT marksman. Provides overwatch and long-range precision during state of emergency operations. Must have authorization from a Lieutenant or higher.',
    how: 'Reach Player Level 20 and Police Level 30. Apply at the Police Department Job NPC. Only active during declared states of emergency.',
  },
  {
    cat: 'Government',
    icon: '🦅',
    title: 'SWAT Commander',
    org: 'Special Weapons and Tactics Unit',
    salary: '$2,600',
    playerLvl: 25,
    empLvl: 40,
    empSkill: 'Police',
    desc: 'Commands the SWAT unit during operations. Supervises the scene alongside the highest-ranking MPD officer during hostage situations and shootouts. Highest SWAT paycheck.',
    how: 'Reach Player Level 25 and Police Level 40. One of the highest-paying jobs on the server. Apply at the PD Job NPC.',
  },

  // ═══ GOVERNMENT / MAYOR ═══
  {
    cat: 'Government',
    icon: '🏛️',
    title: 'Mayor',
    org: 'City of Monoford',
    salary: '$3,200',
    playerLvl: 30,
    empLvl: 1,
    empSkill: 'None',
    desc: 'Elected leader of Monoford. Sets city tax rates, city laws, and manages city finances. Highest paying job on the server. The Secret Service can be hired to protect the mayor.',
    how: 'Get elected by other players via the voting system in the City app on your MonoPhone (or at City Hall). You must be Player Level 30. Campaigns are player-driven — get out and ask for votes!',
  },
  {
    cat: 'Security',
    icon: '🕴️',
    title: 'Secret Service Agent',
    org: 'Mayor\'s Office',
    salary: '$1,400',
    playerLvl: 10,
    empLvl: 15,
    empSkill: 'Security',
    desc: 'Private armed guard hired to protect the Mayor. Maintains high-visibility presence to deter illegal actions. Can use force to protect the Mayor from threats.',
    how: 'Reach Player Level 10 and Security Level 15. Must be appointed by the sitting Mayor. Coordinate with the current Mayor in-game to be hired.',
  },

  // ═══ FIRE DEPARTMENT ═══
  {
    cat: 'Fire',
    icon: '🚒',
    title: 'Firefighter',
    org: 'Monoford Fire Department',
    salary: '$1,200',
    playerLvl: 5,
    empLvl: 10,
    empSkill: 'Fire',
    desc: 'Responds to fires throughout the city. Operates fire trucks, uses fire hoses to extinguish blazes, and assists EMS with injured citizens at fire scenes.',
    how: 'Visit the Fire Department Job NPC at the fire station. Requires Player Level 5 and Fire Employment Level 10. Gain fire XP by completing missions and extinguishing fires.',
  },
  {
    cat: 'Fire',
    icon: '🔥',
    title: 'Fire Captain',
    org: 'Monoford Fire Department',
    salary: '$1,950',
    playerLvl: 15,
    empLvl: 30,
    empSkill: 'Fire',
    desc: 'Leads fire operations in the field. Directs firefighter crews, coordinates with EMS and Police, and has access to the police radio for multi-agency coordination.',
    how: 'Reach Player Level 15 and Fire Level 30. Apply at the Fire Department Job NPC.',
  },
  {
    cat: 'Fire',
    icon: '⭐🔥',
    title: 'Fire Chief',
    org: 'Monoford Fire Department',
    salary: '$2,600',
    playerLvl: 25,
    empLvl: 50,
    empSkill: 'Fire',
    desc: 'Head of the entire fire department. Manages all firefighters, responds to major incidents, coordinates across all emergency services via the police radio.',
    how: 'Reach Player Level 25 and Fire Level 50. Apply at the Fire Department Job NPC. Access to police radio alongside other department heads.',
  },

  // ═══ SECURITY ═══
  {
    cat: 'Security',
    icon: '🔒',
    title: 'Security Guard',
    org: 'Obsidian Crown Financial Group',
    salary: '$1,200',
    playerLvl: 5,
    empLvl: 10,
    empSkill: 'Security',
    desc: 'Protects the bank and power plant employees and assets. May use lethal force against hostile threats. Watches CCTV screens to monitor for criminal activity.',
    how: 'Visit the Security Job NPC at the Bank or Power Plant. Requires Player Level 5 and Security Level 10.',
  },
  {
    cat: 'Security',
    icon: '🛡️',
    title: 'Security Coordinator',
    org: 'Obsidian Crown Financial Group',
    salary: '$2,100',
    playerLvl: 20,
    empLvl: 40,
    empSkill: 'Security',
    desc: 'Head of security for the bank/power plant. Coordinates all security personnel, ensures duties are performed, and has access to the police radio.',
    how: 'Reach Player Level 20 and Security Level 40. Apply at the Security Job NPC at the bank. One of the higher-tier civilian government roles.',
  },

  // ═══ PUBLIC WORKS ═══
  {
    cat: 'Civil',
    icon: '🏗️',
    title: 'Public Works Employee',
    org: 'City of Monoford',
    salary: '$950',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'None',
    desc: 'Entry-level city job. Performs city maintenance, road cleanup, and general municipal labor. One of the three starter jobs available to brand new players.',
    how: 'Available immediately at Player Level 1. Look for the Public Works NPC on your MonoPhone Jobs app. This is one of the first jobs recommended for new players.',
  },

  // ═══ MECHANICS & TOWING ═══
  {
    cat: 'Civil',
    icon: '🔧',
    title: 'Vehicle Mechanic',
    org: 'Glenn\'s Workshop (Auto Repair)',
    salary: '$1,150',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Mechanic',
    desc: 'On-foot or car-pooled repairman who responds to calls when a client\'s vehicle falls into disrepair. One of the three starter jobs available to new players. Mechanic system was fully revamped in Resurgence.',
    how: 'Available at Player Level 1. Visit the Glenn\'s Workshop Job NPC. You can find repair calls through your job system. Gain mechanic XP by repairing vehicles.',
  },
  {
    cat: 'Transport',
    icon: '🚛',
    title: 'Tow Truck Driver',
    org: 'Glenn\'s Workshop (Auto Repair)',
    salary: '$1,350',
    playerLvl: 5,
    empLvl: 15,
    empSkill: 'Mechanic',
    desc: 'Authority to impound cars left idle while severely damaged or illegally parked. Can also act as a repairman if service is provided. Drives a tow truck vehicle.',
    how: 'Reach Player Level 5 and Mechanic Level 15. Apply at Glenn\'s Workshop Job NPC.',
  },
  {
    cat: 'Transport',
    icon: '🏭',
    title: 'Towing Manager',
    org: 'Glenn\'s Workshop (Auto Repair)',
    salary: '$2,000',
    playerLvl: 20,
    empLvl: 35,
    empSkill: 'Mechanic',
    desc: 'Runs the local towing business. Coordinates employees, listens to customer complaints, manages operations. Has police radio access.',
    how: 'Reach Player Level 20 and Mechanic Level 35. Apply at Glenn\'s Workshop Job NPC.',
  },

  // ═══ DELIVERY / TRANSPORT ═══
  {
    cat: 'Transport',
    icon: '📦',
    title: 'Delivery Truck Driver',
    org: 'Eagle Post (formerly UPS)',
    salary: '$1,100',
    playerLvl: 3,
    empLvl: 5,
    empSkill: 'Delivery',
    desc: 'Employee of Eagle Post. Responsible for the safe delivery of packages to company client locations around the city. Drives a delivery truck on set routes.',
    how: 'Visit the Eagle Post Job NPC. Requires Player Level 3. A good early-game money-making option alongside leveling.',
  },
  {
    cat: 'Transport',
    icon: '🚌',
    title: 'Bus Driver',
    org: 'Monoford Transit Authority',
    salary: '$1,050',
    playerLvl: 3,
    empLvl: 5,
    empSkill: 'Transport',
    desc: 'Drives the city bus along set routes, picking up and dropping off passengers around Monoford. Requires a valid driver\'s license obtained from City Hall.',
    how: 'Get your driver\'s license from the License Clerk NPC at City Hall. Then visit the Transit Authority Job NPC. Player Level 3 minimum.',
  },

  // ═══ FOOD / RESTAURANTS ═══
  {
    cat: 'Civil',
    icon: '🍔',
    title: 'Ronnie\'s Driver',
    org: 'Ronnie\'s Restaurant',
    salary: '$950',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'None',
    desc: 'Employee of the Ronnie\'s restaurant chain (formerly Bite Restaurants). Drives around the city selling food to customers from a food truck. Great for socializing and RP.',
    how: 'Visit the Ronnie\'s Job NPC. Available at Player Level 1. One of the most casual and social jobs on the server — great for new players who enjoy interaction.',
  },

  // ═══ MEDIA / DJ ═══
  {
    cat: 'Civil',
    icon: '🎵',
    title: 'Disk Jockey (DJ)',
    org: 'Independent',
    salary: '$950',
    playerLvl: 3,
    empLvl: 1,
    empSkill: 'None',
    desc: 'Creates and broadcasts custom radio stations across the city. Can present quality music to the entire playerbase. A creative and social role with unique in-game abilities.',
    how: 'Visit the DJ/Media Job NPC. Player Level 3 required. Use the in-game radio system to broadcast to the city.',
  },

  // ═══ SELF-EMPLOYMENT / SKILLS ═══
  {
    cat: 'Civil',
    icon: '🎣',
    title: 'Fisherman (Self-Employed)',
    org: 'Self-Employed',
    salary: 'Variable',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Fishing',
    desc: 'Head to the docks to fish. Buy bait and cast your rod. Higher Fishing skill unlocks better bait and bigger fish. Cooking caught fish increases sell price at the dock NPC.',
    how: 'No job NPC needed. Head to the docks with the Fishing skill at Level 1. Available to all players from day one. Purchase bait at the docks and start fishing.',
  },
  {
    cat: 'Civil',
    icon: '⛏️',
    title: 'Miner (Self-Employed)',
    org: 'Self-Employed',
    salary: 'Variable',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Mining',
    desc: 'Mine ore in the mining areas of the map. Resources can be sold or used in crafting. A core resource-gathering profession for crafting and industry-focused players.',
    how: 'No job NPC needed. Start the Mining skill at Level 1. Head to mining locations shown on your MonoPhone map. Sell ore at resource buyers.',
  },
  {
    cat: 'Civil',
    icon: '🌾',
    title: 'Farmer (Self-Employed)',
    org: 'Self-Employed',
    salary: 'Variable',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Farming',
    desc: 'Grow crops on rented or owned property. Sell produce at markets or to NPCs. Farming interacts with the cooking and drug-production systems.',
    how: 'No job NPC needed. Start Farming skill at Level 1. Rent a property with garden space via the Properties app on your MonoPhone.',
  },
  {
    cat: 'Civil',
    icon: '🍳',
    title: 'Cook / Chef (Self-Employed)',
    org: 'Self-Employed',
    salary: 'Variable',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Cooking',
    desc: 'Cook raw ingredients (fish, farm produce, etc.) into higher-value prepared food. Sell cooked food to NPCs or other players for profit. Cooking fish significantly increases sell price.',
    how: 'No job NPC needed. Start Cooking skill at Level 1. Obtain ingredients from fishing, farming, or the hardware store. Cook at stoves in rented properties.',
  },
  {
    cat: 'Civil',
    icon: '🌲',
    title: 'Woodcutter (Self-Employed)',
    org: 'Self-Employed',
    salary: 'Variable',
    playerLvl: 1,
    empLvl: 1,
    empSkill: 'Wood Cutting',
    desc: 'Chop trees to gather lumber. Sell raw wood or use it in crafting. A straightforward early-game money-making activity available to all new players.',
    how: 'No job NPC needed. Start the Wood Cutting skill at Level 1. Find trees in the forested areas of the map. Buy an axe from the Hardware Store.',
  },
  {
    cat: 'Civil',
    icon: '🤿',
    title: 'Diver (Self-Employed)',
    org: 'Self-Employed',
    salary: 'Variable',
    playerLvl: 5,
    empLvl: 10,
    empSkill: 'Diving',
    desc: 'Explore the underwater areas of Monoford to find salvage, rare items, and resources. A newer activity with a dedicated guide on the forums.',
    how: 'Reach Player Level 5 and start the Diving skill at Level 10. Purchase diving equipment from the Hardware Store. The underwater mine is a hidden hotspot.',
  },

];

// ────────────────────────────────────────────────────────────
// RENDER
// ────────────────────────────────────────────────────────────
const SECTIONS = [
  { cat: 'Government', label: 'Government & Law Enforcement', color: '#3a7fff' },
  { cat: 'EMS',        label: 'Emergency Medical Services',   color: '#32e88a' },
  { cat: 'Fire',       label: 'Fire Department',              color: '#ff6432' },
  { cat: 'Security',   label: 'Security Services',            color: '#9b6cff' },
  { cat: 'Transport',  label: 'Transport & Mechanics',        color: '#00d4ff' },
  { cat: 'Civil',      label: 'Civil, Trade & Self-Employed', color: '#f5c842' },
];

function stripeClass(cat) {
  const map = { EMS:'ems', Fire:'fire', Civil:'civil', Security:'security', Transport:'transport' };
  return map[cat] || '';
}

function reqBadges(job) {
  let html = '';
  if (job.playerLvl <= 1 && job.empLvl <= 1) {
    html += `<span class="req-badge req-none">✅ No Requirements</span>`;
  } else {
    html += `<span class="req-badge req-player">👤 Player Lvl ${job.playerLvl}</span>`;
    if (job.empLvl > 1) {
      html += `<span class="req-badge req-emp">⭐ ${job.empSkill} Lvl ${job.empLvl}</span>`;
    }
  }
  return html;
}

function renderCard(job) {
  return `
  <div class="job-card" data-cat="${job.cat}" data-text="${(job.title+job.org+job.desc+job.how).toLowerCase()}">
    <div class="card-stripe ${stripeClass(job.cat)}"></div>
    <div class="card-body">
      <div class="card-top">
        <div class="card-icon">${job.icon}</div>
        <div class="card-title-wrap">
          <div class="card-title">${job.title}</div>
          <div class="card-org">${job.org}</div>
        </div>
        <div>
          <div class="card-salary">${job.salary}</div>
          <div class="card-salary-label">/ paycheck</div>
        </div>
      </div>
      <div class="card-desc">${job.desc}</div>
      <div class="card-reqs">${reqBadges(job)}</div>
      <div class="card-how"><strong>HOW TO GET</strong>${job.how}</div>
    </div>
  </div>`;
}

function buildUI() {
  const main = document.getElementById('main');
  main.innerHTML = '';
  SECTIONS.forEach(sec => {
    const jobs = JOBS.filter(j => j.cat === sec.cat);
    const sectionEl = document.createElement('div');
    sectionEl.className = 'section-group';
    sectionEl.dataset.sec = sec.cat;
    sectionEl.innerHTML = `
      <div class="section-header">
        <h2 style="color:${sec.color}">${sec.label}</h2>
        <div class="section-line"></div>
        <div class="section-badge">${jobs.length} JOB${jobs.length!==1?'S':''}</div>
      </div>
      <div class="jobs-grid">${jobs.map(renderCard).join('')}</div>
    `;
    main.appendChild(sectionEl);
  });
  document.getElementById('totalCount').textContent = JOBS.length;
}

// ────────────────────────────────────────────────────────────
// FILTER / SEARCH
// ────────────────────────────────────────────────────────────
let activeCat = 'All';

function applyFilter() {
  const query = document.getElementById('search').value.toLowerCase().trim();
  let visible = 0;

  document.querySelectorAll('.job-card').forEach(card => {
    const catMatch = activeCat === 'All' || card.dataset.cat === activeCat;
    const textMatch = !query || card.dataset.text.includes(query);
    const show = catMatch && textMatch;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });

  // hide empty sections
  document.querySelectorAll('.section-group').forEach(sec => {
    const hasVisible = sec.querySelectorAll('.job-card:not(.hidden)').length > 0;
    sec.classList.toggle('hidden', !hasVisible);
  });

  document.getElementById('no-results').style.display = visible === 0 ? 'block' : 'none';
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    applyFilter();
  });
});

document.getElementById('search').addEventListener('input', applyFilter);

buildUI();
applyFilter();