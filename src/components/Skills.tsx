"use client";

import Section from "./Section";
import { Card } from "@/components/ui/card";
import SkillBadge from "./SkillBadge";
import { Brain, Code, Database, BarChart, Settings, Sparkles, Zap, Layers, TrendingUp } from "lucide-react";

const skillCategories = [
  {
    icon: Sparkles,
    title: "IA générative & Agents",
    color: "primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    iconBg: "bg-primary/20",
    iconColor: "text-primary",
    skills: [
      { name: "LLM", icon: Sparkles, color: "bg-blue-500/20 text-blue-300 border-blue-500/40 hover:bg-blue-500/30" },
      { name: "RAG", icon: Layers, color: "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30" },
      { name: "Serveurs MCP", icon: Settings, color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30" },
      { name: "Tool calling", icon: Zap, color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-500/30" },
      { name: "Human-in-the-loop", icon: Brain, color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30" },
      { name: "A2A", icon: Layers, color: "bg-pink-500/20 text-pink-300 border-pink-500/40 hover:bg-pink-500/30" },
      { name: "LangChain", icon: Code, color: "bg-green-500/20 text-green-300 border-green-500/40 hover:bg-green-500/30" },
      { name: "LangGraph", icon: TrendingUp, color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40 hover:bg-yellow-500/30" },
      { name: "LangSmith", icon: BarChart, color: "bg-orange-500/20 text-orange-300 border-orange-500/40 hover:bg-orange-500/30" },
    ],
  },
  {
    icon: Layers,
    title: "Cloud & DevOps",
    color: "cyan",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/30",
    iconBg: "bg-cyan-500/20",
    iconColor: "text-cyan-500",
    skills: [
      { name: "Azure Entra ID", icon: Layers, color: "bg-blue-600/20 text-blue-200 border-blue-600/40 hover:bg-blue-600/30" },
      { name: "Azure DevOps", icon: Layers, color: "bg-blue-600/20 text-blue-200 border-blue-600/40 hover:bg-blue-600/30" },
      { name: "Azure AI Foundry", icon: Layers, color: "bg-blue-600/20 text-blue-200 border-blue-600/40 hover:bg-blue-600/30" },
      { name: "GitHub Actions", icon: Zap, color: "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30" },
      { name: "CI/CD", icon: TrendingUp, color: "bg-green-500/20 text-green-300 border-green-500/40 hover:bg-green-500/30" },
      { name: "Docker", icon: Layers, color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30" },
      { name: "Kubernetes", icon: Settings, color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-500/30" },
      { name: "Argo Workflows", icon: Zap, color: "bg-orange-500/20 text-orange-300 border-orange-500/40 hover:bg-orange-500/30" },
    ],
  },
  {
    icon: Zap,
    title: "Intégration & Automatisation",
    color: "green",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-500",
    skills: [
      { name: "API REST", icon: Code, color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30" },
      { name: "Microsoft Graph", icon: Layers, color: "bg-blue-500/20 text-blue-300 border-blue-500/40 hover:bg-blue-500/30" },
      { name: "SharePoint", icon: Database, color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30" },
      { name: "Teams", icon: Sparkles, color: "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30" },
      { name: "n8n", icon: Zap, color: "bg-pink-500/20 text-pink-300 border-pink-500/40 hover:bg-pink-500/30" },
      { name: "Power Automate", icon: Sparkles, color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-500/30" },
    ],
  },
  {
    icon: Database,
    title: "Data & Deep Learning",
    color: "yellow",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
    iconBg: "bg-yellow-500/20",
    iconColor: "text-yellow-500",
    skills: [
      { name: "Python", icon: Code, color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40 hover:bg-yellow-500/30" },
      { name: "R", icon: BarChart, color: "bg-blue-500/20 text-blue-300 border-blue-500/40 hover:bg-blue-500/30" },
      { name: "SQL", icon: Database, color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30" },
      { name: "MySQL", icon: Database, color: "bg-orange-500/20 text-orange-300 border-orange-500/40 hover:bg-orange-500/30" },
      { name: "Qdrant", icon: Database, color: "bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30" },
      { name: "CNN", icon: Brain, color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-500/30" },
      { name: "Tableau", icon: BarChart, color: "bg-pink-500/20 text-pink-300 border-pink-500/40 hover:bg-pink-500/30" },
    ],
  },
];

const tools = [
  { name: "Ollama", icon: Sparkles, color: "bg-orange-500/20 text-orange-300 border-orange-500/40 hover:bg-orange-500/30" },
  { name: "Devstral-24B", icon: Brain, color: "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:bg-purple-500/30" },
  { name: "DeepSeek R1", icon: Brain, color: "bg-blue-500/20 text-blue-300 border-blue-500/40 hover:bg-blue-500/30" },
  { name: "OpenRouter", icon: Zap, color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30" },
  { name: "Flask", icon: Zap, color: "bg-red-500/20 text-red-300 border-red-500/40 hover:bg-red-500/30" },
  { name: "Web Scraping", icon: Code, color: "bg-green-500/20 text-green-300 border-green-500/40 hover:bg-green-500/30" },
  { name: "Matplotlib", icon: BarChart, color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-500/30" },
  { name: "Seaborn", icon: Layers, color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30" },
  { name: "Plotly", icon: TrendingUp, color: "bg-pink-500/20 text-pink-300 border-pink-500/40 hover:bg-pink-500/30" },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      subtitle="Compétences"
      title="Stack Technologique"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-muted-foreground mb-12 text-lg text-center">
          Un ensemble complet d'outils qui me permet de développer des systèmes d'IA scalables et des applications robustes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className={`p-6 ${category.bgColor} ${category.borderColor} hover:border-primary/50 transition-all hover:scale-[1.02]`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-lg ${category.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${category.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBadge
                      key={skillIndex}
                      name={skill.name}
                      icon={skill.icon}
                      color={skill.color}
                    />
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-6 bg-secondary/30 border-primary/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Settings className="w-6 h-6 text-primary" />
            </div>
            <h4 className="text-xl font-semibold">Outils & Environnements</h4>
          </div>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool, index) => (
              <SkillBadge
                key={index}
                name={tool.name}
                icon={tool.icon}
                color={tool.color}
              />
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}
