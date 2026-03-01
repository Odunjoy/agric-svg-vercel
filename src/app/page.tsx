"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, X } from 'lucide-react';

type Workflow = {
  id: string;
  title: string;
  category: string;
  svgCode: string;
  views: number;
  likes: number;
};

export default function Home() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchWorkflows = async () => {
    try {
      const res = await fetch('/api/workflows');
      if (res.ok) {
        const data = await res.json();
        setWorkflows(data);
      }
    } catch (error) {
      console.error('Error fetching workflows:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflows();
  }, []);

  const handleOpenModal = async (workflow: Workflow) => {
    setSelectedWorkflow(workflow);
    // Increment view count in backend
    try {
      const res = await fetch(`/api/workflows/${workflow.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'view' }),
      });
      if (res.ok) {
        setWorkflows((prev) =>
          prev.map((w) => (w.id === workflow.id ? { ...w, views: w.views + 1 } : w))
        );
        setSelectedWorkflow((prev) => (prev ? { ...prev, views: prev.views + 1 } : null));
      }
    } catch (e) {
      console.error('Failed to update views', e);
    }
  };

  const handleLike = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await fetch(`/api/workflows/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'like' }),
      });
      if (res.ok) {
        setWorkflows((prev) =>
          prev.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
        );
        if (selectedWorkflow?.id === id) {
          setSelectedWorkflow((prev) => (prev ? { ...prev, likes: prev.likes + 1 } : null));
        }
      }
    } catch (e) {
      console.error('Failed to update likes', e);
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-100 flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full flex flex-col items-center justify-center py-24 px-4 text-center">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-gradient"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Next-Gen Ag-Tech Workflows
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Simulation displays for futuristic Nano Banana & Smart Agriculture Systems.
        </motion.p>
        <motion.button
          className="px-8 py-4 rounded-full font-bold text-lg bg-[#00FF66] text-[#050505] shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:shadow-[0_0_40px_rgba(0,255,102,0.6)] transition-all duration-300"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          onClick={() => {
            document.getElementById('bento-grid')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Explore the Systems
        </motion.button>
      </section>

      {/* Bento Box Grid */}
      <section id="bento-grid" className="w-full max-w-7xl px-4 py-16">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#00FF66]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
            {workflows.map((workflow, index) => {
              // Create an asymmetric grid layout
              const colSpan = index === 0 ? 'md:col-span-2 lg:col-span-2' : index === 3 ? 'md:col-span-2 lg:col-span-2 row-span-2' : index === 6 ? 'lg:col-span-2' : '';
              const rowSpan = index === 2 ? 'row-span-2' : index === 5 ? 'row-span-2' : '';

              return (
                <motion.div
                  key={workflow.id}
                  className={`glass-panel rounded-3xl overflow-hidden cursor-pointer relative group flex flex-col ${colSpan} ${rowSpan}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onClick={() => handleOpenModal(workflow)}
                >
                  <div className="flex-1 p-6 relative z-10 flex flex-col justify-between pointer-events-none">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[rgba(0,102,255,0.2)] text-[#0066FF] border border-[#0066FF] mb-3 uppercase tracking-wider">
                        {workflow.category}
                      </span>
                      <h3 className="text-2xl font-bold leading-tight drop-shadow-md">{workflow.title}</h3>
                    </div>

                    <div className="flex items-center gap-4 text-gray-300 text-sm mt-4">
                      <span className="flex items-center gap-1"><Eye size={16} className="text-[#00FF66]" /> {workflow.views}</span>
                      <span className="flex items-center gap-1"><Heart size={16} className="text-red-500" /> {workflow.likes}</span>
                    </div>
                  </div>

                  {/* Decorative background SVG preview container */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none" dangerouslySetInnerHTML={{ __html: workflow.svgCode }} />

                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                    <button className="px-6 py-3 rounded-full bg-[#0066FF] text-white font-medium hover:bg-blue-600 transition-colors pointer-events-auto shadow-[0_0_15px_rgba(0,102,255,0.5)]">
                      View Simulation
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* SVG Modal */}
      <AnimatePresence>
        {selectedWorkflow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedWorkflow(null)}
          >
            <motion.div
              className="glass-panel w-full max-w-7xl h-[85vh] rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-2xl relative"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-50 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white"
                onClick={() => setSelectedWorkflow(null)}
              >
                <X size={24} />
              </button>

              {/* 70% SVG Display */}
              <div className="w-full lg:w-[70%] h-[50vh] lg:h-full bg-[#030303] flex items-center justify-center relative border-b lg:border-b-0 lg:border-r border-white/10 p-8 overflow-hidden">
                <div className="w-full h-full flex justify-center items-center" dangerouslySetInnerHTML={{ __html: selectedWorkflow.svgCode }} />
              </div>

              {/* 30% Details Sidebar */}
              <div className="w-full lg:w-[30%] h-[35vh] lg:h-full p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[rgba(0,255,102,0.1)] text-[#00FF66] border border-[#00FF66] mb-4 uppercase tracking-wider">
                    {selectedWorkflow.category}
                  </span>
                  <h2 className="text-3xl font-bold mb-6">{selectedWorkflow.title}</h2>

                  <div className="mb-8">
                    <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-2 font-semibold">AI Generation Prompt</h4>
                    <p className="text-gray-300 text-sm leading-relaxed p-4 bg-white/5 rounded-xl border border-white/5 italic">
                      "Generate a futuristic top-down SVG diagram demonstrating the {selectedWorkflow.category.toLowerCase()} workflow process, highlighting data nodes with neon glowing connections."
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b border-white/10">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-500">Total Views</span>
                      <span className="text-2xl font-semibold flex items-center gap-2">
                        <Eye className="text-[#00FF66]" /> {selectedWorkflow.views}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-500">Likes</span>
                      <span className="text-2xl font-semibold flex items-center gap-2">
                        <Heart className="text-red-500" /> {selectedWorkflow.likes}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleLike(selectedWorkflow.id, e)}
                    className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-400 hover:to-pink-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] transition-all flex justify-center items-center gap-2"
                  >
                    <Heart fill="currentColor" /> Like this Workflow
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
