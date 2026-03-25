import Link from "next/link";
import { ArrowRight, CheckCircle, Upload, Zap } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <section className="py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-10 blur-3xl bg-green-300 rounded-full w-96 h-96 top-20 left-1/2 transform -translate-x-1/2 animate-pulse" />
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-green-600 drop-shadow-sm">
            Protect Your Wheat,<br />Secure Your Harvest
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-600 mb-12 leading-relaxed">
            Detect early signs of Rust, Mildew, and Viruses instantly using advanced AI computer vision. 
            Empowering farmers with real-time disease diagnosis.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/detect">
              <button className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                Start Analysis <ArrowRight className="h-5 w-5" />
              </button>
            </Link>
            <Link href="#features">
              <button className="px-8 py-4 bg-white hover:bg-green-50 text-green-700 border border-green-200 rounded-full font-bold text-lg shadow-sm hover:shadow-md transition-all w-full sm:w-auto">
                Learn More
              </button>
            </Link>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: Upload, 
              title: "Simple Upload", 
              desc: "Just snap a photo or upload an image. No complex setup needed." 
            },
            { 
              icon: Zap, 
              title: "Instant Results", 
              desc: "Get analysis in seconds using our cloud-hosted YOLOv8 model." 
            },
            { 
              icon: CheckCircle, 
              title: "Accurate Diagnosis", 
              desc: "Detects Leaf Rust, Powdery Mildew, and BYDV with high precision." 
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-green-50 group hover:-translate-y-1 duration-300 transform">
              <div className="h-14 w-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
                <feature.icon className="h-7 w-7 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </section>

        {/* Stats Section */}
        <div className="my-20 bg-green-900 rounded-3xl p-12 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
           <h2 className="text-3xl md:text-5xl font-bold mb-12 relative z-10">Trusted by Research</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              <div>
                <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">95%</div>
                <div className="text-green-100/80 font-medium">Detection Accuracy</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">&lt;1s</div>
                <div className="text-green-100/80 font-medium">Processing Time</div>
              </div>
              <div>
                 <div className="text-4xl md:text-5xl font-extrabold text-green-300 mb-2">3+</div>
                 <div className="text-green-100/80 font-medium">Major Diseases</div>
              </div>
           </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
