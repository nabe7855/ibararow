"use client";

import Link from "next/link";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { grades, roster, type Grade } from "../../lib/members";

const firstListedGrade = grades.find(grade => roster[grade].length > 0) ?? grades[0];

export default function MemberRoster({ initialGrade = firstListedGrade }: { initialGrade?: Grade }) {
  const [{ grade: activeGrade, direction }, setSelection] = useState({
    grade: initialGrade,
    direction: 1,
  });

  function selectGrade(grade: Grade) {
    setSelection(previous => grade === previous.grade ? previous : {
      grade,
      direction: Math.sign(grade - previous.grade),
    });
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, grade: Grade) {
    const index = grades.indexOf(grade);
    let destination: Grade;

    switch (event.key) {
      case "ArrowLeft":
        destination = grades[(index + grades.length - 1) % grades.length];
        break;
      case "ArrowRight":
        destination = grades[(index + 1) % grades.length];
        break;
      case "Home":
        destination = grades[0];
        break;
      case "End":
        destination = grades[grades.length - 1];
        break;
      default:
        return;
    }

    event.preventDefault();
    selectGrade(destination);
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#grade-tab-${destination}`)?.focus();
  }

  return (
    <section className="member-roster" aria-label="学年別の部員">
      <div className="member-tabs" role="tablist" aria-label="表示する学年"
        style={{ "--grade-position": activeGrade - 1 } as CSSProperties}>
        {grades.map(grade => (
          <button
            type="button"
            role="tab"
            id={`grade-tab-${grade}`}
            key={grade}
            aria-selected={activeGrade === grade}
            aria-controls={`grade-panel-${grade}`}
            tabIndex={activeGrade === grade ? 0 : -1}
            onClick={() => selectGrade(grade)}
            onKeyDown={event => onTabKey(event, grade)}
          >
            <span className="member-tab-number">{grade}</span><span>年生</span>
          </button>
        ))}
        <span className="member-course-marker" aria-hidden="true"><span /></span>
      </div>
      {grades.map(grade => {
        const selected = activeGrade === grade;
        const members = roster[grade];
        return (
          <div
            className="member-panel"
            role="tabpanel"
            id={`grade-panel-${grade}`}
            aria-labelledby={`grade-tab-${grade}`}
            key={grade}
            hidden={!selected}
            tabIndex={0}
          >
            {selected && (
              <div className="member-panel-content" style={{ "--grade-direction": direction } as CSSProperties}>
                <div className="member-stroke" aria-hidden="true">
                  <span className="member-wake" />
                  <span className="member-oar"><span /></span>
                </div>
                <span className="member-panel-number" aria-hidden="true">{grade}</span>
                <h2>{grade}年生</h2>
                {members.length > 0 ? (
                  <ul className="member-list">
                    {members.map(member => (
                      <li className="member-card" key={member.slug}>
                        <Link className="member-card-link" href={`/members/${member.slug}`}>
                          <p className="member-role">{member.role}</p>
                          <h3>{member.name}</h3>
                          <p className="member-faculty">{member.faculty}</p>
                          <span className="member-card-action">インタビュー</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="member-empty">公式サイトのこのシーズンの部員紹介には、{grade}年生の掲載がありません。</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
