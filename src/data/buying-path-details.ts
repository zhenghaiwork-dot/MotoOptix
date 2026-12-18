export interface PathBenchmark {
  criterion: string;
  baseline: string;
  failureMode: string;
}

export interface PathFaq {
  q: string;
  a: string;
}

export interface BuyingPathDetail {
  eyebrow: string;
  heading: string;
  intro: string;
  tableCols?: [string, string, string];
  benchmarks: PathBenchmark[];
  protocolHeading: string;
  fieldProtocol: string[];
  faqs: PathFaq[];
  ctaText?: string;
}

export const buyingPathDetails: Record<string, BuyingPathDetail> = {
  /* =====================================================================
     VIP GSC STRIKING-DISTANCE #1: /requirements/motorcycle-screen-sunlight-readability/
     ===================================================================== */
  'motorcycle-screen-sunlight-readability': {
    eyebrow: 'Optical & outdoor engineering benchmarks',
    heading: 'What actually determines motorcycle screen visibility in direct sunlight.',
    intro:
      'Most motorcycle CarPlay returns happen on the first sunny ride—not on a dark workshop bench. Peak luminance (nits) is only one third of outdoor legibility; optical lamination, cover-glass reflection, thermal backlight throttling, and glove-friendly touch calibration decide whether a rider can read turn-by-turn maps at noon or in heavy rain.',
    tableCols: ['Visibility Factor', 'Target Workshop Baseline', 'Common Low-Tier Failure Mode'],
    benchmarks: [
      {
        criterion: 'Sustained Panel Luminance (Nits)',
        baseline: '800–1000 nits listed IPS (e.g., M8D / T7 6.25" 1000-nit, C6 6" 1000-nit, M23 6" 800-nit)',
        failureMode: '500–600 nit entry panels wash out completely when the sun sits behind the rider\'s shoulder.',
      },
      {
        criterion: 'Optical Lamination vs Air-Gap Glass',
        baseline: 'Full optical lamination between IPS cell and touch glass to cut internal reflection and fogging.',
        failureMode: 'Air-gap screens act like a pocket mirror outdoors and trap internal condensation after rain.',
      },
      {
        criterion: 'Glare Control & Physical Shading',
        baseline: 'Auto-dimming light sensor (C6) or integrated physical sun visor hood (M782 7-inch touring).',
        failureMode: 'Fixed manual brightness blinds riders inside tunnels or washes out on open highway climbs.',
      },
      {
        criterion: 'Rain-Touch & Riding Glove Sensitivity',
        baseline: '2.5D rain-tuned capacitive touch (T7) plus wired handlebar remote (M8D / M23) or Wonder Wheel (C6).',
        failureMode: 'Raindrops trigger phantom map taps, or winter leather gloves fail to register menu presses.',
      },
      {
        criterion: 'Thermal Backlight Stability',
        baseline: 'Steady brightness over 45–60 minutes of summer sun exposure without sudden auto-dim throttling.',
        failureMode: 'Undersized heat dissipation drops a "1000-nit" screen to ~450 nits after 15 minutes in traffic.',
      },
    ],
    protocolHeading: '15-minute outdoor sample test protocol before approving stock',
    fieldProtocol: [
      'Take the powered sample outdoors at midday (clear sky, >60,000 lux) and mount it at a 35–45 degree cockpit tilt with the sun directly behind your back—never evaluate brightness indoors.',
      'Open Google Maps or Apple Maps in both Light Day Mode and Dark Mode, then inspect street labels through a polarized sunglasses visor; cheap polarizers can black out at 45° head tilt.',
      'Spray fine water mist across the glass while navigation is running to verify whether droplets trigger ghost taps and whether the wired handlebar remote overrides touch cleanly.',
      'Leave the display running at 100% brightness in direct sun for 30 minutes and check both rear-housing heat and whether firmware silently dims the backlight.',
    ],
    faqs: [
      {
        q: 'Is 1000 nits always brighter outdoors than an 800-nit motorcycle display?',
        a: 'Not automatically. A laminated 800-nit IPS panel with low surface glare or a built-in sun visor hood often reads better at noon than an unlaminated air-gap screen claiming "1000 nits" on a spec sheet. Always test side-by-side in direct sun on a paid sample.',
      },
      {
        q: 'Why do polarized sunglasses sometimes make motorcycle CarPlay screens look dark?',
        a: 'LCD panels emit polarized light. If the panel polarizer aligns perpendicular to polarized riding sunglasses, contrast drops sharply when the rider leans into a turn. Checking polarized-visor angle during sample evaluation prevents surprise retail returns.',
      },
      {
        q: 'Which MotoOptix display platforms prioritize high-glare touring visibility?',
        a: 'For 6.25-inch dual-camera cockpits, compare the M8D (1000-nit laminated IPS) and T7 (1000-nit 2.5D rain-touch). For display-only installs, the C6 adds 1000-nit auto-dimming for BMW OEM cradles, while the M782 7-inch adds an integrated physical sun hood.',
      },
      {
        q: 'How should dealers position screen brightness before lab measurements are complete?',
        a: 'State supplier-listed brightness transparently (for example, "1000-nit supplier-listed laminated IPS") until your own outdoor sample test confirms midday readability and polarized-visor behavior.',
      },
    ],
  },

  /* =====================================================================
     VIP GSC STRIKING-DISTANCE #2: /applications/scooter-urban-commuter-camera/
     ===================================================================== */
  'scooter-urban-commuter-camera': {
    eyebrow: 'Urban scooter & commuter hardware fit',
    heading: 'Matching camera architecture to 50cc–300cc scooters and city riders.',
    intro:
      'Urban commuter scooters present the opposite engineering constraints of large adventure motorcycles: tight under-seat storage bays, minimal exposed handlebar tube on plastic cowlings, street-side overnight parking theft risk, and budget-sensitive buyers who still need indisputable accident evidence in dense stop-and-go traffic.',
    tableCols: ['Commuter Hardware Format', 'Best Scooter / Rider Fit', 'Operational Trade-Off to Verify'],
    benchmarks: [
      {
        criterion: 'Compact Single-Camera DVR (D8 / MT100)',
        baseline: 'Small 64–90 mm body with selectable USB-5V or 12V ACC hardwire lead for mirror-stem or fairing mounts.',
        failureMode: 'Single forward lens misses rear-end traffic impacts; confirm whether customer needs front-only or dual coverage.',
      },
      {
        criterion: 'Zero-Wiring Helmet / Handlebar Cam (C9 / C20)',
        baseline: 'Battery-powered wearable camera (C9 1500mAh 6–8h listed; C20 dual-lens 3300mAh) that comes indoors with the rider.',
        failureMode: 'Requires rider charging discipline unless paired with C9 record-while-charging Type-C USB on a scooter port.',
      },
      {
        criterion: 'Hidden Under-Seat Dual DVR (SE3)',
        baseline: 'Compact 83 × 54 × 30 mm concealed host wired to 8–36V ACC with supercapacitor stability and dual 1080P lenses.',
        failureMode: 'Requires 45–60 minutes of fairing removal during workshop install, but eliminates visible theft targets on street-parked scooters.',
      },
      {
        criterion: 'Quick-Release 5" CarPlay Display (M560 / M560CX)',
        baseline: 'Magnetic quick-release bracket lets commuters detach the screen in two seconds when parking outside an office or apartment.',
        failureMode: 'Display-only platform (no built-in DVR lenses)—pair with a commuter camera if accident recording is mandatory.',
      },
    ],
    protocolHeading: 'Urban commuter & scooter dealer validation checklist',
    fieldProtocol: [
      'Measure mirror-stalk diameter (typically 8–10 mm) and fairing clearance on your top three local scooter models (e.g., Vespa, NMAX, PCX, or 125cc commuter scooters)—many scooters lack exposed 22 mm handlebars.',
      'Confirm whether the scooter already includes a factory 5V USB glovebox port (ideal for MT100 / D8 / C9) or requires a switched 12V ACC tap behind the ignition lock (required for SE3).',
      'Test low-light license plate legibility at 25–45 km/h under urban sodium/LED streetlights and wet asphalt glare, where most commuter insurance disputes occur.',
      'Check theft-resistance workflow: verify quick-release latch retention (M560CX) or complete under-seat concealment (SE3) plus Wi-Fi phone clip download speed right at the roadside.',
    ],
    faqs: [
      {
        q: 'Can a motorcycle dash cam mount on a scooter with no exposed handlebar?',
        a: 'Yes, provided the kit includes mirror-stem brackets or flat adhesive mounts rather than only 22–28 mm handlebar clamps. Confirm mirror-mount hardware on D8, MT100, M560, or concealed lens brackets on SE3 before ordering stock.',
      },
      {
        q: 'Will a hardwired commuter DVR drain a small 5Ah–7Ah scooter battery overnight?',
        a: 'Not when properly wired to switched 12V ACC ignition power with a supercapacitor host like SE3, which powers down automatically seconds after key-off. Avoid continuous 24/7 parking-mode draw on small scooter batteries.',
      },
      {
        q: 'Should an urban dealer stock battery helmet cameras or hardwired DVRs?',
        a: 'Most successful commuter dealers stock both: a zero-wiring battery or USB option (C9 or MT100) for DIY cash-and-carry riders, and a concealed dual-channel ACC kit (SE3) sold as an installed workshop package.',
      },
      {
        q: 'How fast can a commuter pull accident footage on the street?',
        a: 'Built-in Wi-Fi app download lets riders save a 1–3 minute locked clip directly to their smartphone without pulling tools under the seat. Always benchmark actual clip transfer speed on your paid sample.',
      },
    ],
  },

  /* =====================================================================
     APPLICATIONS (remaining 3)
     ===================================================================== */
  'delivery-courier-motorcycle-camera': {
    eyebrow: 'Fleet shift durability & evidence benchmarks',
    heading: 'Engineering an always-on recording kit for 8–12 hour delivery shifts.',
    intro:
      'Courier and food-delivery motorcycles accumulate more vibration, rain exposure, and ignition cycles in one quarter than recreational bikes see in three years. Fleet hardware fails when it relies on internal lithium batteries, rider button presses, or fragile consumer micro-USB plugs.',
    tableCols: ['Fleet Operational Factor', 'Recommended Fleet Baseline', 'Field Failure Mode to Avoid'],
    benchmarks: [
      {
        criterion: 'Power & Thermal Architecture',
        baseline: '8–36V switched ACC hardwire + supercapacitor host (SE3) for zero swelling in hot under-seat bays.',
        failureMode: 'Lithium-battery recorders swell inside under-seat compartments or die mid-shift when riders forget to charge.',
      },
      {
        criterion: 'Remote Oversight vs Local Loop',
        baseline: 'SE3 for low-cost local microSD evidence; SE7 for 4G SIM live view, GPS tracking, and vibration/ignition alerts.',
        failureMode: 'Buying 4G SIM hardware without budgeting monthly data plans, or running local-only cards with no retrieval SOP.',
      },
      {
        criterion: 'Tamper & Theft Resistance',
        baseline: 'Concealed host under seat or locked top-box; discrete front/rear bullet lenses and optional wired SOS lock button.',
        failureMode: 'Exposed handlebar screens or clip-on action cameras get stolen during unattended curbside drop-offs.',
      },
      {
        criterion: 'Storage Endurance & Retention',
        baseline: 'High-endurance U3 microSD cards sized for 8–16 hours of dual-1080P loop recording (64–256 GB).',
        failureMode: 'Standard consumer SD cards corrupt within weeks of continuous 10-hour daily loop writes.',
      },
    ],
    protocolHeading: '5-bike controlled fleet pilot protocol',
    fieldProtocol: [
      'Install 2–5 paid samples across high-mileage delivery riders and log exact installation time per bike (target under 45 minutes once the harness path is standardized).',
      'Verify automatic power-on recording within 5–10 seconds of ignition turn and clean file closure on key-off across 30+ daily stop-start delivery cycles.',
      'Simulate an incident pull: measure how many minutes a fleet supervisor needs to locate, export, and verify timestamped front and rear clips from the card or mobile app.',
      'Hold a 5–10% buffer of spare camera cables, lens brackets, and pre-formatted high-endurance microSD cards so a damaged lead never takes a courier bike offline.',
    ],
    faqs: [
      {
        q: 'When does a delivery fleet need 4G remote viewing (SE7) instead of a standard DVR (SE3)?',
        a: 'Choose SE3 when your primary goal is insurance and accident proof pulled after an incident with zero recurring SIM fees. Choose SE7 when dispatchers need real-time GPS location, parking/vibration alerts, or remote live video on high-value courier or rental fleets.',
      },
      {
        q: 'How many hours of dual-1080P footage fit on a 128 GB card?',
        a: 'Depending on bitrate (typically 12–18 Mbps combined across both channels), 128 GB holds roughly 14–20 hours of continuous dual-1080P loop video—enough for one to two full courier shifts before oldest unlocked clips overwrite.',
      },
      {
        q: 'Should fleets buy microSD cards bundled from the factory or source locally?',
        a: 'Most fleet operators source branded high-endurance microSD cards locally to control warranty turnaround and prevent counterfeit card failures, keeping the DVR hardware supply clean and standardized.',
      },
    ],
  },

  'touring-adventure-motorcycle-display': {
    eyebrow: 'Touring & ADV cockpit architecture',
    heading: 'Selecting the right cockpit screen size, mount, and safety tier for touring bikes.',
    intro:
      'Touring and adventure riders compare aftermarket displays against OEM navigation cradles and premium retail brands. To win dealer and specialty-shop shelf space, each screen tier must match real cockpit geometry—crossbar vs handlebar vs BMW 16-pin Nav Prep cradle—without obstructing factory gauges.',
    tableCols: ['Touring Platform Tier', 'Target Motorcycle & Cockpit', 'Key Differentiation for Dealers'],
    benchmarks: [
      {
        criterion: '6.25" Dual-Camera + BSD (M8D / T7)',
        baseline: 'Elongated 1560 × 720 widescreen fits cleanly above naked, sport-touring, and ADV instrument clusters.',
        failureMode: 'Tall 16:9 tablet-style screens block turn-signal indicators or interfere with windscreen adjustment levers.',
      },
      {
        criterion: '6" BMW OEM Cradle Snap-In (C6)',
        baseline: 'Direct 16-pin power & Wonder Wheel handlebar control on BMW GS/RT/XR factory Nav Prep cradles.',
        failureMode: 'Universal wired displays require cutting into CAN-bus looms when BMW riders expect 10-second snap-in fitment.',
      },
      {
        criterion: '7" Large-Format Visor Display (M782)',
        baseline: 'Built-in physical sun hood + magnetic/mechanical dual lock for cruisers and full-dress touring cockpits.',
        failureMode: 'Too wide for tight sportbike clip-ons; reserve for wide touring bars and cruiser cockpits.',
      },
      {
        criterion: '6" Standalone Android 14 + 4G (M23)',
        baseline: 'Runs offline GPX apps (OsmAnd, Gaia, Rever) natively via Google Play without draining a rider\'s smartphone.',
        failureMode: 'Over-spec for riders who only want quick wireless Apple CarPlay; pitch specifically to off-road & guided-tour buyers.',
      },
    ],
    protocolHeading: 'Touring & ADV dealer sample evaluation steps',
    fieldProtocol: [
      'Mock up the bracket on both a 12 mm ADV GPS crossbar and a standard 22–28 mm tapered handlebar to verify full lock-to-lock steering clearance against tank bags and windscreens.',
      'Pair simultaneously with an iPhone (CarPlay) or Android phone (Android Auto) AND a Bluetooth helmet intercom headset (Cardo / Sena) to confirm dual-Bluetooth audio routing stability.',
      'Test BSD (blind spot detection) alerts and 433 MHz TPMS sensor pairing during a real highway run—verify whether false alerts trigger in guardrails or heavy rain.',
      'Review destination radio compliance requirements (CE-RED / FCC ID) matching the exact wireless module inside the sample unit before committing to retail stock.',
    ],
    faqs: [
      {
        q: 'Why is 6.25-inch becoming the best-selling motorcycle CarPlay size?',
        a: 'Its wide, low-profile aspect ratio displays split-screen navigation and rear-camera feeds clearly while sitting cleanly above factory speedometers without crowding the windscreen.',
      },
      {
        q: 'Does the C6 BMW display require any external wiring harness?',
        a: 'On motorcycles equipped with the factory BMW 16-pin Navigation Preparation cradle, C6 snaps directly into the cradle for power and Wonder Wheel control. Always confirm compatibility with your exact target BMW model years on a paid sample.',
      },
      {
        q: 'Can touring dealers carry display-only units alongside dual-camera units?',
        a: 'Yes—many riders want fast 5-minute display-only navigation (M560CX, C6, M782) while workshop install buyers upgrade to integrated front/rear 1080P or 2K recording with BSD (M8D, T7).',
      },
    ],
  },

  'motorcycle-installer-program': {
    eyebrow: 'Workshop margin & install repeatability',
    heading: 'Turning motorcycle camera installs into a predictable workshop profit center.',
    intro:
      'For independent motorcycle workshops and franchised dealers, labor hours determine profitability. A system that saves $15 on purchase price but adds 45 minutes of connector fishing, bracket shimming, or comeback troubleshooting erases the entire workshop margin.',
    tableCols: ['Workshop Cost Driver', 'Standardized Installer Spec', 'Margin-Killing Pitfall'],
    benchmarks: [
      {
        criterion: 'Connector & Grommet Pass-Through',
        baseline: 'Slim waterproof inline screw couplers (e.g., SE3 / M8D) that pass cleanly through fairing gaps without drilling.',
        failureMode: 'Oversized molded plugs force technicians to dismantle extra body panels or splice factory harnesses.',
      },
      {
        criterion: 'Cable Length Margin',
        baseline: 'Documented front, rear, GPS, and remote lead lengths verified on both naked bikes and long-wheelbase cruisers.',
        failureMode: 'Rear camera leads coming up 20 cm short on touring tail racks force messy aftermarket extension splices.',
      },
      {
        criterion: 'Mounting Bracket Versatility',
        baseline: 'Complete handlebar, crossbar, and mirror-stem kit included in one box (M8D / T7 / MT100).',
        failureMode: 'Ordering extra third-party ball mounts per bike delays customer handover and complicates quoting.',
      },
      {
        criterion: 'Spare-Part & RMA Readiness',
        baseline: 'Pre-stocked spare rear camera cables, lens brackets, and power step-down modules per 10–20 installed kits.',
        failureMode: 'Waiting 3 weeks for one pinched rear cable leaves a paying workshop customer unhappy.',
      },
    ],
    protocolHeading: 'First-install workshop SOP before adding a SKU to your menu',
    fieldProtocol: [
      'Time a technician completing a full installation from unbox to handover on a representative customer bike and photograph the cleanest routing and ACC fuse tap.',
      'Document exact torque checks on ball mounts and verify whether thread-locker is needed on single-cylinder or V-twin installations.',
      'Create a one-page customer handover sheet showing Wi-Fi app name, default password, microSD formatting cadence, and emergency clip-lock button location.',
      'Order a small spare-parts bundle (power module, rear lens, bracket hardware) alongside your first 10–20 unit stocking order.',
    ],
    faqs: [
      {
        q: 'How long should a standard dual-channel motorcycle DVR workshop installation take?',
        a: 'Once a workshop standardizes on one hidden host like SE3 or one cockpit system like M8D, most technicians complete clean fairing routing and ACC wiring in 60–90 minutes.',
      },
      {
        q: 'Which platforms create the fewest post-install customer support calls?',
        a: 'Screenless ACC DVRs (SE3) have minimal rider interaction and low support overhead; for CarPlay displays, platforms with physical wired remotes (M8D) or factory Wonder Wheel control (C6) cut pairing and touch complaints.',
      },
      {
        q: 'Can workshops order neutral unbranded kits without high private-label MOQs?',
        a: 'Yes. Installers can start with 1–3 paid evaluation samples and standard neutral/factory retail boxes before considering any custom logo or packaging.',
      },
    ],
  },

  /* =====================================================================
     REQUIREMENTS (remaining 4)
     ===================================================================== */
  'waterproof-motorcycle-camera-system': {
    eyebrow: 'Component-level ingress verification',
    heading: 'Why a single "IP67" badge is never enough on a motorcycle camera kit.',
    intro:
      'A motorcycle camera system is not one sealed block—it is an assembly of a display or DVR host, front and rear lenses, wired remote, GPS puck, power converter, and inline cable couplers. Water almost never enters through the center of a glass lens; it wicks down unsealed microSD flaps, loose screw couplers, or non-waterproof USB ports.',
    tableCols: ['System Component', 'What to Confirm on Sample', 'Common Water-Ingress Point'],
    benchmarks: [
      {
        criterion: 'Main Host / Cockpit Screen',
        baseline: 'Confirm separate host rating (e.g., SE3 listed IP65 under-seat host; M560 / M782 / M23 listed IP67 display).',
        failureMode: 'Assuming an IP65 under-seat DVR host can be mounted exposed on the handlebars in heavy highway spray.',
      },
      {
        criterion: 'Front & Rear Camera Lenses',
        baseline: 'IP67 sealed metal/composite lens barrels with potted rear cable strain relief.',
        failureMode: 'Lens condensation ("foggy night video") caused by poor rear wire potting after pressure washing.',
      },
      {
        criterion: 'microSD & SIM / USB Flaps',
        baseline: 'Screw-down silicone compression gaskets rather than loose push-in rubber plugs.',
        failureMode: 'Friction-fit rubber covers lift slightly under wind pressure or after two SD card removals.',
      },
      {
        criterion: 'Inline Connectors & Power Step-Down',
        baseline: 'O-ring threaded aviation/waterproof couplers with drip-loop routing away from wheel spray.',
        failureMode: 'Water travels along copper strands via capillary action straight into the 12V-to-5V converter.',
      },
    ],
    protocolHeading: 'Practical workshop ingress & weather inspection steps',
    fieldProtocol: [
      'Inspect every silicone gasket, microSD door screw, and inline coupler O-ring under bright bench light before mounting the sample.',
      'Request the supplier\'s component-level IP test report and check that the model number and enclosure photos match the exact sample in hand.',
      'Check mounting orientation: verify rear cable exits point downward (creating a natural drip loop) and warn end-users against direct high-pressure jet washers on seals.',
      'After a wet ride or controlled low-pressure shower test, power the unit for 20 minutes and inspect inside both lens glasses and under the display glass for condensation.',
    ],
    faqs: [
      {
        q: 'What is the practical difference between IP65 and IP67 on motorcycle cameras?',
        a: 'IP65 resists rain and low-pressure water jets (suitable for under-seat hosts or shielded remotes), while IP67 covers temporary immersion and heavier exposed weather spray on external lenses and cockpit displays.',
      },
      {
        q: 'Does a waterproof display mean riders can use a pressure washer on it?',
        a: 'No. IP65/IP67 ratings do not cover high-pressure hot car-wash jets (which require IP69K). Dealers should include a clear "avoid direct pressure washer spray" care line in handover guides.',
      },
      {
        q: 'Why do MotoOptix pages list separate ratings for host and lenses?',
        a: 'Because combining a lens rating (IP67) and a host rating (IP65) into one blanket "IP67 system" claim misleads installers and triggers avoidable warranty disputes.',
      },
    ],
  },

  'acc-hardwired-motorcycle-camera-kit': {
    eyebrow: 'Electrical & ACC harness planning',
    heading: 'Getting switched 12V ACC power, voltage protection, and shutdown timing right.',
    intro:
      'Electrical complaints—dead batteries, frozen boot screens during engine cranking, or random reboots on rough roads—trace back to poor power-harness planning. Understanding switched ACC vs constant B+ leads and confirming real input voltage range protects both the motorcycle battery and your warranty rate.',
    tableCols: ['Electrical Spec', 'Workshop Standard Baseline', 'Field Failure Mode'],
    benchmarks: [
      {
        criterion: 'Input Voltage & Regulator Range',
        baseline: 'Wide DC input (e.g., 8–36V or 12–24V ACC step-down) to survive 14.4V alternator charge and cranking dips.',
        failureMode: 'Narrow 12V-only regulators reboot every time the starter motor drops battery voltage to 9.5V.',
      },
      {
        criterion: 'Switched ACC vs Constant Battery (B+)',
        baseline: 'Yellow/Red ACC wire tapped into a switched fuse (tail light or accessory socket) for zero parasitic drain.',
        failureMode: 'Connecting a continuous draw harness directly to battery terminals drains a 7Ah motorcycle battery in 48 hours.',
      },
      {
        criterion: 'Inline Fuse & Low-Voltage Cut-Off',
        baseline: 'Dedicated 2A–5A inline blade/glass fuse near the battery terminal plus verified low-voltage cut-off if parking mode is used.',
        failureMode: 'Unfused power leads risk wiring-loom damage if a pinched cable shorts against the steering head.',
      },
      {
        criterion: 'Power-Off File Saving (Supercapacitor)',
        baseline: 'Supercapacitor holds power 3–5 seconds after key-off to cleanly close and index the final MP4/TS video segment.',
        failureMode: 'Abrupt power loss without capacitor hold corrupts the exact accident video clip recorded at impact.',
      },
    ],
    protocolHeading: 'Bench & bike ACC power verification checklist',
    fieldProtocol: [
      'Confirm on your paid sample whether the kit ships with a 3-wire harness (B+ / ACC / GND), a 2-wire switched ACC lead, or a 5V/2A USB bench cable—do not rely solely on listing icons.',
      'Measure standby current draw with a multimeter 60 seconds after ACC key-off (target near 0 mA on ACC-only setups) to protect small-capacity motorcycle batteries.',
      'Cycle the engine starter five times in a row to confirm the recorder boots cleanly after cranking voltage sag without locking up or splitting corrupted files.',
      'Check power-off file integrity: cut ACC power abruptly while recording, pull the microSD card, and confirm the very last recorded clip plays cleanly to the final second.',
    ],
    faqs: [
      {
        q: 'Can I test a 12V hardwired motorcycle CarPlay display on a bench with USB power?',
        a: 'Some displays include a 5V/2A or 5V/3A Type-C service/bench input, while others require 12V DC through their dedicated step-down harness. Always confirm both bench-test power and final vehicle harness in your sample brief.',
      },
      {
        q: 'Do BMW or modern CAN-bus motorcycles need special ACC wiring?',
        a: 'On CAN-bus bikes, avoid splicing directly into sensitive headlight or ECU signal wires. Use a switched accessory fuse, a dedicated CAN-bus power hub, or—for BMW OEM Nav Prep bikes—the plug-and-play C6 cradle display.',
      },
      {
        q: 'Why does a supercapacitor matter more than a battery in a hardwired DVR?',
        a: 'Motorcycles sit in hot parking lots and near engine heat. Supercapacitors tolerate wide temperature swings without swelling and reliably supply the brief energy burst needed to close the final video file.',
      },
    ],
  },

  'motorcycle-dash-cam-vibration-resistance': {
    eyebrow: 'Mechanical & optical vibration engineering',
    heading: 'Stopping jello footage, loose mounts, and fretted connectors on rough roads.',
    intro:
      'Motorcycles generate high-frequency engine buzz (especially single-cylinder and V-twin engines) plus sharp suspension impacts that quickly destroy car-grade plastics. Vibration resistance must be evaluated across three layers together: bracket damping, connector strain relief, and sensor/lens mounting.',
    tableCols: ['Mechanical Layer', 'Moto-Grade Engineering Check', 'Real-World Vibration Failure'],
    benchmarks: [
      {
        criterion: 'Display & Camera Mount Architecture',
        baseline: '4-point anti-vibration U-ball / damped aluminum mount (e.g., T7) or secure dual-lock cradle (M782 / C6).',
        failureMode: 'Thin cantilevered plastic arms amplify engine harmonics, blurring screen text and cracking at the clamp neck.',
      },
      {
        criterion: 'Optical "Jello" (Rolling Shutter) Control',
        baseline: 'Rigid fairing/fork-bridge lens mounts isolated with thin rubber pads rather than flexible fender tips.',
        failureMode: 'High-frequency vibration turns CMOS rolling-shutter video into unreadable wavy bands at highway RPM.',
      },
      {
        criterion: 'Connector & Pin Fretting Protection',
        baseline: 'Threaded locking couplers and zip-tied service loops 5 cm from each connector body.',
        failureMode: 'Unsupported hanging cable weight wears down gold-plated pins, causing intermittent rear-camera dropouts.',
      },
      {
        criterion: 'Hardware Fastener Retention',
        baseline: 'Stainless fasteners with nylon lock-nuts or medium-strength thread-locker verified on sample.',
        failureMode: 'Camera angles droop downward after 50 km of gravel or cobblestone riding.',
      },
    ],
    protocolHeading: 'Road-test vibration verification protocol',
    fieldProtocol: [
      'Mount the sample on a known high-vibration motorcycle (single-cylinder dual-sport or V-twin) rather than only a smooth inline-four.',
      'Record 15 minutes across idle, 5,000–7,000 RPM highway cruise, and rough/cobblestone pavement, then inspect raw desktop footage at 100% zoom for rolling-shutter jello.',
      'Check if license plates remain legible at 10–15 meters while cruising at highway RPM—EIS digital stabilization cannot rescue severe mechanical mount resonance.',
      'After 100 km of mixed riding, inspect every bracket bolt, ball clamp, and quick-release latch for play, hairline cracks, or cable jacket chafing.',
    ],
    faqs: [
      {
        q: 'Will motorcycle vibration damage a dedicated CarPlay display the way it damages smartphone cameras?',
        a: 'Dedicated motorcycle displays lack delicate smartphone OIS (optical image stabilization) voice-coil actuators, which is a major reason riders switch to CarPlay screens instead of mounting $1,000 phones on handlebars.',
      },
      {
        q: 'Where is the lowest-vibration mounting point for front and rear DVR lenses?',
        a: 'Solid sub-frame stays, headlight cowling mounts, or rigid license-plate brackets perform far better than flexible plastic mudguards or thin windscreen edges.',
      },
      {
        q: 'Which MotoOptix platforms emphasize rugged mounting for rough-road bikes?',
        a: 'Look at T7 (4-point anti-vibration U-ball mount), SE3 (compact concealed host + solid bullet lenses), and MT100 (multi-mount compact body) depending on whether you need a display or screenless DVR.',
      },
    ],
  },

  'motorcycle-camera-storage-and-footage-retrieval': {
    eyebrow: 'Loop recording, file format & retrieval workflow',
    heading: 'Designing a recording workflow that actually yields usable evidence after a crash.',
    intro:
      'Storage capacity means nothing if an accident clip is overwritten, corrupted on power loss, or impossible for a rider to export on the roadside. Planning microSD endurance, file container format (TS vs MP4), G-sensor lock sensitivity, and Wi-Fi app throughput prevents the most frustrating customer complaints.',
    tableCols: ['Storage & File Parameter', 'Practical Operational Standard', 'Common Evidence Failure'],
    benchmarks: [
      {
        criterion: 'Card Spec & Maximum Capacity',
        baseline: 'High-endurance U3 / V30 microSD (64–256 GB depending on platform: 128 GB on M8D/MT100, 256 GB on C9/C20).',
        failureMode: 'Low-write-speed consumer cards drop frames, stall loop recording, or fail silently in hot summer weather.',
      },
      {
        criterion: 'File Container & Power-Loss Safety',
        baseline: '1-minute or 3-minute segmented TS or supercapacitor-protected MP4 clips for crash-safe file closure.',
        failureMode: 'Long 5–10 minute unbuffered MP4 files become unplayable when impact cuts motorcycle power.',
      },
      {
        criterion: 'Emergency Lock & G-Sensor Tuning',
        baseline: 'Physical handlebar SOS button (M8D / SE3 / M23) plus adjustable G-sensor threshold.',
        failureMode: 'Over-sensitive G-sensors lock every pothole until the locked folder fills 100% of the card and halts recording.',
      },
      {
        criterion: 'Roadside Footage Retrieval',
        baseline: '5 GHz / 2.4 GHz Wi-Fi app preview & download (or fast OTG/card pull) tested on both iOS and Android.',
        failureMode: 'Slow 2.4 GHz Wi-Fi apps disconnect halfway through exporting a 200 MB clip at an accident scene.',
      },
    ],
    protocolHeading: 'Sample storage & clip-export test procedure',
    fieldProtocol: [
      'Format a brand-name high-endurance U3 microSD card inside the device itself and verify both front and rear channels record continuously past 100% card capacity (loop overwrite check).',
      'Trigger the wired handlebar lock button twice and confirm locked files move to a protected folder without filling more than the configured partition share.',
      'Time a real smartphone download of one 1-minute 1080P or 2K clip over the companion Wi-Fi app on both iOS and Android, checking for app stability and watermarked timestamp/GPS accuracy.',
      'Open the exported raw file on a laptop media player (VLC) to inspect true native resolution, frame rate, codec (H.264/H.265), and audio sync.',
    ],
    faqs: [
      {
        q: 'Why do most MotoOptix wholesale kits ship without a microSD card included?',
        a: 'Shipping without bundled memory cards avoids inflated customs value, eliminates counterfeit-card warranty liability, and lets dealers bundle their preferred local high-endurance SD brand as a high-margin add-on.',
      },
      {
        q: 'How often should riders or fleet managers reformat their microSD card?',
        a: 'Formatting the card in-device every 30–60 days clears accumulated locked pothole clips and keeps loop-recording tables healthy.',
      },
      {
        q: 'Does TS video format need special software to share with insurers?',
        a: 'Most companion apps automatically export clips as standard MP4 to the phone camera roll, and desktop tools like VLC play TS natively. Always verify mobile export format on your paid sample.',
      },
    ],
  },

  /* =====================================================================
     SUPPORT TOPICS (5)
     ===================================================================== */
  'request-spec-sheet-and-sample': {
    eyebrow: 'Structuring a fast, accurate sample brief',
    heading: 'What to include in your RFQ so you receive an exact quote instead of a generic PDF.',
    intro:
      'Sending a one-line "please send catalog and price list" email usually brings back outdated brochures and ballpark FOB ranges that change the moment you ask about mounts, TPMS, or EU compliance. A 3-minute structured buying brief lets MotoOptix lock the exact factory SKU, harness, and open verification points up front.',
    tableCols: ['Brief Input', 'Why It Changes Hardware Selection', 'Example Strong Input'],
    benchmarks: [
      {
        criterion: 'Target Market & Compliance',
        baseline: 'Determines radio/EMC documentation scope (CE-RED, UKCA, FCC, RoHS) and UI language pack.',
        failureMode: 'Quoting a domestic-only build that lacks destination radio documents for EU or US customs.',
      },
      {
        criterion: 'Primary Bike & Mount Type',
        baseline: 'Selects handlebar clamp (22–28 mm), 12 mm ADV crossbar, mirror stem, or BMW 16-pin Nav Prep cradle.',
        failureMode: 'Receiving a sample that cannot mount on your store\'s actual test motorcycle.',
      },
      {
        criterion: 'Accessory & Option Scope',
        baseline: 'Clarifies display-only vs dual-camera DVR, TPMS sensors, GPS antenna, and wired handlebar remote.',
        failureMode: 'Comparing a bare display quote against a full dual-2K + TPMS kit quote.',
      },
      {
        criterion: 'Sample Quantity & Target Tier',
        baseline: 'Aligns 1–3 paid evaluation units with your expected pilot batch (10–49, 50–199, or 200+ units).',
        failureMode: 'Evaluating a platform whose branding MOQ sits far above your planned launch volume.',
      },
    ],
    protocolHeading: '4-step path from inquiry to sample on your workbench',
    fieldProtocol: [
      'Select 1–3 candidate platforms from our catalog (for example, M8D + SE3 + C6) and click Request Pricing or Quick RFQ so the exact MPN carries over into your brief.',
      'Confirm non-negotiable options: front/rear cameras, TPMS, mount hardware, power harness type, and any required destination documents.',
      'Review our written configuration summary—every supplier-listed item and open verification point is separated clearly before sample payment.',
      'Use the matching requirement checklists (sunlight readability, waterproofing, ACC power, storage retrieval) when your sample arrives so the pilot-batch decision is objective.',
    ],
    faqs: [
      {
        q: 'Can small dealers or new brands order just 1–3 paid samples before a bulk order?',
        a: 'Yes. We recommend evaluating 1–3 paid samples across your priority platforms before committing to a stocking batch or any private-label artwork.',
      },
      {
        q: 'Do you publish fixed wholesale price tiers publicly on the website?',
        a: 'No. Because hardware quotes depend on exact sensor tier, accessory bundle (TPMS, brackets, cameras), destination packaging, and order volume, pricing is confirmed against your exact configuration at RFQ.',
      },
      {
        q: 'How quickly will I receive a focused shortlist after submitting a brief?',
        a: 'We typically respond within 1–2 business days with matched hardware configurations, open technical questions to verify on sample, and sample dispatch next steps.',
      },
    ],
  },

  'installation-and-after-sales-planning': {
    eyebrow: 'Lifecycle & post-sale readiness',
    heading: 'Eliminating preventable workshop comebacks before your first batch lands.',
    intro:
      'Over 70% of "defective" motorcycle dash cam returns are actually setup issues: incompatible slow microSD cards, smartphone dual-Bluetooth pairing order, loose ACC fuse taps, or missing mount spacers. Preparing handover assets and spare components upfront cuts support cost dramatically.',
    tableCols: ['Support Touchpoint', 'Pre-Launch Preparation', 'Cost of Skipping It'],
    benchmarks: [
      {
        criterion: 'Pairing & Quick-Start Card',
        baseline: '1-page visual card covering CarPlay/AA initial pair, helmet intercom Bluetooth order, and Wi-Fi app QR.',
        failureMode: 'Riders pair phone to helmet and screen in the wrong sequence, blaming the hardware for "no audio."',
      },
      {
        criterion: 'Approved microSD Guidance',
        baseline: 'Explicitly print "High-Endurance U3/V30 microSD, format in-device before first ride" on box insert.',
        failureMode: 'Customers insert old Class-10 phone cards and return working DVRs for "freezing."',
      },
      {
        criterion: 'Fault-Triage Intake Form',
        baseline: 'Require firmware version, power source (ACC vs USB), SD card brand, and 10-second symptom video before RMA.',
        failureMode: 'Shipping out full replacement units when a $6 rear cable or card reformat would resolve the issue.',
      },
      {
        criterion: 'Component-Level Spares',
        baseline: 'Stock 3–5% spare mounts, power step-down harnesses, and rear lenses per order batch.',
        failureMode: 'Cannibalizing brand-new retail boxes just to replace one damaged customer bracket.',
      },
    ],
    protocolHeading: 'Pre-launch dealer & installer readiness checklist',
    fieldProtocol: [
      'Complete one full install and pairing walkthrough on your paid sample and capture 5–8 clear photos for your internal technician SOP and customer FAQ.',
      'Confirm the exact companion app name (iOS App Store & Google Play) and verify it loads cleanly in your destination country without regional store blocks.',
      'Agree on a clear RMA evidence workflow and spare-parts list in writing before placing your first stocking order.',
      'Link customers directly to practical troubleshooting guides—such as CarPlay reconnection steps and ACC wiring checks—to deflect routine support tickets.',
    ],
    faqs: [
      {
        q: 'What is the #1 cause of motorcycle CarPlay audio or connection support tickets?',
        a: 'Dual-Bluetooth routing order and Wi-Fi auto-join conflicts. Providing a 4-step printed pairing guide inside the box eliminates most first-day buyer calls.',
      },
      {
        q: 'Should dealers test firmware updates before pushing them to customer bikes?',
        a: 'Yes. Always bench-test any new firmware build on one display unit first and record stable batch firmware versions against each production shipment.',
      },
      {
        q: 'Can MotoOptix supply spare cables and mounts alongside initial stocking orders?',
        a: 'Yes—specify high-touch spare components (power harnesses, rear camera leads, handlebar clamps, TPMS caps) during quotation so they ship together in one carton.',
      },
    ],
  },

  'compliance-document-verification': {
    eyebrow: 'Import & marketplace compliance audit',
    heading: 'How to verify CE, FCC, RED, and RoHS paperwork before money changes hands.',
    intro:
      'Wireless motorcycle CarPlay displays and 4G DVRs contain active 2.4/5.8 GHz Wi-Fi, Bluetooth, and sometimes cellular or 433 MHz TPMS transmitters. Accepting a cropped certificate image without cross-checking model numbers, radio scope, and issuing lab details creates real customs-hold and Amazon/retail takedown risk.',
    tableCols: ['Compliance Check Item', 'What a Valid File Must Show', 'Red Flag to Reject Immediately'],
    benchmarks: [
      {
        criterion: 'Exact Model & Revision Match',
        baseline: 'Test report lists the exact quoted factory model number (or formally linked series cover letter) and internal PCB photos.',
        failureMode: 'Certificate covers an older 5-inch non-CarPlay DVR while you are buying a 6.25-inch Wi-Fi/BT display.',
      },
      {
        criterion: 'Radio Directive Scope (EU / UK)',
        baseline: 'CE-RED (EN 300 328 / EN 301 489) covering 2.4/5 GHz Wi-Fi, Bluetooth, and 433 MHz TPMS if bundled.',
        failureMode: 'Only a generic EMC or LVD sticker provided for a product with active dual-band wireless radios.',
      },
      {
        criterion: 'US FCC Equipment Authorization',
        baseline: 'Verifiable FCC ID (for intentional Wi-Fi/BT/4G radiators) searchable on the public FCC OET database.',
        failureMode: 'Only an FCC SDoC paper with no FCC ID on a wireless CarPlay or 4G telemetry product.',
      },
      {
        criterion: 'Battery Air-Transport Docs (Wearables)',
        baseline: 'UN38.3 test summary and current MSDS for battery-powered helmet cameras (C9 1500mAh / C20 3300mAh).',
        failureMode: 'Air freight forwarder rejects shipment at departure hub because lithium-battery paperwork is missing or expired.',
      },
    ],
    protocolHeading: '4-point document audit before confirming a bulk order',
    fieldProtocol: [
      'Confirm your exact destination countries (EU, UK, US, Australia, etc.) and sales channels (Amazon, specialty retail, workshop install) inside the initial RFQ.',
      'Request full multi-page test report front pages—not only single-page "Certificates of Conformity"—and verify the issuing lab, test standard edition, and report date.',
      'Cross-check wireless modules: if your configuration adds 433 MHz TPMS sensors or a 4G LTE modem (SE7 / M23), confirm those frequencies are covered in the documentation.',
      'Archive the matched report set alongside the batch invoice and sample revision photos in your compliance folder before shipping.',
    ],
    faqs: [
      {
        q: 'Why does MotoOptix mark compliance listings as "supplier-listed" until confirmed?',
        a: 'Because compliance validity depends on the exact destination market, radio options selected (such as TPMS or 4G), and matching batch documentation—we never treat a factory listing badge as automatic legal clearance.',
      },
      {
        q: 'Do battery-less hardwired DVRs (like SE3) need UN38.3 paperwork?',
        a: 'Pure supercapacitor DVRs without lithium cells generally avoid lithium-battery air transport restrictions, though you should still confirm small RTC coin-cell status on the exact sample before air shipping.',
      },
      {
        q: 'Which platforms in the catalog list EU RED / CE / FCC / RoHS coverage from the factory?',
        a: 'Models such as M560, M782, and C9 declare CE/FCC/RoHS (and RED on M782) in supplier listings; exact valid report copies must always be verified against your quoted revision prior to order.',
      },
    ],
  },

  'private-label-artwork-and-boot-logo': {
    eyebrow: 'Light private-label execution',
    heading: 'Launching a branded motorcycle electronics line without tooling risk.',
    intro:
      'You do not need a $50,000 custom injection mold to own your SKU on Amazon or in regional dealer networks. Most profitable private-label motorcycle brands start with proven ready-made hardware and invest in four high-visibility brand touchpoints: startup boot logo, housing mark, retail box, and a localized user manual.',
    tableCols: ['Branding Layer', 'Asset Needed From Buyer', 'Practical Rollout Tip'],
    benchmarks: [
      {
        criterion: 'Digital Startup Boot Logo',
        baseline: 'High-contrast PNG matching exact screen resolution (e.g., 1560 × 720 for M8D/T7; 1280 × 720 for C6).',
        failureMode: 'Low-resolution logos look stretched or pixelated on 6.25-inch widescreen laminated panels.',
      },
      {
        criterion: 'Housing Logo (Silk-Screen / Laser)',
        baseline: 'Single-color vector file (AI / SVG / PDF) placed on a clean bezel or rear housing zone.',
        failureMode: 'Multi-color gradients raise print MOQ and peel off on textured weatherproof housings.',
      },
      {
        criterion: 'Retail Box & Sleeve',
        baseline: 'Print-ready CMYK dieline with EAN/UPC barcode, destination compliance icons, and clear kit-contents diagram.',
        failureMode: 'Printing 500 full rigid boxes before validating sample demand—start with a custom outer sleeve if MOQ allows.',
      },
      {
        criterion: 'Localized Quick-Start Manual',
        baseline: 'Clear English / German / French / Spanish wiring and CarPlay pairing diagrams written in real rider terms.',
        failureMode: 'Leaving untranslated or awkward factory Chinglish manuals inside a premium-priced retail kit.',
      },
    ],
    protocolHeading: 'Clean private-label approval sequence',
    fieldProtocol: [
      'Approve the unbranded paid sample first—never pay for custom boxes or housing plates before testing real screen brightness, mounts, and firmware.',
      'Request exact MOQ per branding layer (boot screen vs housing silk-screen vs box sleeve vs full retail box) because digital boot logos often unlock at much lower quantities than custom cartons.',
      'Approve a digital proof AND a physical pre-production photo/video of the boot logo, housing print, and printed box before bulk assembly begins.',
      'Lock SKU label barcodes, firmware language default, and carton shipping marks in the final purchase order record.',
    ],
    faqs: [
      {
        q: 'Can I test a custom boot logo on a small initial pilot batch?',
        a: 'Boot-screen customization is typically the lowest-MOQ branding step on smart displays (such as M560, M8D, C6, and M782), with exact minimum quantity confirmed per model at RFQ.',
      },
      {
        q: 'Who owns the retail packaging artwork and manual files?',
        a: 'You retain ownership of all brand artwork, dieline layouts, and localized manuals you supply or commission—always keep editable source files on your side.',
      },
      {
        q: 'Should I customize the mobile app name on my first order?',
        a: 'Usually no. Customizing iOS/Android companion apps adds significant development, store-review, and ongoing OS-update maintenance costs. Focus first on hardware reliability, boot logo, packaging, and support.',
      },
    ],
  },

  'spare-parts-and-replacement-planning': {
    eyebrow: 'Service continuity & margin protection',
    heading: 'Keeping dealer stock and fleet bikes running with a smart spare-parts buffer.',
    intro:
      'In motorcycle electronics, a $5 pinched rear cable, lost handlebar clamp bolt, or worn TPMS sensor cap can turn a $180 system into a warranty write-off if spares are not planned up front. Treating field-replaceable accessories as part of your initial purchase order protects both customer trust and net margin.',
    tableCols: ['High-Touch Component', 'Typical Field Wear / Loss Scenario', 'Recommended Planning Action'],
    benchmarks: [
      {
        criterion: 'Power Step-Down Harness & Fuse Lead',
        baseline: 'Pinched under fuel tank during service or left on a traded-in bike when a rider moves the screen.',
        failureMode: 'Rider buys a second bike and cannot buy a spare cradle/power lead—forcing a competitor switch.',
      },
      {
        criterion: 'Rear Camera Module & Extension Cable',
        baseline: 'Exposed to tail-rack vibration, chain lube, and luggage strap abrasion.',
        failureMode: 'Single-pin mismatch between factory revisions makes replacement cameras incompatible unless revision is logged.',
      },
      {
        criterion: 'Mounts, Clamps & Anti-Theft Keys',
        baseline: 'Stripped clamp screws, cracked rubber spacers, or misplaced quick-release unlock keys (M23 / M782).',
        failureMode: 'Missing mount hardware stalls workshop installs or forces dismantling a complete new retail kit.',
      },
      {
        criterion: 'External TPMS Sensor Caps & O-Rings',
        baseline: 'Lost during tire changes or depleted CR1632 coin batteries after 12–18 months.',
        failureMode: 'Customers think the main CarPlay screen failed when only one external valve sensor battery died.',
      },
    ],
    protocolHeading: 'Building a lean B2B spare-parts schedule',
    fieldProtocol: [
      'When ordering your first 20–50 unit stocking batch, add a 3–5% spare-component pack covering power harnesses, rear lenses, and handlebar bracket kits.',
      'Record connector pinouts and factory hardware revision IDs on your batch sheet so future spare orders remain 100% plug-compatible.',
      'Offer spare second-bike mounting and power harnesses as a profitable retail accessory for riders who own two motorcycles (especially popular on quick-release M560CX, M782, and C6).',
      'Track every warranty claim by component category (power, cable, mount, SD card, host) so replenishment ratios reflect real field data.',
    ],
    faqs: [
      {
        q: 'What percentage of spare units or parts should a small dealer or fleet hold?',
        a: 'A practical starting rule is 2–5% in complete swap units for urgent fleet/workshop replacements, plus 5% in high-touch power cables, brackets, and rear camera leads.',
      },
      {
        q: 'Can riders buy a spare mount kit to move one CarPlay screen between two motorcycles?',
        a: 'Yes—for quick-release displays like M560CX and M782, stocking extra power harnesses and mounting cradles creates an easy high-margin upsell for multi-bike customers.',
      },
      {
        q: 'Why does logging hardware revision matter for spare cameras?',
        a: 'Camera sensors and inline connector pinouts can vary between factory revisions. Keeping a batch revision record ensures replacement rear lenses match existing installed hosts.',
      },
    ],
  },
};
