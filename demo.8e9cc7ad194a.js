(function(){
      var target=new URL('./index.html',location.href);
      target.search=location.search;
      target.hash=location.hash;
      if(target.searchParams.get('book-fix')==='133'){
        if(window.__bookMobileBoot)window.__bookMobileBoot.fail('网页版本尚未更新，请稍后重试。');
        return;
      }
      target.searchParams.set('book-fix','133');
      location.replace(target.href);
    })();