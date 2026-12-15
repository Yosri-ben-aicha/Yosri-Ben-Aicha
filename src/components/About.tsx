"use client";

import Section from "./Section";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function About() {
  return (
    <Section
      id="about"
      subtitle="À Propos"
      title="Ingénieur en Intelligence Artificielle"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-muted-foreground mb-8 text-lg text-center">
          IA agentique · Automatisation des processus · Transformation des problèmes complexes en systèmes intelligents
        </p>

        <Card className="p-8 md:p-10 bg-secondary/30 border-primary/20 hover:border-primary/40 transition-all">
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-6">
            Ingénieur IA spécialisé dans la conception et le déploiement de solutions d'IA générative en production :
            agents IA et automatisation des processus. Formé à l'ESIEA, diplôme d'ingénieur avec une spécialisation
            en Intelligence Artificielle et Data Science.
          </p>
          <Separator className="my-6" />
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
            Autonome, rigoureux et doté d'un fort esprit d'équipe, je fais preuve de détermination dans toutes mes
            missions, en méthodologie Agile / Scrum. Je parle français (C2), anglais (C2) et espagnol (A2).
            Je suis disponible immédiatement pour un CDI ou un CDD, à Paris et partout en France.
          </p>
        </Card>
      </div>
    </Section>
  );
}

