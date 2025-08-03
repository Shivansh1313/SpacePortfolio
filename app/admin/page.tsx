"use client";

import { useState } from "react";

export default function AdminPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    link: "",
    technologies: "",
    github: "",
    live: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const projectData = {
        ...formData,
        technologies: formData.technologies.split(",").map(tech => tech.trim())
      };

      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setStatusMessage("Project added successfully!");
        setFormData({
          title: "",
          description: "",
          image: "",
          link: "",
          technologies: "",
          github: "",
          live: ""
        });
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Failed to add project");
      }
    } catch (error) {
      setStatus("error");
      setStatusMessage("Network error. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-[#030014] text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-8">
          Admin Panel
        </h1>
        
        <div className="bg-[#030014]/50 backdrop-blur-sm border border-[#7042f88b] rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">Add New Project</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors"
                placeholder="Project title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors resize-none"
                placeholder="Project description"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Image URL
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors"
                placeholder="/projects/project-image.png"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Project Link
              </label>
              <input
                type="url"
                name="link"
                value={formData.link}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors"
                placeholder="https://example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                name="technologies"
                value={formData.technologies}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors"
                placeholder="React, TypeScript, Tailwind CSS"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors"
                placeholder="https://github.com/username/project"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Live Demo URL
              </label>
              <input
                type="url"
                name="live"
                value={formData.live}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#030014] border border-[#7042f88b] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#b49bff] transition-colors"
                placeholder="https://project-demo.com"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-cyan-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Adding Project..." : "Add Project"}
            </button>

            {status !== "idle" && (
              <div className={`text-center p-3 rounded-lg ${
                status === "success" 
                  ? "bg-green-500/20 text-green-400 border border-green-500/30" 
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}>
                {statusMessage}
              </div>
            )}
          </form>
        </div>

        <div className="mt-8">
          <a 
            href="/"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            ← Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  );
} 