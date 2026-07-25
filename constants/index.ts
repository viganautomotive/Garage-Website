import { Service, Testimonial, BlogPost, GalleryItem, TeamMember } from "@/types";

export const SITE_CONFIG = {
  name: "ViGan Automotive",
  tagline: "Precision Engineering & OEM-Certified Automotive Care",
  description: "The premier luxury automotive service, performance tuning, and restoration center. Serving Porsche, Mercedes-AMG, BMW M, Audi RS, and exotic vehicles.",
  phone: "+1 (800) 888-2739",
  whatsapp: "+18008882739",
  email: "service@viganautomotive.com",
  address: "742 Motorsport Way, ViGan Performance Park, CA 90210",
  hours: {
    weekdays: "7:30 AM - 7:00 PM",
    saturday: "8:00 AM - 5:00 PM",
    sunday: "Closed (Emergency Towing Available)",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    twitter: "https://twitter.com",
  },
};

export const BRANDS = [
  { name: "Porsche", logo: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=300&q=80" },
  { name: "Mercedes-AMG", logo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=300&q=80" },
  { name: "BMW M", logo: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=300&q=80" },
  { name: "Audi RS", logo: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=300&q=80" },
  { name: "Ferrari", logo: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=300&q=80" },
  { name: "Lamborghini", logo: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=300&q=80" },
  { name: "Aston Martin", logo: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=300&q=80" },
  { name: "McLaren", logo: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=300&q=80" },
];

export const SERVICES: Service[] = [
  {
    id: "engine-repair",
    slug: "engine-repair",
    title: "Master Engine Diagnostics & Overhaul",
    category: "repair",
    shortDescription: "Complete mechanical diagnostics, precision cylinder head rebuilds, and twin-turbo tuning using factory OEM diagnostic suites.",
    fullDescription: "Our factory-trained master technicians utilize advanced oscilloscope telemetry and OEM diagnostic hardware (PIWIS, XENTRY, ISTA+) to diagnose, repair, and optimize high-performance internal combustion engines and hybrid power units.",
    iconName: "Cpu",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80",
    priceStart: 450,
    estimatedTime: "2 - 4 Hours",
    popular: true,
    features: [
      "OEM Factory Diagnostic Scan & Deep ECUs Telemetry",
      "Borescope Cylinder Wall Inspection",
      "Compression & Cylinder Leak-Down Testing",
      "Fuel Injection & Direct Injection Flow Testing",
      "Timing Belt / Chain Replacement & Camshaft Timing Alignment"
    ],
    benefits: [
      "Restores factory power output & peak torque response",
      "Eliminates misfires, rough idles, and check engine lights",
      "Includes 3-Year / 36,000-Mile Nationwide Warranty"
    ],
    processSteps: [
      { step: 1, title: "Telemetry TeleScan", desc: "Factory scanner connects to inspect ECU fault logs and sensor readings." },
      { step: 2, title: "Physical Teardown", desc: "Borescope and pressure tests reveal internal component wear." },
      { step: 3, title: "Precision Component Calibration", desc: "OEM replacement parts fitted with micro-torque specifications." },
      { step: 4, title: "Dyno & Road Test Validation", desc: "Vehicle undergoes stress-test verification prior to handover." }
    ]
  },
  {
    id: "brake-service",
    slug: "brake-service",
    title: "Performance & Carbon-Ceramic Brake Service",
    category: "maintenance",
    shortDescription: "OEM pad & rotor replacements, carbon-ceramic system maintenance, Brembo performance upgrades, and high-temp fluid flush.",
    fullDescription: "Braking performance is non-negotiable. Whether your vehicle is equipped with standard steel ventilated rotors or exotic Carbon Ceramic Matrix (CCM) discs, we calibrate your stopping system for track-level response and zero squeal.",
    iconName: "Disc",
    image: "https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=1200&q=80",
    priceStart: 280,
    estimatedTime: "1.5 - 2.5 Hours",
    popular: true,
    features: [
      "Low-Dust OEM & Ceramic Brake Pad Installation",
      "Precision Brake Rotor Micrometer Measurement & Resurfacing",
      "Pressure Brake Fluid Flush with Motul 660 Synthetic Fluid",
      "Caliper Service, Slide Pin Lubrication & Heat Shields Check",
      "Electronic Parking Brake Service Mode Recalibration"
    ],
    benefits: [
      "100% Noise-Free Stopping Performance",
      "Extended Disc Lifespan & Reduced Brake Dust Dusting",
      "Immediate Pedal Firmness Improvement"
    ],
    processSteps: [
      { step: 1, title: "Rotor Thickness Inspection", desc: "Digital micrometers check disc wear against OEM specs." },
      { step: 2, title: "Fluid Analysis", desc: "Moisture content test of hydraulic fluid." },
      { step: 3, title: "Component Replacement", desc: "New pads, sensors, and stainless steel hardware fitted." },
      { step: 4, title: "Bedding-In Procedure", desc: "Thermal bedding completed to ensure smooth pad transfer layer." }
    ]
  },
  {
    id: "oil-change",
    slug: "oil-change",
    title: "Synthetic Synthetic Oil Service & Filter Replacement",
    category: "maintenance",
    shortDescription: "Porsche A40 / Mobil 1 ESP synthetic oil service, OEM fleece filter, 50-point multi-system inspection, and fluid top-off.",
    fullDescription: "High-revving, twin-turbo engines require ultra-pure synthetic lubricants that withstand extreme thermal shear. We utilize only top-tier Mobil 1 Gold, Motul 300V, and Liqui Moly synthetic lubricants tailored precisely to your engine's OEM oil specification.",
    iconName: "Droplet",
    image: "https://images.unsplash.com/photo-1507136566006-cfc505b114fe?auto=format&fit=crop&w=1200&q=80",
    priceStart: 160,
    estimatedTime: "45 Mins",
    features: [
      "Up to 8 Quarts Premium Full Synthetic Fluid (Mobil 1, Liqui Moly, Motul)",
      "Factory Original Equipment (OEM) Fleece Oil Filter Replacement",
      "New Drain Plug Washer & Torque to Factory Specs",
      "50-Point Digital Vehicle Health Video Inspection",
      "Reset Service Interval Indicator & Maintenance Computer"
    ],
    benefits: [
      "Maximum thermal resistance against high-RPM engine wear",
      "Maintains factory engine warranty",
      "Includes complimentary hand exterior car wash"
    ],
    processSteps: [
      { step: 1, title: "Hot Engine Drain", desc: "Complete thermal drain to extract settled engine debris." },
      { step: 2, title: "Filter & O-Ring Swap", desc: "Fresh OEM filter element installed with calibrated torque." },
      { step: 3, title: "Synthetic Refill", desc: "Specific viscosity synthetic oil metered in precisely." },
      { step: 4, title: "Digital Inspection Report", desc: "Comprehensive photo/video health check sent to your phone." }
    ]
  },
  {
    id: "wheel-alignment",
    slug: "wheel-alignment",
    title: "Hunter 3D Laser Wheel Alignment & Balancing",
    category: "maintenance",
    shortDescription: "Ultra-precise Hunter HawkEye Elite 3D laser alignment, corner weighting, dynamic wheel balancing, and camber/toe calibration.",
    fullDescription: "Protect your high-performance tires and experience razor-sharp steering dynamics. Our Hunter HawkEye Elite 3D system measures alignment angles down to hundredths of a degree, ensuring factory alignment specs or customized track setups.",
    iconName: "Compass",
    image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80",
    priceStart: 195,
    estimatedTime: "1 Hour",
    popular: true,
    features: [
      "Hunter HawkEye Elite Touchless 3D Laser Alignment",
      "Steering Angle Sensor (SAS) Calibration",
      "Road Force Touch Dynamic Wheel Balancing",
      "Suspension Bushing & Ball Joint Wear Audit",
      "Custom Camber/Caster Settings for Street or Track"
    ],
    benefits: [
      "Prevents premature & uneven tire tread wear",
      "Tracks laser-straight at highway speeds",
      "Optimizes cornering grip & turn-in sharp responsiveness"
    ],
    processSteps: [
      { step: 1, title: "3D Target Scan", desc: "High-res cameras scan wheel positions in under 90 seconds." },
      { step: 2, title: "Live Adjustment", desc: "Master technician adjusts tie rods, control arms, and eccentrics." },
      { step: 3, title: "Steering Angle Zero", desc: "Electronic steering zero point configured via OBD-II." },
      { step: 4, title: "Printout Audit", desc: "Before and After angle report provided to customer." }
    ]
  },
  {
    id: "diagnostics",
    slug: "diagnostics",
    title: "Advanced Electrical & Computer Telemetry",
    category: "repair",
    shortDescription: "Full ECU/PCM scan, wiring harness tracing, CAN-bus network troubleshooting, and module programming.",
    fullDescription: "Modern luxury vehicles rely on up to 100 interconnected computers communicating over high-speed CAN networks. When mystery warning lights or electrical glitches occur, our master electrical engineers isolate the root cause instantly.",
    iconName: "Activity",
    image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80",
    priceStart: 220,
    estimatedTime: "1 - 2 Hours",
    features: [
      "Complete Module Topology Map Scanning",
      "PICO Oscilloscope Signal Waveform Tracing",
      "Battery & Alternator Parasitic Drain Diagnostic",
      "ECU / TCU Software Flashing & Updates",
      "ADAS Radar & Camera Recalibration"
    ],
    benefits: [
      "Pinpoint accuracy with zero guesswork",
      "Resolves battery drain issues & mysterious electronic faults",
      "Restores factory safety system calibrations"
    ],
    processSteps: [
      { step: 1, title: "Full System Topology Scan", desc: "Interrogate all onboard modules for active & stored codes." },
      { step: 2, title: "Oscilloscope Waveform Test", desc: "Verify sensor outputs against live reference waveforms." },
      { step: 3, title: "Root Cause Resolution", desc: "Repair damaged harness wiring or faulty module components." },
      { step: 4, title: "Clear & Drive Cycle", desc: "Perform drive cycle validation to verify complete fix." }
    ]
  },
  {
    id: "detailing",
    slug: "detailing",
    title: "Ceramic Coating & Paint Protection Film (PPF)",
    category: "detailing",
    shortDescription: "Multi-stage paint correction, 9H Gtechniq ceramic coating application, XPEL Paint Protection Film, and interior leather concierge.",
    fullDescription: "Transform your vehicle's exterior into a glass-like mirror surface. Our climate-controlled detailing cleanroom ensures flawless multi-stage paint correction, 9H nano-ceramic surface protection, and self-healing XPEL PPF installation.",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80",
    priceStart: 650,
    estimatedTime: "1 - 3 Days",
    popular: true,
    features: [
      "Decontamination Clay Bar & Iron Remover Treatment",
      "2-Stage Precision Rotary Paint Correction (Removes 95%+ Swirls)",
      "Gtechniq / Ceramic Pro 9H Multi-Year Nano Protection",
      "XPEL Ultimate Plus Self-Healing Clear Bra / PPF Installation",
      "Interior Leather Nourishment & Alcantara Cleaning"
    ],
    benefits: [
      "Extreme Hydrophobic Water & Dirt Repellency",
      "Unrivaled Deep Mirror Gloss Finish",
      "Prevents UV Fading, Bird Dropping Etching & Rock Chips"
    ],
    processSteps: [
      { step: 1, title: "Decontamination Wash", desc: "Iron chemical bath and clay bar treatment removes embedded contaminants." },
      { step: 2, title: "Paint Correction", desc: "Dual-action polishers flatten clearcoat micro-scratches under inspection lights." },
      { step: 3, title: "Ceramic Curing", desc: "9H Nano ceramic coating layered and cured under infrared lamps." },
      { step: 4, title: "Final Inspection", desc: "White-glove quality assurance audit before handover." }
    ]
  },
  {
    id: "ac-service",
    slug: "ac-service",
    title: "Precision AC Climate Control & Evaporator Service",
    category: "maintenance",
    shortDescription: "R134a / R1234yf refrigerant evac & recharge, leak detection using UV dye, cabinet filter replacement, and antibacterial flush.",
    fullDescription: "Ensure ice-cold cabin air and odor-free ventilation during extreme weather. We service both legacy R134a and modern eco-friendly R1234yf climate systems using fully automated Robinair evac & recharge stations.",
    iconName: "Wind",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
    priceStart: 180,
    estimatedTime: "1 Hour",
    features: [
      "Automated Refrigerant Recovery, Vacuum Leak Test & Recharge",
      "UV Dye Injection for Precision Micro-Leak Detection",
      "Compressor Clutch & Variable Displacement Solenoid Test",
      "Activated Carbon Cabin Air Filter Replacement",
      "Ozone Antibacterial Evaporator Core Sanitization"
    ],
    benefits: [
      "Restores freezing cold airflow within minutes",
      "Removes mold, mildew, and stale odor bacteria from vents",
      "Extends climate control compressor lifespan"
    ],
    processSteps: [
      { step: 1, title: "Pressure & Temp Audit", desc: "Vent outlet temperatures and high/low side pressures measured." },
      { step: 2, title: "Deep Vacuum Evacuation", desc: "Removes air and moisture from AC lines for 30 minutes." },
      { step: 3, title: "Factory Charge & UV Dye", desc: "Recharges exact gram weight of refrigerant and PAG oil." },
      { step: 4, title: "Ozone Sanitization", desc: "Destroys bacteria inside ventilation ducting." }
    ]
  },
  {
    id: "suspension",
    slug: "suspension",
    title: "Air Suspension & Adaptive Damper Tuning",
    category: "repair",
    shortDescription: "Airmatic / PASM strut replacement, coilover installation, corner balancing, and adaptive suspension sensor calibration.",
    fullDescription: "Experience silk-smooth luxury cruising combined with razor-sharp cornering stability. We specialize in factory air suspension bladders, air compressors, electronic adaptive dampening systems (PASM, EDC, MagneRide), and KW coilover retrofits.",
    iconName: "ShieldAlert",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    priceStart: 350,
    estimatedTime: "3 - 5 Hours",
    features: [
      "Arnott & OEM Air Spring / Compressor Assembly Replacement",
      "Coilover Suspension Height & Damping Adjustment",
      "Corner Weight Scales Balance Calibration",
      "Control Arm & Polyurethane Bushing Upgrade",
      "Electronic Ride Height Sensor Calibration"
    ],
    benefits: [
      "Eliminates vehicle sagging, air leaks, and harsh rides",
      "Restores confident high-speed lane stability",
      "Customizable stance and ride height"
    ],
    processSteps: [
      { step: 1, title: "Pneumatic Pressure Leak Audit", desc: "Check air lines and valve blocks for pressure loss." },
      { step: 2, title: "Strut Replacement", desc: "Swap worn shocks/struts with high-grade replacement units." },
      { step: 3, title: "Calibration", desc: "Recalibrate ride height sensors via OEM software scanner." },
      { step: 4, title: "Road Audit", desc: "Validate sport and comfort mode dynamic dampening." }
    ]
  },
  {
    id: "battery",
    slug: "battery",
    title: "AGM / Lithium-Ion Battery & Charging System",
    category: "maintenance",
    shortDescription: "High-capacity AGM & LiFePO4 battery installation, battery registration/coding to vehicle ECU, and high-amp alternator test.",
    fullDescription: "Modern luxury cars with start-stop technology require high-output AGM or specialized 12V/48V Lithium-Ion batteries. Replacing a battery requires ECU registration to adjust charging voltage algorithms and prevent overcharging.",
    iconName: "Zap",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    priceStart: 210,
    estimatedTime: "30 Mins",
    features: [
      "Heavy-Duty Varta / Odyssey AGM or OEM Lithium Battery",
      "BMS (Battery Management System) ECU Code Registration",
      "Alternator Output Voltage & Ripple Current Test",
      "Terminal Corrosion Cleanse & Protective Sealant",
      "Memory Saver Power Back-Up During Replacement"
    ],
    benefits: [
      "Prevents electrical computer resets & battery drain warnings",
      "Ensures instant cold-weather engine cranking",
      "Includes 4-Year Replacement Guarantee"
    ],
    processSteps: [
      { step: 1, title: "State of Health Test", desc: "Digital battery analyzer measures Cold Cranking Amps (CCA)." },
      { step: 2, title: "Memory Backup Connect", desc: "Saves clock, radio, and window limit settings." },
      { step: 3, title: "Battery Swap", desc: "Install high-capacity AGM battery with fresh terminal paste." },
      { step: 4, title: "ECU BMS Coding", desc: "Tell engine computer a new battery was installed for optimal charging." }
    ]
  },
  {
    id: "tyres",
    slug: "tyres",
    title: "High-Performance Tire Fitting & Wheel Refurbishment",
    category: "maintenance",
    shortDescription: "Michelin Pilot Sport / Pirelli P Zero tire mounting on touchless Corghi tire changers, nitrogen inflation, and curb rash repair.",
    fullDescription: "Your tires are the only four contact points between your vehicle and the road. We supply N-spec (Porsche), MO (Mercedes), and Star (BMW) homologated tires fitted using touchless Corghi mounting machines that guaranteed zero wheel rim scratches.",
    iconName: "CircleDot",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
    priceStart: 240,
    estimatedTime: "1 Hour",
    features: [
      "Touchless Leverless Rim Mounting (Up to 24-Inch Wheels)",
      "High-Purity Nitrogen Tire Inflation for Thermal Stability",
      "Alloy Wheel Powder Coating & Diamond-Cut Curb Repair",
      "TPMS Sensor Replacement & Frequency Programming",
      "Tire Wear Analysis & Alignment Check"
    ],
    benefits: [
      "Zero risk of wheel scratches during tire mounting",
      "Consistent tire pressures in summer track days or winter cold",
      "Restores curb-damaged alloy rims to showroom finish"
    ],
    processSteps: [
      { step: 1, title: "Tire Choice", desc: "Select optimal speed-rated compound for street or track." },
      { step: 2, title: "Touchless Mount", desc: "Corghi Master mount arm slips tire onto wheel without touching metal." },
      { step: 3, title: "Laser Balancing", desc: "Dynamic balance weights placed invisibly behind wheel spokes." },
      { step: 4, title: "Torque Specs Check", desc: "Wheel lug nuts torqued to exact ft-lbs specs with calibrated wrench." }
    ]
  },
  {
    id: "denting-painting",
    slug: "denting-painting",
    title: "Collision Restoration & OEM Paint Matching",
    category: "repair",
    shortDescription: "Computerized paint matching in enclosed heated spray booths, dent-pulling, aluminum panel repair, and insurance claims.",
    fullDescription: "Accidents happen, but our state-of-the-art collision studio restores your automobile back to factory structural and visual perfection. We use Glasurit waterborne OEM paints and computerized spectrophotometer color matching.",
    iconName: "Brush",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    priceStart: 500,
    estimatedTime: "2 - 5 Days",
    features: [
      "Spectrophotometer Digital Paint Color Match Camera",
      "Downdraft Climate-Controlled Spray & Baking Booth",
      "Paintless Dent Repair (PDR) for Hail & Parking Dents",
      "Frame Straightening on Car-O-Liner 3D Measuring System",
      "Direct Insurance Claims Processing & Concierge Loaner Cars"
    ],
    benefits: [
      "Exact factory color match with flawless clearcoat depth",
      "Preserves original factory structural integrity",
      "Lifetime Warranty on Paint Adhesion & Gloss"
    ],
    processSteps: [
      { step: 1, title: "3D Frame Scan", desc: "Laser frame measurement checks chassis alignment." },
      { step: 2, title: "Color Formula Creation", desc: "Digital camera scans paint code and formulates exact pearl/metallic mixture." },
      { step: 3, title: "Multi-Coat Spray & Bake", desc: "Basecoat and ceramic clearcoat applied in heated booth at 140°F." },
      { step: 4, title: "Wet-Sanding & Polish", desc: "Surface wet-sanded to eliminate orange peel texture." }
    ]
  },
  {
    id: "car-wash",
    slug: "car-wash",
    title: "Concierge Hand Detailing & Leather Care",
    category: "detailing",
    shortDescription: "100% scratch-free micro-fiber hand wash, engine bay detailing, interior steam sanitization, and Swissvax carnauba wax coating.",
    fullDescription: "More than just a car wash — an intensive spa treatment for your vehicle. We use filtered de-ionized water, pH-neutral luxury shampoos, micro-fiber wash mitts, and warm air blow-drying to protect delicate clearcoats.",
    iconName: "Waves",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80",
    priceStart: 95,
    estimatedTime: "1.5 Hours",
    features: [
      "Filtered De-Ionized Spot-Free Rinse Water",
      "Two-Bucket Method with Scratch Guard Wash Systems",
      "Deep Clean Wheel Wells, Brake Calipers & Exhaust Tips",
      "Interior Leather Conditioned with Swissvax Leather Milk",
      "Warm Compressed Air Dry (Prevents Water Spots in Cracks)"
    ],
    benefits: [
      "Zero swirl marks or micro-scratching",
      "Soft, supple, non-greasy interior leather touch",
      "Showroom shine after every wash"
    ],
    processSteps: [
      { step: 1, title: "Pre-Foam Soak", desc: "Thick snow foam softens surface dirt before mitt contact." },
      { step: 2, title: "Two-Bucket Wash", desc: "Separate mitts used for paintwork and heavy wheel dust." },
      { step: 3, title: "Air Blow Dry", desc: "Filtered air blows water out of mirrors, grilles, and door jams." },
      { step: 4, title: "Swissvax Wax Finishing", desc: "Hand-applied carnauba wax enhances depth and gloss." }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Marcus Vance",
    role: "Collector & Track Day Driver",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    comment: "ViGan Automotive is the only workshop I trust with my Porsche 911 GT3 RS. Their attention to detail on suspension geometry and engine telemetry is unmatched anywhere in California.",
    vehicle: "2023 Porsche 911 GT3 RS",
    verified: true,
    date: "2 Weeks Ago"
  },
  {
    id: "2",
    name: "Dr. Elena Rostova",
    role: "Surgeon",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    comment: "The video health check sent right to my phone while they serviced my AMG G63 was incredible. Transparent pricing, luxury loaner car, and zero pressure.",
    vehicle: "2024 Mercedes-AMG G63",
    verified: true,
    date: "1 Month Ago"
  },
  {
    id: "3",
    name: "David Sterling",
    role: "Managing Director",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    comment: "Had my Bentley Continental GT ceramic coated and twin-turbo serviced. It returned looking better than the day I picked it up from the dealership showroom.",
    vehicle: "2022 Bentley Continental GT",
    verified: true,
    date: "3 Weeks Ago"
  },
  {
    id: "4",
    name: "Sarah Jenkins",
    role: "Architect",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    rating: 5,
    comment: "Faultless customer service. From the espresso lounge while waiting to the immaculate repair on my Audi RS6 brake system. 10/10 experience.",
    vehicle: "2023 Audi RS6 Avant",
    verified: true,
    date: "2 Months Ago"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "1",
    title: "Full Body Paint Correction & Ceramic Coating",
    category: "Detailing",
    beforeImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
    description: "Multi-stage rotary polish eliminating heavy swirl marks followed by 9H ceramic coating application.",
    vehicle: "Porsche 911 Turbo S"
  },
  {
    id: "2",
    title: "V8 Twin-Turbo Engine Rebuild & OEM Calibration",
    category: "Engine Repair",
    beforeImage: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80",
    description: "Complete cylinder head refurbish, forged piston install, and custom ECU dyno tuning.",
    vehicle: "Mercedes-AMG E63 S"
  },
  {
    id: "3",
    title: "Carbon Ceramic Brake System Upgrade",
    category: "Restoration",
    beforeImage: "https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    description: "Retrofit of Brembo 6-piston monobloc calipers and carbon matrix discs.",
    vehicle: "BMW M5 Competition"
  },
  {
    id: "4",
    title: "Collision Dent Repair & Gloss Lacquer Paint Refinish",
    category: "Paint & Body",
    beforeImage: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80",
    description: "Structural aluminum panel alignment and Glasurit factory color coat baking.",
    vehicle: "Aston Martin Vantage"
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Alexander Thorne",
    role: "Master Technical Director",
    experience: "22+ Years Experience",
    specialization: "Porsche Motorsport & AMG Powertrains",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    bio: "Former Porsche Factory Lead Engineer in Stuttgart. Certified Master Technician overseeing high-performance engine overhauls.",
    certifications: ["Porsche Gold Level Master", "Mercedes-AMG Master Specialist", "ASE L1 Advanced Diagnostics"]
  },
  {
    id: "2",
    name: "Henrik Lindqvist",
    role: "Chief Chassis & Suspension Specialist",
    experience: "18 Years Experience",
    specialization: "Hunter 3D Alignment & Air Suspension Telemetry",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    bio: "Specialist in track geometry, KW suspension tuning, and electronic adaptive dampening calibration for exotic supercars.",
    certifications: ["Hunter Engineering Master Certified", "KW Suspension Pro Tuner", "BMW M Certification"]
  },
  {
    id: "3",
    name: "Sophia Martinez",
    role: "Head of Paint & Ceramic Studio",
    experience: "14 Years Experience",
    specialization: "9H Nano Coatings & Paint Correction",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
    bio: "Pebble Beach Concours d'Elegance award-winning detailer dedicated to achieving flawless optical paint reflection.",
    certifications: ["Gtechniq Accredited Master Detailer", "XPEL Certified Installer", "Glasurit Paint Master"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "porsche-911-borescope-inspection-guide",
    title: "Why Borescope Inspections Are Vital for High-Performance Engines",
    excerpt: "Learn how non-invasive digital borescope cameras detect cylinder scoring and valve carbon buildup before costly engine failure occurs.",
    content: "High-performance sports car engines operate under immense thermal pressure. Over time, friction and fuel dilution can lead to subtle cylinder wall scoring. In this guide, our master technical director walks through the exact diagnostic steps to preserve your engine...",
    author: {
      name: "Alexander Thorne",
      role: "Master Technical Director",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
    },
    category: "Technical Guide",
    readTime: "5 Min Read",
    publishDate: "July 18, 2026",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1000&q=80",
    featured: true
  },
  {
    id: "2",
    slug: "carbon-ceramic-vs-steel-brakes-comparison",
    title: "Carbon Ceramic Matrix vs Steel Brakes: Real-World Cost & Performance",
    excerpt: "Should you upgrade to carbon-ceramic brakes? We analyze thermal fade resistance, unsprung weight savings, and replacement lifespans.",
    content: "When configuring or servicing a supercar, braking choice defines track feel and maintenance costs. While carbon ceramic matrix discs offer virtually zero brake fade and lower unsprung weight, proper thermal management is crucial...",
    author: {
      name: "Henrik Lindqvist",
      role: "Chassis Lead",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80"
    },
    category: "Performance Tuning",
    readTime: "7 Min Read",
    publishDate: "July 10, 2026",
    image: "https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "3",
    slug: "ceramic-coating-maintenance-tips",
    title: "How to Maintain Your 9H Nano Ceramic Coating Like a Pro",
    excerpt: "Maximize the hydrophobic gloss and self-cleaning performance of your ceramic coating with these 5 maintenance rules.",
    content: "Investing in a 9H Gtechniq or Ceramic Pro coating shields your vehicle's paintwork against etching and UV oxidation. However, washing techniques dictate whether the surface maintains its glass-like hydrophobicity for years to come...",
    author: {
      name: "Sophia Martinez",
      role: "Detailing Studio Director",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80"
    },
    category: "Detailing",
    readTime: "4 Min Read",
    publishDate: "June 28, 2026",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1000&q=80"
  }
];

export const FAQS = [
  {
    question: "Does servicing my vehicle at ViGan Automotive void my factory manufacturer warranty?",
    answer: "Absolutely not. Under the federal Magnuson-Moss Warranty Act, vehicle owners have the legal right to service their vehicles at independent certified facilities without voiding factory warranties. We use genuine OEM parts, approved lubricants, and log all service interval records to factory databases."
  },
  {
    question: "How does your digital video health report work?",
    answer: "During every service, our master technician performs a 50-point inspection while recording a high-definition video walking around and underneath your vehicle. You receive an instant SMS text link with the video, measurements for brake pads and tire depth, and transparent recommendations before any work begins."
  },
  {
    question: "Do you provide complimentary loaner cars or concierge transportation?",
    answer: "Yes. We offer complimentary current-model luxury loaner vehicles (Porsche Macan, Audi Q7, Mercedes E-Class) for repairs lasting over 2 hours. We also offer enclosed flatbed vehicle pickup and drop-off transport within a 50-mile radius."
  },
  {
    question: "What warranty do you offer on parts and labor?",
    answer: "All repairs performed at ViGan Automotive are backed by our industry-leading 3-Year / 36,000-Mile Nationwide Parts & Labor Warranty. Exotic ceramic coatings come with up to a 7-Year guarantee."
  },
  {
    question: "Can I bring my vehicle in for track-day prep and custom suspension setups?",
    answer: "Yes. Our facility features corner weighting scales, Hunter HawkEye 3D laser alignment, and motorsport telemetry equipment to dial in track camber, caster, toe, and brake fluid upgrades."
  }
];

export const STATS = [
  { value: "18,500+", label: "Exotic & Luxury Vehicles Serviced" },
  { value: "99.9%", label: "Verified Client Satisfaction" },
  { value: "15+", label: "OEM Factory Master Certifications" },
  { value: "3 Years", label: "Nationwide Warranty On All Repairs" }
];

export const TIMELINE = [
  { year: "2010", title: "Foundation in Motorsport", desc: "Founded as an elite GT racing preparation workshop specializing in Porsche 911 GT3 Cup cars." },
  { year: "2015", title: "OEM Service Center Expansion", desc: "Expanded into a 25,000 sq. ft. state-of-the-art facility featuring 12 climate-controlled service bays." },
  { year: "2020", title: "Advanced Electrical & Telemetry Lab", desc: "Invested $2M+ into factory PIWIS III, XENTRY, and ISTA+ OEM diagnostic suites." },
  { year: "2024", title: "Ceramic & Detailing Cleanroom", desc: "Opened a positive-pressure climate-controlled cleanroom for XPEL PPF and 9H ceramic coatings." },
  { year: "Present", title: "The Standard of Luxury Service", desc: "Serving over 1,500 luxury automotive enthusiasts annually with 5-star concierge excellence." }
];
