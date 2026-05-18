import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Sprout,
  Target,
  Users,
  Microscope,
  Github,
  Linkedin,
  Mail,
  Award,
  Leaf,
  Wheat,
  FlaskConical,
} from "lucide-react";

const teamMembers = [
  {
    name: "Muhammad Amir Khan",
    role: "Applied Physics Graduate",
    bio: "Applied Physics graduate with specialization in Electronics, having hands-on experience in industrial automation, embedded systems, and electronics maintenance. Skilled in circuit design, PCB testing, microcontroller programming, and tools such as MATLAB, Proteus, Python, Multisim, and Arduino IDE. Passionate about technology, problem-solving, and developing innovative solutions through AI, signal processing, and embedded projects.",
    image: "/amir_photo.jpeg",
    github: "#",
    linkedin: "#",
    email: "amir@example.com",
  },
  {
    name: "Moiz-ur-Rehman",
    role: "Applied Physics Graduate",
    bio: "Applied Physics graduate specializing in Electronics with practical exposure to industrial automation, electronics systems, troubleshooting, and embedded technologies. Experienced in circuit analysis, PCB testing, and technical tools including MATLAB, Proteus, Python, Multisim, and Arduino IDE. Passionate about innovation, AI, automation, and solving real-world problems through technology.",
    image: "/moiz_photo.png",
    github: "https://github.com/Rehman-Moizur",
    linkedin: "#",
    email: "moiz@example.com",
  },
];

const crops = [
  {
    icon: Wheat,
    name: "Wheat",
    color: "bg-yellow-50 border-yellow-100",
    iconBg: "bg-yellow-100",
    iconText: "text-yellow-600",
    diseases: [
      { name: "Leaf Rust", desc: "Fungal disease causing orange-brown pustules on leaves, reducing photosynthesis and yield." },
      { name: "Powdery Mildew", desc: "White powdery fungal growth on leaf surfaces, weakening the plant and reducing grain quality." },
      { name: "BYDV (Barley Yellow Dwarf Virus)", desc: "Viral disease spread by aphids causing yellowing, stunting, and severe yield loss." },
    ],
  },
  {
    icon: Leaf,
    name: "Rice",
    color: "bg-green-50 border-green-100",
    iconBg: "bg-green-100",
    iconText: "text-green-600",
    diseases: [
      { name: "Blast Disease", desc: "Fungal infection causing grey-white diamond-shaped lesions on leaves, neck, and panicle." },
      { name: "Brown Spot", desc: "Causes oval brown spots on leaves, reducing photosynthesis and leading to unfilled grains." },
      { name: "Bacterial Leaf Blight", desc: "Water-soaked lesions that turn yellow then white, severely affecting rice production." },
    ],
  },
  {
    icon: FlaskConical,
    name: "Corn / Maize",
    color: "bg-orange-50 border-orange-100",
    iconBg: "bg-orange-100",
    iconText: "text-orange-600",
    diseases: [
      { name: "Northern Leaf Blight", desc: "Long cigar-shaped grey-green lesions on leaves caused by fungal infection." },
      { name: "Common Rust", desc: "Reddish-brown pustules scattered on both leaf surfaces, reducing photosynthesis." },
      { name: "Gray Leaf Spot", desc: "Rectangular grey to tan lesions limited by leaf veins, causing significant yield losses." },
    ],
  },
];

const milestones = [
  {
    phase: "Phase 1",
    title: "Research & Dataset Collection",
    desc: "Collected and curated a comprehensive crop disease dataset covering diseases in Wheat, Rice, and Corn.",
  },
  {
    phase: "Phase 2",
    title: "Model Training",
    desc: "Fine-tuned YOLOv8 on our custom dataset, achieving over 95% detection accuracy through iterative training and DSP-based preprocessing.",
  },
  {
    phase: "Phase 3",
    title: "Platform Development",
    desc: "Built the full-stack web platform using Next.js and integrated the cloud-hosted AI model via REST API.",
  },
  {
    phase: "Phase 4",
    title: "Testing & Deployment",
    desc: "Conducted real-world field testing with crop images and deployed the live inference system.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">

        {/* Hero Section */}
        <section className="py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-10 blur-3xl bg-green-300 rounded-full w-96 h-96 top-10 left-1/2 transform -translate-x-1/2 animate-pulse" />
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sprout className="h-4 w-4" />
            Final Year Project — University of Karachi
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-green-600 drop-shadow-sm">
            About Growify
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-600 mb-6 leading-relaxed">
            Growify is an AI-powered crop disease detection platform built as a Final Year Project
            by students of the Department of Applied Physics, University of Karachi. Our mission is
            to empower Pakistani farmers with cutting-edge technology for early disease diagnosis
            and crop protection.
          </p>
        </section>

        {/* Mission & Technology */}
        <section className="py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-green-50 hover:shadow-xl transition-shadow hover:-translate-y-1 duration-300 transform">
            <div className="h-14 w-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <Target className="h-7 w-7 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To make advanced AI-based crop disease detection accessible to every farmer —
              regardless of technical expertise. We aim to reduce crop losses caused by undetected
              diseases in Wheat, Rice, and Corn through real-time, accurate diagnosis using
              state-of-the-art deep learning.
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-green-50 hover:shadow-xl transition-shadow hover:-translate-y-1 duration-300 transform">
            <div className="h-14 w-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <Microscope className="h-7 w-7 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">The Technology</h2>
            <p className="text-gray-600 leading-relaxed">
              Growify leverages YOLOv8, a state-of-the-art object detection model, combined with
              digital signal processing (DSP) techniques for image enhancement. Our cloud-hosted
              inference pipeline delivers results in under one second with over 95% accuracy across
              3 crops and 9 disease types.
            </p>
          </div>
        </section>

        {/* Stats Banner */}
        <div className="my-16 bg-green-900 rounded-3xl p-12 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-bold mb-12 relative z-10">Project at a Glance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">95%+</div>
              <div className="text-green-100/80 font-medium">Detection Accuracy</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">&lt;1s</div>
              <div className="text-green-100/80 font-medium">Inference Time</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">3</div>
              <div className="text-green-100/80 font-medium">Crops Covered</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">9+</div>
              <div className="text-green-100/80 font-medium">Diseases Detected</div>
            </div>
          </div>
        </div>

        {/* Diseases Section */}
        <section className="py-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Microscope className="h-4 w-4" />
              Disease Coverage
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Crops & Diseases We Detect</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Growify detects diseases across 3 major crops that are critical to Pakistan&apos;s agriculture and food security.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {crops.map((crop, idx) => (
              <div key={idx} className={`bg-white p-8 rounded-2xl shadow-lg border hover:shadow-xl transition-all hover:-translate-y-1 duration-300 transform ${crop.color}`}>
                <div className={`h-14 w-14 rounded-xl flex items-center justify-center mb-5 ${crop.iconBg}`}>
                  <crop.icon className={`h-7 w-7 ${crop.iconText}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{crop.name}</h3>
                <div className="space-y-4">
                  {crop.diseases.map((disease, dIdx) => (
                    <div key={dIdx} className="border-l-2 border-green-200 pl-3">
                      <p className="font-semibold text-gray-700 text-sm">{disease.name}</p>
                      <p className="text-gray-500 text-xs leading-relaxed mt-1">{disease.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Project Timeline */}
        <section className="py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Award className="h-4 w-4" />
              Development Journey
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">How We Built Growify</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-green-50 hover:shadow-xl transition-shadow hover:-translate-y-1 duration-300 transform flex gap-5">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                    {idx + 1}
                  </div>
                </div>
                <div>
                  <span className="text-xs font-bold text-green-500 uppercase tracking-widest">{milestone.phase}</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2">{milestone.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="py-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Users className="h-4 w-4" />
              The Team
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Meet the Developers</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Two passionate Applied Physics students from the University of Karachi who turned
              a research idea into a working AI platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-green-50 hover:shadow-xl transition-all hover:-translate-y-1 duration-300 transform text-center group">
                <div className="h-36 w-36 mx-auto mb-5 rounded-2xl overflow-hidden border-4 border-green-100 group-hover:border-green-400 transition-colors duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-green-600 font-semibold text-sm mb-4">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{member.bio}</p>
                <div className="flex justify-center gap-3">
                  <a href={`mailto:${member.email}`} className="h-9 w-9 bg-green-50 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors group/icon">
                    <Mail className="h-4 w-4 text-green-600 group-hover/icon:text-white transition-colors" />
                  </a>
                  <a href={member.github} className="h-9 w-9 bg-green-50 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors group/icon">
                    <Github className="h-4 w-4 text-green-600 group-hover/icon:text-white transition-colors" />
                  </a>
                  <a href={member.linkedin} className="h-9 w-9 bg-green-50 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors group/icon">
                    <Linkedin className="h-4 w-4 text-green-600 group-hover/icon:text-white transition-colors" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Supervisor Section */}
        <section className="py-8 mb-16">
          <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-3xl p-10 md:p-14 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Award className="h-4 w-4" />
                Project Supervisor
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Supervised By</h2>
              <p className="text-3xl font-extrabold text-green-200 mb-2">Mr. Abid Hussain</p>
              <p className="text-green-100/80 text-lg font-medium">Assistant Professor</p>
              <p className="text-green-100/80 text-base mt-1">Department of Applied Physics — University of Karachi</p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
