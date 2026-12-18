"use client";

import { useEffect, useState } from "react";
import { getSkills, type Skill } from "@/lib/supabase";
import { CURATED_SKILLS } from "@/data/curated-v1-seed";
import { splitName } from "@/data/skill-proof";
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
        lede="The languages and tools I use, and the projects where I used them."
      />

      {skills.length === 0 ? (
        <div className="wrap band">
          <EmptyState title="No Skills Found" description="Skill entries are not available right now." />
        </div>
      ) : (
        <>
        <SkillMap skills={skills} />
        <section className="wrap skill-all" aria-labelledby="all-heading">
          <Rise id="all-heading" className="d3" text="Everything I work with" />
          {categories.map((category, i) => (
            <Reveal key={category} delay={i * 70}>
              <h3>{category}</h3>
              <ul>
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => {
                    const { name, note } = splitName(skill.name);
                    return (
                      <li key={skill.id}>
                        {name}
                        {note && <small>{note}</small>}
                      </li>
                    );
                  })}
              </ul>
            </Reveal>
          ))}
        </section>
        </>
      )}
    </>
  );
}
