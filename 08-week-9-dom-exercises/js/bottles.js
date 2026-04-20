(function(){
  const container = document.getElementById('lyrics');
  if(!container) return;

  function bottleText(n){
    if(n>1) return `${n} bottles of beer on the wall, ${n} bottles of beer.`;
    if(n===1) return `1 bottle of beer on the wall, 1 bottle of beer.`;
    return `No more bottles of beer on the wall, no more bottles of beer.`;
  }

  function nextText(n){
    if(n>2) return `Take one down and pass it around, ${n-1} bottles of beer on the wall.`;
    if(n===2) return `Take one down and pass it around, 1 bottle of beer on the wall.`;
    if(n===1) return `Take one down and pass it around, no more bottles of beer on the wall.`;
    return `Go to the store and buy some more, 99 bottles of beer on the wall.`;
  }

  let out = '';
  for(let i=99;i>=0;i--){
    out += bottleText(i) + '\n' + nextText(i) + '\n\n';
  }

  container.textContent = out.trim();
})();