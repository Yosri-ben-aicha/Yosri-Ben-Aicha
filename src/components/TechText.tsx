/** Technical terms highlighted inside descriptions. */
const TERMS = [
  "agents IA", "Agent IA", "SIRH Nibelis", "serveur MCP", "MCP", "API REST", "API Flask",
  "API Microsoft Graph", "Microsoft Graph", "outils LLM", "système LLM", "LLM-as-a-judge", "LLM", "RAG",
  "LangChain", "LangGraph", "LangSmith", "tool calling", "multi-agents", "human-in-the-loop", "tracing",
  "n8n", "Qdrant", "Teams", "Outlook", "SharePoint", "GitHub Actions", "Azure Entra ID", "Azure AI Foundry",
  "Azure DevOps", "Power Automate", "CI/CD", "Devstral-24B", "Ollama", "Flask", "DeepSeek R1", "pipeline NLP",
  "pipeline ML", "NLP", "Kubernetes", "Argo Workflows", "Docker", "Machine Learning", "Random Forest", "Scrum",
];

const escape = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pattern = new RegExp(
  `(?<![\\p{L}\\p{N}])(${[...TERMS].sort((a, b) => b.length - a.length).map(escape).join("|")})(?![\\p{L}\\p{N}])`,
  "gu",
);

export default function TechText({ children }: { children: string }) {
  // split() with one capture group puts the matched terms at odd indexes
  return (
    <>
      {children.split(pattern).map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-semibold text-sky-300">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
