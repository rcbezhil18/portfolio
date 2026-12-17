"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSkills, type Skill } from "@/lib/supabase";
import { CURATED_SKILLS } from "@/data/curated-v1-seed";
import { proofOf, splitName } from "@/data/skill-proof";
import { EmptyState } from "@/components/ui/EmptyState";
import PageHead from "@/components/motion/PageHead";
import { Reveal, Rise } from "@/components/motion/Reveal";
import SkillMap from "./SkillMap";

export default function SkillsClient({
  initialSkills = CURATED_SKILLS,
}: {
  initialSkills?: Skill[];
}) {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);

  useEffect(() => {
    let active = true;
    getSkills().then((data) => {
      if (active) setSkills(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <>
      <PageHead
        title="Skills"
        lede="What I work with, linked to the projects and certificates that show it."
      />

      {skills.length === 0 ? (
        <div className="wrap band">
          <EmptyState title="No Skills Found" description="Skill entries are not available right now." />
        </div>
      ) : (
        <>
        <SkillMap skills={skills} />
        {categories.map((category) => (
          <section key={category} className="wrap skill-group" aria-label={category}>
            <Rise className="d3" text={category} />
            <ul>
              {skills
                .filter((s) => s.category === category)
                .map((skill) => {
                  const { name, note } = splitName(skill.name);
                  const proof = proofOf(skill);
                  return (
                    <Reveal as="li" key={skill.id} className="skill">
                      <div>
                        <h3 className="display d4">{name}</h3>
                        {note && <p className="small">{note}</p>}
                      </div>
                      <p className="skill-proof">
                        {proof.map((p) => (
                          <Link key={p.label} href={p.href} className="tl tl-on">
                            {p.label}
                          </Link>
                        ))}
                      </p>
                    </Reveal>
                  );
                })}
            </ul>
          </section>
        ))}
        </>
      )}
    </>
  );
}
