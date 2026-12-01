const caseViewer=document.querySelector('#case-viewer');
caseViewer.querySelector('.dismiss').onclick=()=>caseViewer.close();
document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{const crop=caseViewer.querySelector('.case-crop');crop.className='case-crop '+button.dataset.case;crop.querySelector('img').src=button.dataset.case+'.jpg';crop.querySelector('img').alt=button.querySelector('img').alt;caseViewer.querySelector('p').textContent=button.dataset.title+' · Antes acima, depois abaixo';caseViewer.showModal();}));

window.addEventListener("pageshow",()=>{window.scrollTo({top:0,left:0,behavior:"instant"});});
