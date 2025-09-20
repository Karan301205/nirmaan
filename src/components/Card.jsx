import React from 'react'


export default function Card({ character }) {
const thumbnail = character.thumbnail
? `${character.thumbnail.path}.${character.thumbnail.extension}`
: ''


return (
<article className="card">
{thumbnail && <img src={thumbnail} alt={character.name} className="thumb" />}
<div className="card-body">
<h2 className="char-name">{character.name}</h2>
<p className="muted">{character.description || 'No description.'}</p>

</div>
</article>
)
}