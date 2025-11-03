import React from 'react'
export default function Skills(){
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git']
  return (
    <section>
      <h1>Skills</h1>
      <div className="skills">
        {skills.map(s=> <span key={s} className="skill">{s}</span>)}
      </div>
    </section>
  )
}
