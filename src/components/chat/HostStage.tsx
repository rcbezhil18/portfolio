"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { chatStage, type ChatStage, type Mood } from "@/lib/motion/chat-stage";

/** Width of one letter on his screen, and the letters of `ask("");` with a little air. */
const LETTER = 7.2;
const AROUND = 9;
/** The end of what is being typed always stays in sight. */
const tail = (text: string, room: number) => (text.length > room ? `…${text.slice(1 - room)}` : text);

/** The coder at work, and the screen he works on. What the visitor types appears there too. */
export default function HostStage({
  mood,
  text,
  asked,
  looking,
  onStage,
}: {
  mood: Mood;
  /** Being typed right now. */
  text: string;
  /** The last question that was sent. */
  asked: string;
  /** What he opens to find the answer. */
  looking: string;
  /** Hands over the stage, so that keys and cheers can reach it. */
  onStage: (stage: ChatStage | null) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(17);

  useEffect(() => {
    const el = screen.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const watch = new ResizeObserver(() => setRoom(Math.max(8, Math.floor((el.clientWidth - 20) / LETTER) - AROUND)));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const own = useRef<ChatStage | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const s = chatStage(canvas.current);
    own.current = s;
    onStage(s);
    return () => {
      s.stop();
      own.current = null;
      onStage(null);
    };
  }, [onStage]);

  useEffect(() => own.current?.mood(mood), [mood]);

  const working = mood === "think" || mood === "say";
  const line = working ? asked : text;

  return (
    <div className="host-stage" data-mood={mood} aria-hidden="true">
      <div className="host-light" />
      <canvas ref={canvas} />
      <div ref={screen} className="host-screen">
        <p>
          <i />
          <i />
          <i />
          <span>ask.ts</span>
        </p>
        <ol>
          <li>
            <em>ask</em>(<b>{line ? `"${tail(line, room)}` : '"'}</b>
            {!working && <u />}
            <b>&quot;</b>);
          </li>
          <li key={`${asked}${working}`} className={working ? "on" : ""}>
            <em>{working ? "open" : "// "}</em>
            {working ? (
              <>
                (<b>&quot;{looking}&quot;</b>);
              </>
            ) : (
              <em>listening</em>
            )}
            {mood === "say" && <Check />}
          </li>
          <li className={working ? "on late" : ""}>
            {mood === "think" ? (
              <s />
            ) : mood === "say" ? (
              <>
                <em>say</em>(<b>answer</b>);
              </>
            ) : null}
          </li>
        </ol>
      </div>
    </div>
  );
}
