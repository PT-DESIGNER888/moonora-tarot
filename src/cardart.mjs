const roman=['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
const rankText={1:'ACE',11:'PAGE',12:'KNIGHT',13:'QUEEN',14:'KING'};
const artVersion=3;
const sparkSpots=[[36,78],[160,72],[52,128],[150,118],[30,190],[170,176],[60,236],[142,244],[100,70],[118,210],[78,96]];

export function cardFace(card,{lazy=false,shine=false}={}){
  const major=card.suit==='Major Arcana',n=card.number;
  const top=major?roman[n]:(rankText[n]||String(n));
  const name=card.name.toUpperCase(),fit=name.length>13?` textLength="150" lengthAdjust="spacingAndGlyphs"`:'';
  let glow='';
  if(shine){
    const m=`caf-${card.id}`,seed=card.id.length*7+n*3;
    const stars=[0,1,2,3,4].map(i=>{const[x,y]=sparkSpots[(seed+i*3)%sparkSpots.length];return `<path d="M0-5 1.2-1.2 5 0 1.2 1.2 0 5-1.2 1.2-5 0-1.2-1.2z" transform="translate(${x} ${y}) scale(${(0.6+((seed+i)%3)*0.25).toFixed(2)})"/>`;}).join('');
    glow=`<defs><radialGradient id="${m}r"><stop offset="0" stop-color="#ffe9c2" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9c2" stop-opacity="0"/></radialGradient></defs><g class="ca-shine"><ellipse class="ca-glow" cx="100" cy="150" rx="74" ry="86" fill="url(#${m}r)"/><g class="ca-stars" fill="#fff3d6">${stars}</g></g>`;
  }
  return `<span class="ca-face"><img class="ca-img" src="/card-art/${card.id}.webp?v=${artVersion}" alt="" width="480" height="640" decoding="async"${lazy?' loading="lazy"':''}><svg class="card-art painted" viewBox="0 0 200 320" aria-hidden="true" focusable="false">${glow}<text x="100" y="30" text-anchor="middle" class="ca-num">${top}</text><text x="100" y="302" text-anchor="middle" class="ca-name"${fit}>${name}</text></svg></span>`;
}
