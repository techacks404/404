/* HackEr404 IP tools: Find My IP (uses ipify + ipwho.is) and IPv4 subnet calculator (offline) */
(function(){
  function $(id){return document.getElementById(id)}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function toJSON(url,ms){
    var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||8000);
    return fetch(url,{signal:c.signal,cache:'no-store'}).then(function(r){clearTimeout(t);if(!r.ok)throw new Error('http');return r.json()});
  }
  /* ---------- Find my IP ---------- */
  if($('ipTool')){
    var main=$('ipMain'),grid=$('ipGrid'),note=$('ipNote'),cur='';
    function row(k,v){return '<div class="ip-cell"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>'}
    function browserInfo(){
      var n=navigator,tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
      var c=n.connection||{},ua=n.userAgentData&&n.userAgentData.platform?n.userAgentData.platform:(n.platform||'unknown');
      return row('Browser language',n.language||'unknown')+row('Time zone',tz||'unknown')+row('Platform',ua)+row('Screen',screen.width+' x '+screen.height)
        +row('Online',n.onLine?'yes':'no')+row('Connection type',c.effectiveType||'not shared')+row('Cookies enabled',n.cookieEnabled?'yes':'no')
        +row('Do Not Track',(n.doNotTrack==='1'||window.doNotTrack==='1')?'on':'off / not set');
    }
    function run(){
      main.textContent='Checking...';grid.innerHTML='';cur='';
      toJSON('https://api.ipify.org?format=json').then(function(r){
        cur=r.ip;main.textContent=cur;var h=row('IP version',cur.indexOf(':')>-1?'IPv6':'IPv4');grid.innerHTML=h+browserInfo();
        toJSON('https://api64.ipify.org?format=json').then(function(r6){
          if(r6.ip&&r6.ip!==cur){grid.insertAdjacentHTML('afterbegin',row('IPv6 address',r6.ip))}
          else if(r6.ip&&r6.ip.indexOf(':')>-1){} 
        }).catch(function(){});
        toJSON('https://ipwho.is/'+encodeURIComponent(cur)).then(function(g){
          if(!g||g.success===false)return;var h2='';
          if(g.country)h2+=row('Country',g.country);if(g.region)h2+=row('Region',g.region);if(g.city)h2+=row('City (approximate)',g.city);
          if(g.connection){if(g.connection.isp)h2+=row('ISP',g.connection.isp);if(g.connection.asn)h2+=row('ASN','AS'+g.connection.asn)}
          grid.insertAdjacentHTML('afterbegin',h2);
        }).catch(function(){note.textContent='Location details could not be loaded. Your IP address above is still correct. Location is only an estimate anyway.'});
      }).catch(function(){
        main.textContent='Could not detect';grid.innerHTML=browserInfo();
        note.textContent='The IP lookup service could not be reached. Check your connection or turn off ad blockers for this page, then press "Check again". Your browser details are shown below.';
      });
    }
    $('ipRefresh').addEventListener('click',run);
    $('ipCopy').addEventListener('click',function(){
      if(!cur)return;var b=this,o=b.textContent;
      function done(){b.textContent='Copied';setTimeout(function(){b.textContent=o},1200)}
      if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(cur).then(done,function(){});
      else{var t=document.createElement('textarea');t.value=cur;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();done()}
    });
    run();
  }
  /* ---------- Subnet calculator ---------- */
  if($('subTool')){
    function p4(s){var m=/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s.trim());if(!m)return null;var v=0;for(var i=1;i<=4;i++){var n=+m[i];if(n>255)return null;v=v*256+n}return v}
    function ip(n){return [n>>>24&255,n>>>16&255,n>>>8&255,n&255].join('.')}
    function maskOf(p){return p===0?0:((0xFFFFFFFF<<(32-p))>>>0)}
    function maskToPrefix(m){var x=p4(m);if(x===null)return -1;var p=0,seen0=false;for(var i=31;i>=0;i--){var b=(x>>>i)&1;if(b){if(seen0)return -1;p++}else seen0=true}return p}
    function kind(a){
      var A=a>>>24,B=(a>>>16)&255;
      if(A===127)return 'Loopback (this device)';if(A===10||(A===172&&B>=16&&B<=31)||(A===192&&B===168))return 'Private (RFC 1918)';
      if(A===169&&B===254)return 'Link-local (APIPA)';if(A===100&&B>=64&&B<=127)return 'Carrier-grade NAT (100.64.0.0/10)';
      if(A>=224&&A<=239)return 'Multicast';if(A>=240)return 'Reserved';if(A===0)return 'This network (0.0.0.0/8)';return 'Public';
    }
    function cls(a){var A=a>>>24;return A<128?'A':A<192?'B':A<224?'C':A<240?'D (multicast)':'E (reserved)'}
    function calc(){
      var raw=$('subIn').value.trim(),err=$('subErr'),out=$('subOut');err.textContent='';out.innerHTML='';
      var addr,pre;
      var m=/^(\S+?)\s*\/\s*(\d{1,2})$/.exec(raw),m2=/^(\S+)\s+(\S+)$/.exec(raw);
      if(m){addr=p4(m[1]);pre=+m[2]}else if(m2){addr=p4(m2[1]);pre=maskToPrefix(m2[2])}else{addr=p4(raw);pre=32;if(addr!==null){pre=24;err.textContent='No prefix given, showing /24.'}}
      if(addr===null||pre<0||pre>32){err.textContent='Enter an IPv4 address like 192.168.1.25/24 or 10.0.0.5 255.255.255.0. The mask must be contiguous.';return}
      var mask=maskOf(pre),net=(addr&mask)>>>0,bc=(net|(~mask>>>0))>>>0,total=Math.pow(2,32-pre),usable,first,last;
      if(pre===32){usable=1;first=net;last=net}else if(pre===31){usable=2;first=net;last=bc}else{usable=total-2;first=net+1;last=bc-1}
      function r(k,v){return '<div class="ip-cell"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>'}
      out.innerHTML=r('Address',ip(addr))+r('Prefix','/'+pre)+r('Subnet mask',ip(mask))+r('Wildcard mask',ip((~mask)>>>0))+r('Network address',ip(net))
        +r('Broadcast address',pre>=31?'n/a':ip(bc))+r('First host',ip(first))+r('Last host',ip(last))+r('Total addresses',total.toLocaleString('en-US'))+r('Usable hosts',usable.toLocaleString('en-US'))
        +r('Address type',kind(addr))+r('Class (legacy)',cls(addr))+r('Binary',[addr>>>24,addr>>>16&255,addr>>>8&255,addr&255].map(function(x){return ('00000000'+x.toString(2)).slice(-8)}).join('.'));
      window.__sub={net:ip(net),bc:ip(bc),mask:ip(mask),first:ip(first),last:ip(last),usable:usable};
    }
    $('subGo').addEventListener('click',calc);$('subIn').addEventListener('keydown',function(e){if(e.key==='Enter')calc()});calc();
  }
})();
