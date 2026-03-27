import { motion } from "motion/react";
import { Palette, Type, Layers, Box, CheckCircle2, XCircle } from "lucide-react";

export function Design() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900">
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Design System Strategy
          </h1>
          <p className="text-2xl text-gray-300 font-light italic">
            The Modernist Curated Tonalism
          </p>
        </motion.div>

        {/* Overview */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16 p-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl backdrop-blur-sm border border-cyan-500/10"
        >
          <h2 className="text-3xl font-semibold text-cyan-400 mb-4">
            Creative North Star: "The Midnight Gallery"
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            This design system is built on the concept of a dark, immersive space where content is illuminated with precision. 
            We break the "rigid grid" through intentional asymmetry—utilizing expansive whitespace (negative space) and 
            overlapping elements to guide the eye. By leveraging the high-contrast pairing of a vibrant, electric blue against 
            deep, ink-like foundations, we create an environment that feels both technologically advanced and classically sophisticated.
          </p>
        </motion.section>

        {/* Colors Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-8 h-8 text-cyan-400" />
            <h2 className="text-4xl font-bold text-white">Colors</h2>
          </div>

          <div className="space-y-6">
            {/* No-Line Rule */}
            <div className="p-6 bg-gray-800/30 rounded-2xl border-l-4 border-cyan-400">
              <h3 className="text-xl font-semibold text-cyan-300 mb-3">The "No-Line" Rule</h3>
              <p className="text-gray-300 leading-relaxed">
                To maintain a high-end editorial feel, <strong className="text-white">1px solid borders are strictly prohibited</strong> for 
                sectioning or containment. High-end design relies on tonal transitions, not "boxes." Boundaries must be defined solely 
                through background color shifts or the "Surface Hierarchy."
              </p>
            </div>

            {/* Surface Hierarchy */}
            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-blue-300 mb-4">Surface Hierarchy & Nesting</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-4 p-4 bg-[#0b1324] rounded-lg">
                  <div className="w-12 h-12 bg-[#0b1324] border-2 border-cyan-400/30 rounded flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-200 font-semibold">Base: <code className="text-cyan-400">#0b1324</code></p>
                    <p className="text-gray-400 text-sm">The infinite background</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-[#131b2c] rounded-lg">
                  <div className="w-12 h-12 bg-[#131b2c] border-2 border-cyan-400/30 rounded flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-200 font-semibold">Sectioning: <code className="text-cyan-400">#131b2c</code></p>
                    <p className="text-gray-400 text-sm">Large content blocks</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-[#171f30] rounded-lg">
                  <div className="w-12 h-12 bg-[#171f30] border-2 border-cyan-400/30 rounded flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-200 font-semibold">Emphasis: <code className="text-cyan-400">#171f30</code></p>
                    <p className="text-gray-400 text-sm">Cards with soft, natural lift</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glass & Gradient */}
            <div className="p-6 bg-gradient-to-br from-[#2d3547]/70 to-[#2d3547]/50 rounded-2xl backdrop-blur-xl border border-cyan-400/20">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">The "Glass & Gradient" Rule</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                For floating elements (modals, navigation bars, or dropdowns), utilize Glassmorphism with <code className="text-cyan-400">#2d3547</code> at 
                70% opacity with a 20px backdrop-blur.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Apply subtle linear gradients (from <code className="text-cyan-400">#adc6ff</code> to <code className="text-cyan-400">#4b8eff</code>) 
                on hero CTAs for a luminous, high-fidelity finish.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Typography Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Type className="w-8 h-8 text-blue-400" />
            <h2 className="text-4xl font-bold text-white">Typography</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-2xl font-serif text-cyan-300 mb-3">The Artist</h3>
              <p className="text-gray-300 mb-2"><strong>Newsreader</strong> (Serif)</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Used for all display and headline roles. This serif typeface brings a human, editorial authority. 
                It should be used with generous leading to allow the "ink" to breathe.
              </p>
              <div className="mt-4 p-4 bg-gray-900/50 rounded-lg">
                <p className="text-4xl font-serif text-white">Aa Bb Cc</p>
              </div>
            </div>

            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-2xl text-blue-300 mb-3">The Curator</h3>
              <p className="text-gray-300 mb-2"><strong>Manrope</strong> (Sans-serif)</p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Used for title, body, and label roles. This modern geometric sans-serif provides clarity and technical precision.
              </p>
              <div className="mt-4 p-4 bg-gray-900/50 rounded-lg">
                <p className="text-4xl text-white">Aa Bb Cc</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-6 bg-gray-800/30 rounded-2xl">
            <h3 className="text-xl font-semibold text-purple-300 mb-4">Hierarchy Strategy</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Display Large (3.5rem):</strong> Use for hero moments. Encourage "hanging punctuation" or intentional overlapping with background elements.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-1">•</span>
                <span><strong>Body Large (1rem):</strong> The workhorse for long-form content. Ensure a line-height of at least 1.6 to maintain the editorial feel.</span>
              </li>
            </ul>
          </div>
        </motion.section>

        {/* Elevation & Depth */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Layers className="w-8 h-8 text-purple-400" />
            <h2 className="text-4xl font-bold text-white">Elevation & Depth</h2>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-cyan-300 mb-3">The Layering Principle</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We avoid the "shadow-heavy" look of 2010s design in favor of <strong className="text-white">Tonal Layering</strong>.
              </p>
              <div className="bg-[#131b2c] p-8 rounded-xl">
                <div className="bg-[#060e1e] p-6 rounded-lg">
                  <p className="text-gray-300 text-center">Recessed Look</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-blue-300 mb-3">Ambient Shadows</h3>
              <p className="text-gray-300 leading-relaxed mb-2">
                For high-elevation components (e.g., floating action menus), use ultra-diffused shadows:
              </p>
              <ul className="space-y-1 text-gray-400 text-sm ml-4">
                <li>• Shadow Color: <code className="text-cyan-400">#001a41</code> (a tinted navy, never pure black)</li>
                <li>• Settings: <code className="text-cyan-400">0px 20px 40px</code>, Opacity 6%</li>
              </ul>
            </div>

            <div className="p-6 bg-gray-800/30 rounded-2xl border-l-4 border-yellow-500/50">
              <h3 className="text-xl font-semibold text-yellow-300 mb-3">The "Ghost Border" Fallback</h3>
              <p className="text-gray-300 leading-relaxed">
                If accessibility requires a stroke, use the <code className="text-cyan-400">#414755</code> token at <strong>15% opacity</strong>. 
                It should be felt, not seen.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Components Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Box className="w-8 h-8 text-green-400" />
            <h2 className="text-4xl font-bold text-white">Components</h2>
          </div>

          <div className="space-y-6">
            {/* Buttons */}
            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-cyan-300 mb-4">Buttons</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-300 mb-2"><strong>Primary:</strong></p>
                  <button className="px-6 py-3 bg-[#4b8eff] text-[#00285c] rounded-xl font-semibold hover:bg-[#6ba3ff] transition-colors duration-200">
                    Primary Button
                  </button>
                  <p className="text-gray-400 text-sm mt-2">Background <code className="text-cyan-400">#4b8eff</code>, Text <code className="text-cyan-400">#00285c</code></p>
                </div>
                <div>
                  <p className="text-gray-300 mb-2"><strong>Tertiary/Ghost:</strong></p>
                  <button className="px-6 py-3 text-[#adc6ff] hover:bg-[#31394b]/10 transition-colors duration-200 rounded-xl font-semibold">
                    Ghost Button
                  </button>
                  <p className="text-gray-400 text-sm mt-2">No background. Text <code className="text-cyan-400">#adc6ff</code></p>
                </div>
              </div>
            </div>

            {/* Cards */}
            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-blue-300 mb-4">Cards & Lists</h3>
              <p className="text-gray-300 mb-3">
                <strong className="text-white">Strict Rule:</strong> No dividers. Separate list items using spacing or subtle background shifts.
              </p>
              <div className="space-y-4">
                <div className="p-4 bg-[#171f30] rounded-lg hover:bg-[#1f2840] transition-colors duration-200 cursor-pointer">
                  <p className="text-gray-200">Card Item 1</p>
                </div>
                <div className="p-4 bg-[#171f30] rounded-lg hover:bg-[#1f2840] transition-colors duration-200 cursor-pointer">
                  <p className="text-gray-200">Card Item 2</p>
                </div>
              </div>
            </div>

            {/* Input Fields */}
            <div className="p-6 bg-gray-800/30 rounded-2xl">
              <h3 className="text-xl font-semibold text-purple-300 mb-4">Input Fields</h3>
              <div>
                <input 
                  type="text" 
                  placeholder="Modernist minimalist input"
                  className="w-full px-4 py-3 bg-[#2d3547] text-white border-b-2 border-[#8b90a0]/30 focus:border-[#adc6ff] focus:outline-none transition-colors duration-200 rounded-t-lg"
                />
                <p className="text-gray-400 text-sm mt-2">Focus state transforms bottom border to <code className="text-cyan-400">#adc6ff</code> 2px line</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Do's and Don'ts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-8">Do's and Don'ts</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Do's */}
            <div className="p-6 bg-gradient-to-br from-green-900/20 to-green-800/10 rounded-2xl border border-green-500/20">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-6 h-6 text-green-400" />
                <h3 className="text-2xl font-semibold text-green-300">Do</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1 flex-shrink-0">✓</span>
                  <span><strong>Embrace the Void:</strong> Use 7rem or 8.5rem spacing between major sections</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1 flex-shrink-0">✓</span>
                  <span><strong>Color as Emphasis:</strong> Use vibrant <code className="text-cyan-400">#ffb595</code> only for critical alerts or unique moments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1 flex-shrink-0">✓</span>
                  <span><strong>Optical Alignment:</strong> Manually adjust margins to ensure visual weight aligns across typefaces</span>
                </li>
              </ul>
            </div>

            {/* Don'ts */}
            <div className="p-6 bg-gradient-to-br from-red-900/20 to-red-800/10 rounded-2xl border border-red-500/20">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-6 h-6 text-red-400" />
                <h3 className="text-2xl font-semibold text-red-300">Don't</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1 flex-shrink-0">✗</span>
                  <span><strong>No Grid-Lock:</strong> Avoid perfectly symmetrical 3-column grids. Try 2/3 and 1/3 splits</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1 flex-shrink-0">✗</span>
                  <span><strong>No High-Contrast Borders:</strong> Never use pure white or black for strokes. Use outline tokens at reduced opacities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1 flex-shrink-0">✗</span>
                  <span><strong>No "Safety" Shadows:</strong> Let tonal background shifts do the work instead of adding shadows to every card</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center p-8 bg-gradient-to-r from-cyan-900/20 via-blue-900/20 to-purple-900/20 rounded-3xl border border-cyan-500/10"
        >
          <p className="text-gray-400 italic">
            "High-end design relies on tonal transitions, not boxes. Let the content breathe in the void."
          </p>
        </motion.div>
      </div>
    </div>
  );
}
