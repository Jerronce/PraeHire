// Passwords stay in the existing form; this control never stores or transmits them.
for (const input of document.querySelectorAll('input[type="password"]')) {
  const button=document.createElement('button');button.type='button';button.textContent='Show password';
  button.style.cssText='min-height:44px;padding:8px 12px;margin:6px 0;border-radius:10px;cursor:pointer';
  button.setAttribute('aria-pressed','false');if(input.id)button.setAttribute('aria-controls',input.id);
  button.addEventListener('click',()=>{const show=input.type==='password';input.type=show?'text':'password';button.textContent=show?'Hide password':'Show password';button.setAttribute('aria-pressed',String(show));});
  input.insertAdjacentElement('afterend',button);
}
