import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, Sliders, Code, Play, Eye, Settings, Plus, Box, 
  RotateCcw, Sparkles, Cpu, Shield, Check, Copy, Terminal, Move, Zap, Loader2
} from 'lucide-react';

export default function EditorPreview() {
  const [activeTab, setActiveTab] = useState('visual'); // 'visual' | 'code'
  const [selectedNode, setSelectedNode] = useState('Glass Ring');
  const [colorAccent, setColorAccent] = useState('#7C5CFC');
  const [roughness, setRoughness] = useState(15);
  const [metalness, setMetalness] = useState(85);
  const [copiedCode, setCopiedCode] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('iridescent quantum glass');
  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiCustomGlsl, setAiCustomGlsl] = useState('');

  const layersList = [
    { id: 'glass-ring', name: 'Glass Ring', type: 'Mesh (Torus)', icon: Box },
    { id: 'ambient-light', name: 'Key Light (Cyan)', type: 'SpotLight', icon: Sparkles },
    { id: 'particle-field', name: 'Particle Field', type: 'PointsNode', icon: Cpu },
    { id: 'camera', name: 'Main Camera (Perspective)', type: 'Camera', icon: Eye },
  ];

  const handleGenerateAiShader = async () => {
    setGeneratingAi(true);
    try {
      const res = await fetch('/api/ai-shader', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt, targetNode: selectedNode })
      });
      const data = await res.json();
      if (data.success && data.shader) {
        setColorAccent(data.shader.color);
        setRoughness(Math.round(data.shader.roughness * 100));
        setMetalness(Math.round(data.shader.metalness * 100));
        setAiCustomGlsl(data.shader.glsl);
      }
    } catch (err) {
      console.error('AI Shader generation error:', err);
    } finally {
      setGeneratingAi(false);
    }
  };

  const defaultGeneratedCode = `<OrbitStudio.Canvas fps={60} shadowQuality="ultra">
  <DirectionalLight position={[10, 20, 15]} intensity={1.8} color="#00D4FF" />
  <Torus
    name="${selectedNode}"
    args={[1.8, 0.4, 32, 100]}
    roughness={${(roughness / 100).toFixed(2)}}
    metalness={${(metalness / 100).toFixed(2)}}
    color="${colorAccent}"
  >
    <MeshTransmissionMaterial distortion={0.4} thickness={1.2} />
  </Torus>
  <ParticleSystem count={1500} speed={0.8} />
</OrbitStudio.Canvas>`;

  const generatedCode = aiCustomGlsl ? `${defaultGeneratedCode}\n\n${aiCustomGlsl}` : defaultGeneratedCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="editor" className="py-28 px-8 relative z-10 bg-[#050816] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-[#00D4FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-purple-500/30 text-xs font-mono text-purple-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>INTERACTIVE STUDIO ENVIRONMENT</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6 font-heading">
            Design, tweak, and export in <br />
            <span className="text-gradient-cyan">real time.</span>
          </h2>

          <p className="text-slate-300 text-lg font-sans">
            Try the interactive preview below. Select layers, adjust shaders, or switch to code mode instantly.
          </p>
        </div>

        {/* Studio Window Frame */}
        <div className="glass-panel-glow rounded-3xl border border-white/15 shadow-2xl overflow-hidden backdrop-blur-2xl bg-[#090d21]/90">
          
          {/* Top Control Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#050816]/80">
            
            {/* Window Traffic Lights */}
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline-block border-l border-white/10 pl-3">
                orbit-studio // editor_workspace.3d
              </span>
            </div>

            {/* Mode Switcher Buttons */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTab('visual')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'visual'
                    ? 'bg-[#7C5CFC] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Visual Studio</span>
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'code'
                    ? 'bg-[#7C5CFC] text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>React / JSX Code</span>
              </button>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-500/30">
                <Zap className="w-3 h-3 text-cyan-300" />
                <span>Express API: Online</span>
              </div>
            </div>
          </div>

          {/* Main Workspace Body */}
          <div className="min-h-[520px] relative">
            <AnimatePresence mode="wait">
              {activeTab === 'visual' ? (
                <motion.div
                  key="visual"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-12 h-[520px]"
                >
                  {/* Left Column: Layers Inspector */}
                  <div className="col-span-3 border-r border-white/10 bg-[#070b1c] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-white/5">
                        <span className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-cyan-400" /> Scene Graph
                        </span>
                        <Plus className="w-4 h-4 text-slate-500 hover:text-white cursor-pointer" />
                      </div>

                      <div className="space-y-2">
                        {layersList.map((layer) => {
                          const isSelected = selectedNode === layer.name;
                          return (
                            <button
                              key={layer.id}
                              onClick={() => setSelectedNode(layer.name)}
                              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-medium text-left transition-all ${
                                isSelected
                                  ? 'bg-gradient-to-r from-[#7C5CFC]/30 to-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-lg'
                                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <layer.icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                                <div>
                                  <div className="font-semibold">{layer.name}</div>
                                  <div className="text-[10px] text-slate-500 font-mono">{layer.type}</div>
                                </div>
                              </div>
                              {isSelected && (
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Stats Widget */}
                    <div className="bg-white/5 p-3 rounded-2xl border border-white/10 space-y-2">
                      <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                        <span>Polygons:</span>
                        <span className="text-white font-bold">12,480</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                        <span>Draw Calls:</span>
                        <span className="text-white font-bold">4</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                        <span>Shader Passes:</span>
                        <span className="text-cyan-400 font-bold">Bloom + Refraction</span>
                      </div>
                    </div>
                  </div>

                  {/* Center Column: Live WebGL Canvas Viewport */}
                  <div className="col-span-6 bg-[#030611] relative p-6 flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                    {/* Dynamic Interactive Object Display */}
                    <div className="relative w-64 h-64 flex items-center justify-center">
                      
                      {/* Outer Ring with selected color glow */}
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border-2 border-dashed opacity-60"
                        style={{ borderColor: colorAccent }}
                      />

                      {/* Interactive Object */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.04, 1],
                          rotateY: [0, 90, 180, 270, 360]
                        }}
                        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-48 h-48 rounded-3xl p-1 shadow-2xl relative flex items-center justify-center cursor-grab active:cursor-grabbing"
                        style={{
                          background: `linear-gradient(135deg, ${colorAccent}, #00D4FF)`,
                          boxShadow: `0 0 60px ${colorAccent}50`
                        }}
                      >
                        <div className="w-full h-full bg-[#050816]/80 rounded-[22px] backdrop-blur-xl flex flex-col items-center justify-center relative overflow-hidden">
                          <div className="absolute top-2 left-2 text-[10px] font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded">
                            {selectedNode}
                          </div>
                          
                          {/* Inner glowing core */}
                          <div 
                            className="w-20 h-20 rounded-full blur-lg opacity-80"
                            style={{ backgroundColor: colorAccent }}
                          />
                          <Box className="w-16 h-16 text-cyan-200 drop-shadow-lg z-10" />

                          <div className="absolute bottom-2 right-2 text-[10px] text-slate-400 font-mono">
                            Metal: {metalness}% | Rough: {roughness}%
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Canvas Floating Overlay Controls */}
                    <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between bg-white/5 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs">
                      <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1 text-slate-300 hover:text-white font-mono">
                          <Move className="w-3.5 h-3.5 text-cyan-400" /> Translate
                        </button>
                        <button className="flex items-center gap-1 text-slate-300 hover:text-white font-mono">
                          <RotateCcw className="w-3.5 h-3.5 text-purple-400" /> Rotate
                        </button>
                      </div>
                      <span className="text-slate-400 font-mono text-[11px]">Orbit Camera Active</span>
                    </div>
                  </div>

                  {/* Right Column: Live Properties Tweak Panel */}
                  <div className="col-span-3 border-l border-white/10 bg-[#070b1c] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-white/5">
                        <span className="flex items-center gap-2">
                          <Sliders className="w-4 h-4 text-purple-400" /> Material & Shaders
                        </span>
                      </div>

                      <div className="space-y-5">
                        {/* Selected Node Title */}
                        <div>
                          <label className="text-[11px] text-slate-400 block mb-1">Target Object</label>
                          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-cyan-300 font-mono font-bold">
                            {selectedNode}
                          </div>
                        </div>

                        {/* Color Picker */}
                        <div>
                          <label className="text-[11px] text-slate-400 block mb-2">Base Material Color</label>
                          <div className="flex items-center gap-2">
                            {[
                              { hex: '#7C5CFC', name: 'Purple' },
                              { hex: '#00D4FF', name: 'Cyan' },
                              { hex: '#3B82F6', name: 'Blue' },
                              { hex: '#EC4899', name: 'Pink' },
                              { hex: '#10B981', name: 'Emerald' },
                            ].map((c) => (
                              <button
                                key={c.hex}
                                onClick={() => setColorAccent(c.hex)}
                                className={`w-7 h-7 rounded-full transition-transform ${
                                  colorAccent === c.hex ? 'scale-125 ring-2 ring-white shadow-lg' : 'hover:scale-110'
                                }`}
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Roughness Slider */}
                        <div>
                          <div className="flex justify-between text-xs text-slate-300 mb-1 font-mono">
                            <span>Roughness</span>
                            <span className="text-cyan-400">{roughness}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={roughness}
                            onChange={(e) => setRoughness(Number(e.target.value))}
                            className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
                          />
                        </div>

                        {/* Metalness Slider */}
                        <div>
                          <div className="flex justify-between text-xs text-slate-300 mb-1 font-mono">
                            <span>Metalness</span>
                            <span className="text-cyan-400">{metalness}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={metalness}
                            onChange={(e) => setMetalness(Number(e.target.value))}
                            className="w-full accent-purple-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Bottom AI Prompt Widget connected to API */}
                    <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 p-3 rounded-2xl border border-purple-500/30">
                      <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                        <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                        <span>AI Shader Co-Pilot (Express)</span>
                      </div>
                      <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white placeholder-slate-500 mb-2 focus:outline-none focus:border-cyan-400"
                        placeholder="e.g. iridescent glass"
                      />
                      <button
                        onClick={handleGenerateAiShader}
                        disabled={generatingAi}
                        className="w-full py-1.5 rounded-xl bg-[#7C5CFC] hover:bg-[#6846f7] text-white font-semibold text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
                      >
                        {generatingAi ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
                            <span>Generating GLSL...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                            <span>Generate Shader</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 bg-[#030611] h-[520px] flex flex-col justify-between font-mono"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Terminal className="w-4 h-4 text-cyan-400" />
                        <span>Generated React Three Fiber Component</span>
                      </div>
                      <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-cyan-300 transition-colors"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCode ? 'Copied to Clipboard!' : 'Copy Code'}</span>
                      </button>
                    </div>

                    <pre className="text-xs text-slate-300 bg-[#070b1c] p-6 rounded-2xl border border-white/10 overflow-x-auto leading-relaxed shadow-inner max-h-[380px]">
                      <code>{generatedCode}</code>
                    </pre>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-white/10">
                    <span>Export Formats: .JSX, .TSX, .GLTF, .USDZ, Webflow Embed</span>
                    <span className="text-cyan-400 font-semibold">Zero Runtime Dependencies</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
