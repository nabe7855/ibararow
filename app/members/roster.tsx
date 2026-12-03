"use client";

import Link from "next/link";
import Image from "next/image";
import { createContext, useContext, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { grades, members, roster, type Grade } from "../../lib/members";

const groups = [...grades, "staff"] as const;
type Group = (typeof groups)[number];
const firstListedGrade = grades.find(grade => roster[grade].length > 0) ?? grades[0];
const staff = members.filter(member => member.staff);
const label = (group: Group) => group === "staff" ? "スタッフ" : `${group}年生`;
const angleAt = (index: number) => -90 + index * 22.5;

const Selection = createContext<{
  group: Group;
  direction: number;
  select: (group: Group) => void;
}>({ group: firstListedGrade, direction: 1, select: () => {} });

export function MemberSelectionProvider({ initialGrade = firstListedGrade, children }: {
  initialGrade?: Group;
  children: ReactNode;
}) {
  const [{ group, direction }, setSelection] = useState({ group: initialGrade, direction: 1 });
  function select(next: Group) {
    setSelection(previous => next === previous.group ? previous : {
      group: next,
      direction: Math.sign(groups.indexOf(next) - groups.indexOf(previous.group)),
    });
  }
  return <Selection.Provider value={{ group, direction, select }}>{children}</Selection.Provider>;
}

function MemberChoices({ dial = false }: { dial?: boolean }) {
  const { group, select } = useContext(Selection);

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = groups.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowUp": next = (index + last) % groups.length; break;
      case "ArrowRight":
      case "ArrowDown": next = (index + 1) % groups.length; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    select(groups[next]);
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  }

  return groups.map((choice, index) => (
    <button
      type="button"
      role="tab"
      key={choice}
      aria-label={label(choice)}
      aria-selected={group === choice}
      aria-controls={`member-panel-${choice}`}
      tabIndex={group === choice ? 0 : -1}
      onClick={() => select(choice)}
      onKeyDown={event => onTabKey(event, index)}
      style={dial ? { "--stop-angle": `${angleAt(index)}deg` } as CSSProperties : undefined}
    >
      {choice === "staff" ? "スタッフ" : <><span className="member-tab-number">{choice}</span>{!dial && <span>年生</span>}</>}
    </button>
  ));
}

export function MemberDial() {
  const { group, select } = useContext(Selection);
  const [showDial, setShowDial] = useState(false);
  const pivot = useRef<HTMLSpanElement>(null);
  const pointer = useRef<number | null>(null);
  const [dragAngle, setDragAngle] = useState<number | null>(null);
  const selectedAngle = angleAt(groups.indexOf(group));

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    pointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragAngle(selectedAngle);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current !== event.pointerId || !pivot.current) return;
    const { x, y } = pivot.current.getBoundingClientRect();
    const dx = event.clientX - x;
    const dy = event.clientY - y;
    if (Math.hypot(dx, dy) < 18 || (dx < 0 && dy > 0)) return;
    // Outside the arc, project onto its nearest end.
    const angle = Math.atan2(Math.min(0, dy), Math.max(0, dx)) * 180 / Math.PI;
    setDragAngle(angle);
    const index = Math.round((90 + angle) / 22.5);
    select(groups[index]);
  }

  function stop(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current !== event.pointerId) return;
    pointer.current = null;
    setDragAngle(null);
  }

  return (
    <div className="member-picker">
      <div className="member-picker-tools">
        <button type="button" aria-expanded={showDial} aria-controls="rowing-dial" onClick={() => setShowDial(value => !value)}>
          {showDial ? "横並びで選ぶ" : "オールで選ぶ"}
        </button>
      </div>
      {!showDial && <div className="member-rail" role="tablist" aria-label="学年とスタッフ"
        style={{ "--grade-position": groups.indexOf(group) } as CSSProperties}>
        <MemberChoices />
      </div>}
    <div id="rowing-dial" className="member-dial-dock" hidden={!showDial}>
      <div
        className="member-dial"
        data-dragging={dragAngle !== null || undefined}
        style={{ "--dial-angle": `${dragAngle ?? selectedAngle}deg` } as CSSProperties}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
      >
        <span className="member-dial-arc" aria-hidden="true" />
        <span className="member-dial-pivot" ref={pivot} aria-hidden="true" />
        <span className="member-dial-blade" aria-hidden="true" />
        <div className="member-dial-choices" role="tablist" aria-label="学年とスタッフ">
          <MemberChoices dial />
        </div>
      </div>
      <div className="member-dial-help">
        <strong>{label(group)}</strong>
        <p>オールを動かすか、項目をタップ</p>
      </div>
    </div>
    </div>
  );
}

export default function MemberRoster() {
  const { group: selected, direction } = useContext(Selection);
  return (
    <section className="member-roster" aria-label="学年・スタッフ別の部員">
      <div className="member-tabs" role="tablist" aria-label="学年とスタッフ"
        style={{ "--grade-position": groups.indexOf(selected) } as CSSProperties}>
        <MemberChoices />
        <span className="member-course-marker" aria-hidden="true"><span /></span>
      </div>
      {groups.map(group => {
        const listed = group === "staff" ? staff : roster[group];
        return (
          <div
            className="member-panel"
            role="tabpanel"
            id={`member-panel-${group}`}
            aria-label={label(group)}
            key={group}
            hidden={selected !== group}
            tabIndex={0}
          >
            {selected === group && (
              <div className="member-panel-content" data-staff={group === "staff" || undefined}
                style={{ "--grade-direction": direction } as CSSProperties}>
                <div className="member-stroke" aria-hidden="true">
                  <span className="member-wake" />
                  <span className="member-oar"><span /></span>
                </div>
                <span className="member-panel-number" aria-hidden="true">{group === "staff" ? "S" : group}</span>
                <h2>{label(group)}</h2>
                {listed.length ? (
                  <ul className="member-list">
                    {listed.map(member => (
                      <li className="member-card" key={member.slug}>
                        <Link className="member-card-link" href={`/members/${member.slug}${group === "staff" ? "?from=staff" : ""}`}>
                          <span className="member-card-media">
                            <Image src={member.photo || "/images/rowing-card.webp"} alt={member.photo ? `${member.name}の写真` : ""} fill sizes="(max-width: 760px) 42vw, 250px" />
                            {!member.photo && <span className="member-card-caption">競技イメージ</span>}
                          </span>
                          <span className="member-card-details">
                            <span className="member-role">{member.role}</span>
                            <span className="member-name">{member.name}</span>
                            <span className="member-faculty">{member.faculty}</span>
                            <span className="member-card-action">インタビュー</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="member-empty">公式サイトのこのシーズンの部員紹介には、{label(group)}の掲載がありません。</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
