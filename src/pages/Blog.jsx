import React from 'react'
const posts = [
  {id:1, title:'First post', excerpt:'This is an excerpt from the first post.'},
  {id:2, title:'Second post', excerpt:'Excerpt for second post.'}
]
export default function Blog(){
  return (
    <section>
      <h1>Blog</h1>
      <div className="list">
        {posts.map(p=>(
          <article key={p.id} className="card">
            <h3>{p.title}</h3>
            <p>{p.excerpt}</p>
            <a className="link" href="#">Read more</a>
          </article>
        ))}
      </div>
    </section>
  )
}
