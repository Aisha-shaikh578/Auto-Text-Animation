const container = document.querySelector('.container');

const infos = ['Girl','Web Developer','Indian','Freelancer'];

let infosIndex = 0;
let characterIndex = 0;

updateText();

function updateText() {
  characterIndex++;
  container.innerHTML = `
  <h1>I am ${infos[infosIndex].slice(0,1) === 'I' ? 'an' : 'a'} ${infos[infosIndex].slice(0,characterIndex)}</h1>
 `;

  if(characterIndex === infos[infosIndex].length) {
    infosIndex++;
    characterIndex = 0;
  }

  if(infosIndex === infos.length) {
    infosIndex = 0;
  }

  setTimeout(updateText,400);
}
