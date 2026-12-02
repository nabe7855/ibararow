"use client";

import { useState, type KeyboardEvent } from "react";
import { grades, roster, type Grade } from "../../lib/members";

const initialGrade = grades.find(grade => roster[grade].length > 0) ?? grades[0];

export default function MemberRoster() {
  const [activeGrade, setActiveGrade] = useState<Grade>(initialGrade);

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
    setActiveGrade(destination);
    event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`#grade-tab-${destination}`)?.focus();
  }

  return (
    <section className="member-roster" aria-label="学年別の部員">
      <div className="member-tabs" role="tablist" aria-label="表示する学年">
        {grades.map(grade => (
          <button
            type="button"
            role="tab"
            id={`grade-tab-${grade}`}
            key={grade}
            aria-selected={activeGrade === grade}
            aria-controls={`grade-panel-${grade}`}
            tabIndex={activeGrade === grade ? 0 : -1}
            onClick={() => setActiveGrade(grade)}
            onKeyDown={event => onTabKey(event, grade)}
          >
            <span className="member-tab-number">{grade}</span><span>年生</span>
          </button>
        ))}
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
              <div className="member-panel-content">
                <span className="member-panel-number" aria-hidden="true">{grade}</span>
                <h2>{grade}年生</h2>
                {members.length > 0 ? (
                  <ul className="member-list">
                    {members.map(member => (
                      <li className="member-card" key={member.name}>
                        <p className="member-role">{member.role}</p>
                        <h3>{member.name}</h3>
                        <p className="member-faculty">{member.faculty}</p>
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
