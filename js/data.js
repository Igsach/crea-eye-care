/* =========================================================================
   CREA EYE CARE — STRUCTURED DEMONSTRATION DATA
   IMPORTANT: Fictional specialized ophthalmology & vision care centre demo.
   All doctors, credentials, services, schedules, and availability slots are
   synthetic demonstration content unless independently verified.
   ========================================================================= */

window.CREA_EYE_DATA = {
  centre: {
    name: "Crea Eye Care",
    tagline: "See the World Clearly. Experience Better Eye Care.",
    phone: "+91 20 0000 7200 (Demo)",
    whatsapp: "919000072000",
    email: "appointments@creaeyecare-demo.example",
    address: "Suite 201, Vision Square, Medicity Boulevard, Demo City 411001",
    hours: "Mon – Sat: 9:00 AM – 7:30 PM (Demo OPD Hours)"
  },

  specialists: [
    {
      id: "dr-ananya-kulkarni",
      name: "Dr. Ananya Kulkarni (Demo)",
      qualification: "Fictional Demo Credentials: MS (Ophthalmology), Fellowship in Cataract & Anterior Segment",
      specialization: "Cataract & Anterior Segment Care",
      category: "cataract",
      experience: "14 Years (Fictional Demo)",
      schedule: "Mon – Sat • 10:00 AM – 2:30 PM (Demo)",
      bio: "Fictional demonstration profile illustrating a senior anterior segment ophthalmologist focused on structured cataract evaluations, biometry planning, and clear patient counselling.",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
      availability: {
        "Monday": ["10:00 AM", "11:00 AM", "12:30 PM", "02:00 PM"],
        "Wednesday": ["10:30 AM", "11:30 AM", "01:30 PM"],
        "Friday": ["10:00 AM", "12:00 PM", "02:00 PM"]
      }
    },
    {
      id: "dr-rahul-deshmukh",
      name: "Dr. Rahul Deshmukh (Demo)",
      qualification: "Fictional Demo Credentials: MS (Ophthalmology), Fellowship in Cornea & Refractive Surgery",
      specialization: "Cornea & Refractive Evaluation (LASIK Consultations)",
      category: "cornea-lasik",
      experience: "12 Years (Fictional Demo)",
      schedule: "Mon – Fri • 11:00 AM – 4:30 PM (Demo)",
      bio: "Fictional demonstration profile representing a cornea and refractive specialist dedicated to thorough corneal topography screening, dry-eye optimization, and candid suitability assessments.",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
      availability: {
        "Monday": ["11:00 AM", "12:30 PM", "03:00 PM"],
        "Tuesday": ["11:30 AM", "02:00 PM", "04:00 PM"],
        "Thursday": ["11:00 AM", "01:00 PM", "03:30 PM"]
      }
    },
    {
      id: "dr-meera-nair",
      name: "Dr. Meera Nair (Demo)",
      qualification: "Fictional Demo Credentials: MS (Ophthalmology), Fellowship in Vitreo-Retinal Services",
      specialization: "Medical & Surgical Retina Care",
      category: "retina",
      experience: "15 Years (Fictional Demo)",
      schedule: "Tue – Sat • 10:00 AM – 3:30 PM (Demo)",
      bio: "Fictional demonstration profile highlighting a vitreo-retinal specialist focused on diabetic eye screening, macular OCT evaluation, and retinal health education.",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
      availability: {
        "Tuesday": ["10:00 AM", "11:30 AM", "02:30 PM"],
        "Thursday": ["10:30 AM", "12:00 PM", "03:00 PM"],
        "Saturday": ["10:00 AM", "11:30 AM", "01:00 PM"]
      }
    },
    {
      id: "dr-vikram-joshi",
      name: "Dr. Vikram Joshi (Demo)",
      qualification: "Fictional Demo Credentials: MS (Ophthalmology), Fellowship in Glaucoma",
      specialization: "Glaucoma Diagnostics & Optic Nerve Care",
      category: "glaucoma",
      experience: "13 Years (Fictional Demo)",
      schedule: "Mon – Sat • 09:30 AM – 2:00 PM (Demo)",
      bio: "Fictional demonstration profile representing a glaucoma specialist focusing on early intraocular pressure screening, visual field perimetry, and long-term optic nerve monitoring.",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
      availability: {
        "Monday": ["09:30 AM", "11:00 AM", "01:30 PM"],
        "Wednesday": ["10:00 AM", "12:00 PM", "01:30 PM"],
        "Saturday": ["09:30 AM", "11:30 AM"]
      }
    },
    {
      id: "dr-sneha-patil",
      name: "Dr. Sneha Patil (Demo)",
      qualification: "Fictional Demo Credentials: MS (Ophthalmology), Fellowship in Paediatric Ophthalmology & Strabismus",
      specialization: "Paediatric Eye Care & Binocular Vision",
      category: "paediatric",
      experience: "10 Years (Fictional Demo)",
      schedule: "Mon – Sat • 10:30 AM – 4:00 PM (Demo)",
      bio: "Fictional demonstration profile showcasing a child-friendly paediatric ophthalmologist skilled in gentle refractive evaluations, amblyopia screening, and eye-alignment care.",
      img: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80",
      availability: {
        "Tuesday": ["10:30 AM", "12:00 PM", "03:00 PM"],
        "Wednesday": ["11:00 AM", "02:30 PM", "03:30 PM"],
        "Friday": ["10:30 AM", "01:00 PM", "03:00 PM"]
      }
    },
    {
      id: "dr-arjun-menon",
      name: "Dr. Arjun Menon (Demo)",
      qualification: "Fictional Demo Credentials: DNB (Ophthalmology), Comprehensive Vision Care",
      specialization: "Comprehensive Eye Examinations & Ocular Surface",
      category: "general",
      experience: "9 Years (Fictional Demo)",
      schedule: "Mon – Sat • 09:30 AM – 6:00 PM (Demo)",
      bio: "Fictional demonstration profile representing a comprehensive ophthalmologist performing routine vision checks, digital eye-strain assessments, and preventive eye screenings.",
      img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
      availability: {
        "Monday": ["09:30 AM", "11:30 AM", "04:00 PM", "05:30 PM"],
        "Thursday": ["10:00 AM", "12:30 PM", "04:30 PM"],
        "Saturday": ["10:00 AM", "12:00 PM", "03:00 PM"]
      }
    }
  ],

  treatments: [
    {
      id: "cataract-services",
      category: "surgical",
      name: "Cataract Services",
      icon: "👁️",
      short: "Structured cataract evaluation, optical biometry measurements, and personalized lens counselling (Demo).",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-ananya-kulkarni",
      overview: "Cataracts occur when the eye's natural crystalline lens becomes cloudy over time, often causing blurred vision, glare around lights, or faded colors. At Crea Eye Care (Demo), our Cataract Services focus on thorough diagnostic assessment, transparent counselling on intraocular lens (IOL) options suited to daily visual habits, and structured post-visit follow-up.",
      process: [
        "Detailed visual acuity check and refraction assessment",
        "Slit-lamp biomicroscopy examination to grade lens clouding",
        "Dilated retinal fundus evaluation to check underlying retinal health",
        "Non-contact optical biometry to measure eye length and corneal curvature for lens calculation",
        "One-on-one specialist discussion covering visual goals and care options"
      ],
      technology: [
        "High-Definition Slit-Lamp Biomicroscope (Demo Spec)",
        "Non-Contact Optical Biometer for IOL Power Calculation",
        "Specular Microscope & Corneal Topography Screening"
      ],
      preparation: [
        "Bring your current eyeglasses and any prior eye prescriptions or medical records.",
        "Pupil-dilating drops are commonly used during evaluation and cause temporary near-vision blur and light sensitivity for 3–4 hours; arrange for someone to accompany you or drive you home.",
        "Bring a list of current systemic medications (such as blood pressure, diabetes, or blood-thinning medicines)."
      ],
      faqs: [
        { q: "How long does a cataract evaluation appointment take?", a: "Typically 60 to 90 minutes, allowing time for pupil dilation, optical biometry measurements, and specialist consultation." },
        { q: "Will I be able to drive right after the checkup?", a: "Because dilating drops temporarily blur near focus and increase glare sensitivity, it is advisable not to drive immediately after a dilated exam." }
      ]
    },
    {
      id: "lasik-consultation",
      category: "refractive",
      name: "LASIK Consultation",
      icon: "✨",
      short: "Multi-parameter corneal mapping and candidacy evaluation for laser vision correction (Demo).",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-rahul-deshmukh",
      overview: "A LASIK Consultation at Crea Eye Care (Demo) is a comprehensive diagnostic screening designed to evaluate whether laser vision correction is clinically appropriate for your eyes. Rather than a one-size-fits-all approach, our specialists assess corneal thickness, surface curvature, tear-film stability, and prescription stability before discussing suitable options.",
      process: [
        "Verification of stable refractive prescription over at least 12 months",
        "3D corneal tomography and pachymetry (corneal thickness measurement)",
        "Pupil size measurement under dim and bright lighting conditions",
        "Tear-film osmolarity and ocular surface evaluation for dryness",
        "Dilated retinal check and candid specialist counselling on suitability and alternatives"
      ],
      technology: [
        "Scheimpflug 3D Corneal Tomographer (Demo Spec)",
        "Anterior Segment OCT & Pachymetry Analyzer",
        "Digital Wavefront Aberrometer & Tear-Film Analyzer"
      ],
      preparation: [
        "Stop wearing soft contact lenses for at least 3–7 days (and rigid gas-permeable lenses for 2–3 weeks) prior to evaluation, as contact lenses temporarily alter corneal shape.",
        "Bring past eyeglass prescriptions to help verify prescription stability.",
        "Expect pupil dilation during the comprehensive screening; bring sunglasses and arrange return transport."
      ],
      faqs: [
        { q: "Is everyone eligible for LASIK?", a: "No. Factors such as thin corneas, irregular corneal topography, unstable prescriptions, or certain ocular surface conditions may make other options safer. Careful diagnostic screening determines individual suitability." },
        { q: "Why must I remove contact lenses before the consultation?", a: "Contact lenses gently press on the cornea and can temporarily change its curvature measurements; resting the eyes without lenses ensures accurate diagnostic mapping." }
      ]
    },
    {
      id: "retina-care",
      category: "medical",
      name: "Retina Care",
      icon: "🔬",
      short: "High-resolution retinal imaging and management for diabetic eye conditions and macular health (Demo).",
      img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-meera-nair",
      overview: "The retina is the light-sensitive tissue lining the back of the eye that sends visual signals to the brain. Crea Eye Care's Retina Care service (Demo) focuses on early detection and structured monitoring of diabetic retinopathy, age-related macular changes, retinal tears, and floaters using non-invasive cross-sectional imaging.",
      process: [
        "Visual acuity and Amsler grid central-vision screening",
        "Pupil dilation for wide-field stereoscopic fundus examination",
        "Optical Coherence Tomography (OCT) cross-sectional macular scan",
        "Wide-field digital fundus photography for baseline documentation",
        "Clear explanation of findings and coordinated follow-up intervals"
      ],
      technology: [
        "Spectral-Domain Optical Coherence Tomography (SD-OCT)",
        "Ultra-Widefield Digital Fundus Camera (Demo Spec)",
        "Ophthalmic B-Scan Ultrasonography"
      ],
      preparation: [
        "Dilating eye drops are essential for thorough retinal examination; plan for 3–4 hours of temporary near blur and light sensitivity.",
        "Bring sunglasses for comfort when stepping outdoors after your visit.",
        "If you have diabetes or hypertension, bring recent HbA1c or blood pressure records."
      ],
      faqs: [
        { q: "How often should individuals with diabetes get a dilated retinal exam?", a: "Routine annual dilated eye examinations—or more frequent monitoring if recommended by an ophthalmologist—help detect early retinal changes before noticeable vision symptoms appear." },
        { q: "Is an OCT scan painful?", a: "No. Optical Coherence Tomography is completely non-contact and uses light waves to capture detailed retinal layers within seconds." }
      ]
    },
    {
      id: "glaucoma-services",
      category: "medical",
      name: "Glaucoma Services",
      icon: "🩺",
      short: "Optic nerve imaging, eye-pressure profiling, and visual field monitoring (Demo).",
      img: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-vikram-joshi",
      overview: "Glaucoma encompasses a group of eye conditions that can gradually affect the optic nerve, often without early warning symptoms. Our Glaucoma Services (Demo) emphasize early baseline screening, accurate intraocular pressure measurement, drainage-angle assessment, and serial visual field tracking to help preserve functional vision over time.",
      process: [
        "Goldmann applanation tonometry for accurate intraocular pressure (IOP) measurement",
        "Ultrasonic or optical pachymetry to measure central corneal thickness",
        "Gonioscopy to examine the eye's fluid drainage angle",
        "Computerized automated visual field perimetry testing",
        "Optic nerve head OCT imaging and individualized monitoring plan"
      ],
      technology: [
        "Goldmann Applanation Tonometer",
        "Humphrey-Style Automated Visual Field Perimeter (Demo Spec)",
        "Optic Nerve Retinal Nerve Fiber Layer (RNFL) OCT"
      ],
      preparation: [
        "Continue taking any prescribed eye drops at your usual times unless specifically instructed otherwise.",
        "Bring previous visual field printouts, OCT scans, and a list of all current eye drops.",
        "Allow 60–90 minutes so computerized visual field testing can be performed unhurriedly."
      ],
      faqs: [
        { q: "Why is glaucoma sometimes called a silent condition?", a: "Many forms of open-angle glaucoma develop slowly and affect peripheral side vision first, so regular comprehensive eye exams are key to early detection." }
      ]
    },
    {
      id: "paediatric-eye-care",
      category: "paediatric",
      name: "Paediatric Eye Care",
      icon: "👶",
      short: "Gentle vision screening, refractive care, and eye-alignment evaluation for infants and children (Demo).",
      img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-sneha-patil",
      overview: "Healthy visual development in childhood supports reading, classroom learning, and coordination. Crea Eye Care's Paediatric Eye Care service (Demo) provides a calm, child-friendly environment for age-adapted vision testing, cycloplegic refraction, lazy eye (amblyopia) screening, and strabismus (eye alignment) evaluations.",
      process: [
        "Age-appropriate visual acuity testing (picture charts, matching symbols, or letter charts)",
        "Ocular alignment, eye-tracking, and binocular depth-perception assessment",
        "Cycloplegic eye drops when indicated for accurate focusing measurement in children",
        "Healthy optic nerve and retinal check",
        "Parent-friendly guidance on eyeglasses, screen habits, and follow-up schedules"
      ],
      technology: [
        "Handheld Paediatric Autorefractor & Photoscreener (Demo Spec)",
        "Child-Friendly Digital Acuity Charts",
        "Prism & Binocular Vision Evaluation Kit"
      ],
      preparation: [
        "Schedule appointments during a time of day when your child is well-rested and fed.",
        "Bring your child's current glasses, school vision screening notes, or favourite small comfort toy.",
        "If cycloplegic focusing drops are required, near vision may remain slightly blurred for several hours afterward."
      ],
      faqs: [
        { q: "Can young children who do not yet know the alphabet have an eye exam?", a: "Yes. Paediatric specialists use picture matching, preferential looking techniques, and objective light-reflex instruments that do not require reading letters." }
      ]
    },
    {
      id: "cornea-services",
      category: "surgical",
      name: "Cornea Services",
      icon: "💧",
      short: "Diagnostic evaluation for dry eye, corneal infections, keratoconus, and ocular surface health (Demo).",
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-rahul-deshmukh",
      overview: "The cornea is the clear, dome-shaped front window of the eye responsible for focusing incoming light. Our Cornea Services (Demo) provide detailed diagnostic evaluation for ocular surface dryness, allergic conjunctivitis, corneal abrasions or infections, and corneal ectasia conditions such as keratoconus.",
      process: [
        "Detailed ocular surface and tear-film break-up evaluation",
        "High-magnification slit-lamp examination with diagnostic staining",
        "Corneal topography and elevation mapping",
        "Endothelial cell density assessment when indicated",
        "Structured treatment and lubrication care plan"
      ],
      technology: [
        "Placido & Scheimpflug Corneal Topographer (Demo Spec)",
        "Non-Contact Specular Microscope",
        "Digital Anterior Segment Photography"
      ],
      preparation: [
        "Bring all lubricating drops, prescription eye drops, and contact lens cases/solutions you currently use.",
        "If you wear contact lenses, bring your eyeglasses so lenses can be removed during corneal examination."
      ],
      faqs: [
        { q: "What symptoms warrant a corneal or ocular surface check?", a: "Persistent grittiness, redness, light sensitivity, watering, blurred vision, or discomfort with contact lens wear should be evaluated promptly by an eye specialist." }
      ]
    },
    {
      id: "general-eye-checkup",
      category: "preventive",
      name: "General Eye Checkup",
      icon: "👓",
      short: "Routine vision testing, eyeglass prescription updates, and digital eye-strain assessment (Demo).",
      img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-arjun-menon",
      overview: "A General Eye Checkup at Crea Eye Care (Demo) is ideal for routine vision updates, computer-related eye fatigue, mild dryness, and periodic preventive screening. Our optometrists and ophthalmologists work together to verify accurate refractive prescriptions and check front-of-eye and eye-pressure health.",
      process: [
        "Visual history review (work screen habits, reading distance, driving needs)",
        "Objective autorefraction and subjective phoropter refraction",
        "Eye-pressure screening and anterior segment slit-lamp check",
        "Updated eyeglass prescription and ergonomic visual hygiene tips"
      ],
      technology: [
        "Automated Lensmeter & Digital Phoropter (Demo Spec)",
        "Non-Contact Air-Puff Tonometer",
        "LED Slit-Lamp Biomicroscope"
      ],
      preparation: [
        "Bring all pairs of glasses you currently use (distance, reading, or computer glasses).",
        "Most routine refraction visits take 30–45 minutes unless pupil dilation is advised."
      ],
      faqs: [
        { q: "How often should adults have a routine eye checkup?", a: "Adults with no symptoms generally benefit from a routine check every 1 to 2 years, or annually if wearing prescription lenses or over age 40." }
      ]
    },
    {
      id: "comprehensive-eye-examination",
      category: "preventive",
      name: "Comprehensive Eye Examination",
      icon: "🔍",
      short: "Complete head-to-back ophthalmic evaluation covering refraction, eye pressure, cornea, lens, and retina (Demo).",
      img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=900&q=80",
      specialistId: "dr-arjun-menon",
      overview: "Our Comprehensive Eye Examination (Demo) goes beyond reading an eye chart to evaluate the overall health of your entire visual system. Recommended for annual baseline wellness, adults over 40, and patients with diabetes, hypertension, or family history of eye conditions.",
      process: [
        "Complete medical, family ocular, and visual lifestyle history",
        "Distance and near visual acuity with precision refraction",
        "Pupil reflex, eye muscle motility, and peripheral visual field screening",
        "Intraocular pressure measurement and anterior segment slit-lamp exam",
        "Dilated stereoscopic examination of the optic nerve, macula, and peripheral retina"
      ],
      technology: [
        "Integrated Digital Refraction Suite (Demo Spec)",
        "Goldmann Tonometry & Digital Fundus Imaging",
        "Macular & Optic Nerve OCT (when clinically indicated)"
      ],
      preparation: [
        "Plan for approximately 60–75 minutes to allow comfortable pupil dilation.",
        "Bring sunglasses and arrange a ride home, as dilating drops temporarily cause light sensitivity and blurred near vision.",
        "Carry current eyeglasses and a list of systemic medications."
      ],
      faqs: [
        { q: "What is the difference between a General Checkup and a Comprehensive Eye Exam?", a: "A General Checkup focuses primarily on vision clarity and eyeglass prescription, while a Comprehensive Eye Exam includes dilated evaluation of the optic nerve, retina, and internal eye structures." }
      ]
    }
  ],

  examinations: [
    { name: "Precision Refraction & Binocular Balance", desc: "Computerized autorefraction paired with subjective refinement for comfortable distance, intermediate, and near prescriptions." },
    { name: "Dilated Retinal & Optic Nerve Evaluation", desc: "Thorough stereoscopic examination of the macula, retinal vessels, and optic disc to screen for silent ocular conditions." },
    { name: "Intraocular Pressure & Glaucoma Screening", desc: "Non-contact and applanation tonometry combined with corneal thickness checks for accurate pressure profiling." },
    { name: "Digital Eye Strain & Tear-Film Assessment", desc: "Evaluation of blink dynamics, tear stability, and ergonomic lens options for screen-intensive lifestyles." },
    { name: "Paediatric & School Vision Screening", desc: "Age-adapted acuity, eye-alignment, and depth-perception checks designed for growing children." },
    { name: "Diabetic Eye Screening Protocol", desc: "Structured annual retinal imaging and macular OCT screening coordinated with primary diabetes care." }
  ],

  technology: [
    {
      name: "Spectral-Domain Optical Coherence Tomography (SD-OCT)",
      tag: "Retina & Glaucoma Imaging",
      img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
      desc: "Captures micron-level cross-sectional images of retinal layers and the optic nerve head without touching the eye (Demo specification)."
    },
    {
      name: "Scheimpflug 3D Corneal Tomographer",
      tag: "Cornea & LASIK Screening",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      desc: "Maps anterior and posterior corneal elevation and corneal thickness across thousands of data points for refractive and keratoconus evaluation."
    },
    {
      name: "Non-Contact Optical Biometer",
      tag: "Cataract Lens Planning",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      desc: "Measures axial eye length, keratometry, and anterior chamber depth with light-based precision to assist intraocular lens selection."
    },
    {
      name: "Automated Visual Field Perimeter",
      tag: "Neuro & Glaucoma Diagnostics",
      img: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=800&q=80",
      desc: "Maps central and peripheral visual sensitivity to monitor optic nerve and neurological visual pathways over time."
    },
    {
      name: "Ultra-Widefield Digital Fundus Camera",
      tag: "Retinal Documentation",
      img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80",
      desc: "Documents wide-angle retinal photographs so specialists can compare changes clearly across follow-up visits."
    },
    {
      name: "Digital Slit-Lamp & Anterior Imaging Suite",
      tag: "Clinical Examination",
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
      desc: "High-clarity LED illumination and digital capture enabling clear visual explanations for patients and families."
    }
  ],

  facilities: [
    { name: "Calm, Glare-Controlled Consultation Suites", tag: "Patient Comfort", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", desc: "Thoughtfully lit examination rooms designed to minimize glare for dilated and light-sensitive patients." },
    { name: "Dedicated Diagnostic Imaging Wing", tag: "Streamlined Flow", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80", desc: "OCT, corneal topography, biometry, and visual field rooms arranged in a smooth single-floor circuit." },
    { name: "Day-Care Ophthalmic Procedure Suite (Demo)", tag: "Sterile Standards", img: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80", desc: "HEPA-filtered sterile day-care theatre layout with calm pre- and post-procedure recovery lounges (Demo showcase)." },
    { name: "Paediatric Vision & Play Corner", tag: "Family Friendly", img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80", desc: "Welcoming waiting area and child-sized diagnostic seating designed to help young patients feel relaxed." },
    { name: "Optical & Low-Vision Guidance Desk", tag: "Vision Aids", img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=800&q=80", desc: "Dispensing guidance for prescription lenses, protective UV eyewear, and low-vision magnifiers." },
    { name: "Accessible Campus & Wheelchair Support", tag: "Accessibility", img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80", desc: "Step-free entry, wide corridors, clear high-contrast signage, and attentive patient escorts." }
  ],

  testimonials: [
    { name: "Mr. Arvind Deshpande (Demo Patient)", service: "Cataract Evaluation", text: "Every diagnostic step was explained calmly before any drops were used. The optical biometry and lens discussion gave our family complete clarity." },
    { name: "Ms. Ritu Sharma (Demo Patient)", service: "LASIK Consultation", text: "I appreciated how thorough and honest the corneal mapping consultation was—every measurement was shown on screen with zero pressure." },
    { name: "Mrs. Kavita & Mr. Rohit Nair (Demo Parents)", service: "Paediatric Eye Care", text: "Our six-year-old was nervous at first, but the paediatric specialist turned the vision check into a fun picture game." },
    { name: "Mr. Suresh Kulkarni (Demo Patient)", service: "Comprehensive Retina & Glaucoma Check", text: "Having refraction, OCT imaging, and the specialist review smoothly coordinated on one floor made the entire visit effortless." }
  ],

  blog: [
    {
      id: "digital-eye-strain-guide",
      category: "Preventive Care",
      date: "30 Nov 2026",
      readTime: "4 min read",
      title: "The 20-20-20 Habit & Ergonomic Tips for Everyday Screen Comfort",
      img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      excerpt: "Prolonged focus on digital displays reduces blink rates and fatigues focusing muscles. Learn simple daily habits that support tear-film comfort.",
      content: "When concentrating on laptops or smartphones, our natural blink rate often drops by nearly half, leading to tear evaporation, burning, or fluctuating blur. Following the 20-20-20 rule—every 20 minutes, looking at an object at least 20 feet away for 20 seconds—allows the eye's focusing ciliary muscles to relax. Positioning screens slightly below eye level and avoiding direct air-conditioning drafts toward the face also helps maintain ocular surface comfort."
    },
    {
      id: "preparing-for-dilated-exam",
      category: "Patient Guide",
      date: "22 Nov 2026",
      readTime: "3 min read",
      title: "What to Expect During a Dilated Comprehensive Eye Examination",
      img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      excerpt: "Understanding why pupil-dilating drops are used and how to prepare for a comfortable visit.",
      content: "Dilating eye drops gently widen the pupil so your ophthalmologist can examine the crystalline lens, optic nerve, and peripheral retina in clear detail. Drops typically take 20 to 30 minutes to work, and effects gradually wear off over 3 to 4 hours. Bringing UV-blocking sunglasses and arranging a companion to drive you home ensures a safe, comfortable experience."
    },
    {
      id: "diabetic-eye-wellness",
      category: "Retina Health",
      date: "14 Nov 2026",
      readTime: "5 min read",
      title: "Why Regular Retinal Screening Matters for People Living with Diabetes",
      img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
      excerpt: "Early diabetic retinal changes rarely cause pain or immediate blur—making scheduled dilated exams essential.",
      content: "Fluctuations in blood sugar over time can affect delicate retinal blood vessels without producing noticeable early symptoms. Scheduled dilated eye exams and non-invasive OCT imaging allow ophthalmologists to detect subtle changes early and coordinate timely care alongside your diabetes physician."
    },
    {
      id: "children-outdoor-play-vision",
      category: "Paediatric Vision",
      date: "04 Nov 2026",
      readTime: "4 min read",
      title: "Outdoor Daylight & Early Eye Checks: Supporting Healthy Childhood Vision",
      img: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
      excerpt: "Balancing near study time with outdoor daylight play and timely school-age eye screenings.",
      content: "Children rarely complain about blurry vision because they assume everyone sees the way they do. Signs such as squinting, sitting very close to screens, or tilting the head warrant a gentle paediatric eye evaluation. Encouraging daily outdoor play in natural daylight also supports healthy visual development."
    }
  ],

  faqs: [
    { q: "Is Crea Eye Care a real clinic or a demonstration website?", a: "Crea Eye Care is a fictional specialized ophthalmology and vision care centre created as a presentation-ready demonstration website. All doctors, credentials, schedules, and availability slots are fictional demo content." },
    { q: "What should I bring to my eye consultation?", a: "Please carry all current eyeglasses (distance, reading, or computer pairs), previous eye prescriptions or scan reports, a list of current eye drops or systemic medicines, and sunglasses in case pupil dilation is performed." },
    { q: "Will my pupils be dilated during my visit?", a: "Comprehensive eye exams, cataract evaluations, and retina consultations commonly include pupil-dilating drops. These cause temporary light sensitivity and blurred near vision for 3–4 hours, so we recommend arranging return transport." },
    { q: "How should I prepare for a LASIK consultation?", a: "If you wear contact lenses, discontinue soft lenses for at least 3–7 days (or rigid gas-permeable lenses for 2–3 weeks) before your evaluation so corneal curvature measurements are accurate." },
    { q: "Do you offer eye checkups for young children?", a: "Yes, our Paediatric Eye Care demo service showcases age-appropriate vision testing using picture charts and objective screening tools suitable even for pre-verbal children." }
  ]
};
