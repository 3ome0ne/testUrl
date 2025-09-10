// (function(){
//   var agreeBtn = document.getElementById('agreeBtn');
//   var readOk = false;
//   function check(){ if(readOk)return; var s=window.scrollY+window.innerHeight; var f=document.documentElement.scrollHeight; if(s>=f-40){ readOk=true; agreeBtn.disabled=false; agreeBtn.style.opacity='1'; } }
//   window.addEventListener('scroll', check);
//   window.addEventListener('load', check);
//   agreeBtn.addEventListener('click', function(){
//     if (window.Flutter && Flutter.postMessage) { Flutter.postMessage('agree_rental_agreement'); }
//     else if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.Flutter) { window.webkit.messageHandlers.Flutter.postMessage('agree_rental_agreement'); }
//     else { alert('已阅读并同意租号协议'); }
//   });
// })();