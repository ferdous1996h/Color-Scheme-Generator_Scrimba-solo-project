'use strict';
const grabForm = document.querySelector('#formMAIN');
const colorsArray = ['#D21B74', '#D81B3E', '#DD301A', '#E36D19', '#E7AD1B'];
const grabBOX = document.querySelector('.colorBOXS');
grabForm.addEventListener('submit', e => {
  e.preventDefault();
  const formInfo = new FormData(grabForm);
  const seedColor = formInfo.get('seedColor').split('').slice(1).join('');
  const color_schemes = formInfo.get('color_schemes');
  fetch(
    `https://www.thecolorapi.com/scheme/?hex=${seedColor}&mode=${color_schemes}`,
    { method: 'GET' }
  )
    .then(res => res.json())
    .then(data => {
      const colorsArray = data.colors.map(item => item.hex.value);
      console.log(colorsArray);
      grabBOX.innerHTML = '';
      colorsArray.forEach(ele => {
        grabBOX.innerHTML += `<div  class='single_HEX active:scale-95 h-full bg-[${ele}]' >${ele}<div/>`;
      });
      const allSingleColor = document.querySelectorAll('.single_HEX');
      allSingleColor.forEach(ele =>
        ele.addEventListener('click', e => {
          const targetValue = e.target.textContent;
          copyHEX(targetValue);
        })
      );
    });
});
function copyHEX(value) {
  navigator.clipboard.writeText(value);
  alert('Copied');
}
