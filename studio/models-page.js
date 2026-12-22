if(window.self!==window.top && new URLSearchParams(location.search).has('embed'))document.documentElement.classList.add('embedded')

// Keep the comparison visible on wide displays. Smaller screens use a normal tab.
document.addEventListener('click', event => {
 const link = event.target.closest('a.orbit-link');
 if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || screen.availWidth < 1280) return;
 const width = Math.min(1100, Math.max(840, Math.round(screen.availWidth * .54)));
 const height = Math.min(screen.availHeight, 820);
 event.preventDefault();
 window.open(link.href, '_blank', 'popup,noopener,noreferrer,width='+width+',height='+height+',left='+(screen.availWidth-width)+',top=0');
});
