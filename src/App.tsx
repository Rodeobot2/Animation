/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Menu, 
  Star, 
  Play, 
  Box, 
  Clapperboard, 
  Globe, 
  Gamepad2,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Activity,
  Cpu,
  Layers,
  Zap
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';

const velocityData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

const skillData = [
  { name: '3D', value: 95 },
  { name: 'VFX', value: 85 },
  { name: 'UI', value: 70 },
  { name: 'Code', value: 60 },
];

export default function App() {
  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 py-8 space-y-12 relative">
      {/* Background Crosshairs */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-black"></div>
        <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-black"></div>
        <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-black"></div>
        <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-black"></div>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center relative z-10">
        <div className="flex items-center gap-4">
          <div className="brutalist-box text-xl tracking-tight">
            STUDIO.XYZ
          </div>
          <div className="tech-label hidden md:block">
            [ COORDINATES: 34.0522° N, 118.2437° W ]
          </div>
        </div>
        <button className="p-2 hover:bg-black/5 rounded-lg transition-colors">
          <Menu size={32} strokeWidth={3} />
        </button>
      </header>

      {/* Hero Section */}
      <section className="space-y-8 relative z-10">
        <div className="text-center space-y-2">
          <div className="tech-label mb-2">SYSTEM_STATUS: OPERATIONAL</div>
          <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tighter">
            3D <span className="bg-brand-yellow px-4 py-1 border-4 border-black inline-block transform -rotate-1">ANIMATION</span> &
            <br />
            DESIGN STUDIO
          </h1>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-2 brutalist-card bg-brand-yellow p-6 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 brutalist-box bg-white p-2">
              <Star className="fill-brand-yellow" size={24} />
            </div>
            
            <div className="space-y-6">
              <div className="tech-label">CORE_MISSION_v2.4</div>
              <h2 className="text-4xl md:text-5xl font-black leading-tight">
                ONE HUMAN,
                <br />
                INFINITE
                <br />
                WORLDS.
              </h2>
              <div className="space-y-4 max-w-md">
                <p className="italic font-bold text-lg leading-snug">
                  "I bridge the gap between architectural precision and cartoon soul."
                </p>
                <p className="font-medium text-sm leading-relaxed">
                  I am a solo creative director and 3D generalist specialized in bringing state vibrant, bouncing life.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="brutalist-card bg-white p-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="tech-label">PROJECT_VELOCITY_METRIC</div>
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={velocityData}>
                    <Area type="monotone" dataKey="value" stroke="#000" fill="#F4D03F" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="border-t-2 border-black pt-4 mt-4">
              <div className="flex justify-between items-end">
                <div>
                  <div className="tech-label">UPTIME</div>
                  <div className="font-black text-2xl">99.9%</div>
                </div>
                <Activity className="text-brand-yellow" size={32} strokeWidth={3} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Showreel Placeholder */}
        <div className="relative group cursor-pointer">
          <div className="absolute -top-4 -left-4 tech-label">[ VIEWPORT_01 ]</div>
          <div className="brutalist-card bg-black aspect-video overflow-hidden relative">
            <img 
              src="https://picsum.photos/seed/studio-xyz-hero/1200/675" 
              alt="Studio Showreel" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
              referrerPolicy="no-referrer"
            />
            {/* HUD Overlay */}
            <div className="absolute inset-0 p-6 pointer-events-none opacity-50">
              <div className="flex justify-between">
                <div className="tech-label">REC [●] 00:24:12:05</div>
                <div className="tech-label">FPS: 60.0</div>
              </div>
              <div className="absolute bottom-6 right-6 tech-label">ISO 800 | f/2.8</div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white border-4 border-black rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:scale-110 transition-transform">
                <Play size={40} fill="black" className="ml-2" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6">
              <div className="brutalist-box bg-brand-yellow text-sm">
                SHOWREEL 2024
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="space-y-8 relative z-10">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px bg-black/20 flex-grow"></div>
          <h3 className="text-3xl font-black uppercase tracking-widest">Capabilities</h3>
          <div className="h-px bg-black/20 flex-grow"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Box, label: "Product Animation", code: "MOD_01" },
            { icon: Clapperboard, label: "Brand Storytelling", code: "DIR_02" },
            { icon: Globe, label: "World Building", code: "ENV_03" },
            { icon: Gamepad2, label: "Cartoon Production", code: "ANI_04" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 1 : -1 }}
              className="brutalist-card p-4 flex flex-col items-start gap-4 bg-white"
            >
              <div className="w-full flex justify-between items-start">
                <div className="brutalist-box bg-brand-yellow p-2">
                  <item.icon size={24} strokeWidth={3} />
                </div>
                <div className="tech-label">{item.code}</div>
              </div>
              <span className="font-black uppercase text-sm leading-tight">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Graph Section */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="brutalist-box inline-block">TECH_STACK_ANALYSIS</div>
          <h3 className="text-4xl font-black leading-tight uppercase">
            Built on
            <br />
            Precision
          </h3>
          <p className="font-medium">
            Every frame is a calculation. We use node-based workflows to ensure infinite scalability and non-destructive creativity.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="brutalist-card p-4 bg-brand-yellow/10">
              <Cpu className="mb-2" />
              <div className="tech-label">PROCESSING</div>
              <div className="font-bold">GPU ACCELERATED</div>
            </div>
            <div className="brutalist-card p-4 bg-brand-yellow/10">
              <Layers className="mb-2" />
              <div className="tech-label">WORKFLOW</div>
              <div className="font-bold">NODE BASED</div>
            </div>
          </div>
        </div>
        
        <div className="brutalist-card p-6 bg-white h-64">
          <div className="tech-label mb-4">SKILL_DISTRIBUTION_GRAPH</div>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={skillData}>
              <XAxis dataKey="name" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#F4D03F', 
                  border: '4px solid black',
                  borderRadius: '8px',
                  fontWeight: 'bold'
                }} 
              />
              <Line 
                type="stepAfter" 
                dataKey="value" 
                stroke="#000" 
                strokeWidth={4} 
                dot={{ r: 6, fill: '#000', strokeWidth: 0 }}
                activeDot={{ r: 8, fill: '#F4D03F', stroke: '#000', strokeWidth: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex justify-between mt-2">
            {skillData.map(s => (
              <div key={s.name} className="tech-label">{s.name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="space-y-8 relative z-10">
        <div className="flex items-center gap-4">
          <h3 className="text-3xl font-black uppercase whitespace-nowrap">Selected Work ★</h3>
          <div className="h-1 bg-black flex-grow"></div>
        </div>
        
        <div className="brutalist-card p-4 md:p-6 bg-[#F9F9F5] relative">
          <div className="absolute top-2 left-2 tech-label">PROJECT_ID: CBD_01</div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="brutalist-card overflow-hidden aspect-square relative group">
              <img 
                src="https://picsum.photos/seed/cannabis-product/600/600" 
                alt="Cannabis Product Animation" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-yellow/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-brand-yellow" />
                  <span className="tech-label">FEATURED_PROJECT</span>
                </div>
                <h4 className="text-3xl font-black leading-tight uppercase">
                  Cannabis Product
                  <br />
                  Animation
                </h4>
                <p className="font-medium text-gray-700">
                  High-fidelity liquid simulation and luxury packaglization for boutique CBD brands.
                </p>
              </div>
              <div>
                <button className="brutalist-button flex items-center gap-2">
                  Learn More <Activity size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-12 pb-20 space-y-12 border-t-4 border-black relative z-10">
        <div className="text-center space-y-6">
          <div className="tech-label">TRANSMISSION_END</div>
          <h3 className="text-4xl font-black uppercase tracking-tighter">Let's Create</h3>
          <button className="brutalist-button text-xl px-12 py-4">
            Email Me
          </button>
        </div>

        <div className="flex flex-col items-center gap-8">
          <div className="flex gap-4">
            {[Instagram, Mail, Twitter, Linkedin].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="brutalist-card p-3 bg-white hover:bg-brand-yellow transition-colors"
              >
                <Icon size={24} strokeWidth={3} />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-bold uppercase text-sm border-y-4 border-black py-4 w-full">
            <a href="#" className="hover:underline underline-offset-4">Work</a>
            <a href="#" className="hover:underline underline-offset-4">Services</a>
            <a href="#" className="hover:underline underline-offset-4">About</a>
            <a href="#" className="hover:underline underline-offset-4">Contact</a>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="font-black text-lg tracking-widest">
              STUDIO.XYZ
            </div>
            <div className="tech-label">© 2024 ALL_RIGHTS_RESERVED</div>
          </div>
        </div>
      </footer>
    </div>
  );
}


