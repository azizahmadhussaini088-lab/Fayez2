import React from 'react'
const items = [
  {id:1, title:'Project One', desc:'A small web app.'},
  {id:2, title:'Project Two', desc:'Another project.'}
]
export default function Portfolio(){
  return (
    <section>
      <h1>Portfolio</h1>
      <div className="grid">
        {items.map(it=>(
          <div key={it.id} className="card">
            <h3>{it.title}</h3>
            <p>{it.desc}</p>
            <button className="btn">View</button>
          </div>
        ))}
      </div>
    </section>
  )
}
