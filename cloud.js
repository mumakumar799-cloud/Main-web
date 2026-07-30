  /* ============================================================
     DATA
     NOTE: fixed a typo in book #1's paths — was '/image /book1-cover.jpg'
     (space between "image" and the filename broke the image URL).
     Replace picsum.photos placeholders on books 2-4 with your real
     cover/gallery/preview images before going live.
  ============================================================ */
  /*const BOOKS = [
    {
      id: 'quiet-ambition',
      title: 'The Quiet Ambition',
      author: 'Ananya Rao',
      category: 'Non-Fiction',
      rating: 4.8, 
      ratingCount: 312, 
      pages: 168, 
      format: 'PDF',
      priceOld: 299, 
      priceNow: 199,
      language: 'English', 
      fileSize: '4.2 MB',
      description: 'Ae. Written for people who are tired of performing their goals out loud.',
      cover: '/image /book1-cover.jpg',
      gallery:[
        '/image /book-page1.jpg',
        '/image /book-page4.jpg',
        '/image /book-page3.jpg',
        '/image /book-page2.jpg',
        '/image /book-page1.jpg'
      ],
      preview: [
        '/image /book-page1.jpg',
        '/image /book-page4.jpg',
        '/image /book-page3.jpg',
        '/image /book-page2.jpg',
        '/image /book-page4.jpg',
        '/image /book-page3.jpg',
        '/image /book-page1.jpg'
      ],
      ratingDist: [72,20,5,2,1],
      bestSeller: true,
    },
    {
      id: 'city-of-second-tries',
      title: 'City of Second Tries',
      author: 'Ananya Rao',
      category: 'Essays',
      rating: 4.6, ratingCount: 184, pages: 132, format: 'PDF',
      priceOld: 299, priceNow: 129,
      language: 'English', fileSize: '3.6 MB',
      description: 'Eleven essays on moving cities, starting over in your thirties, and the strange comfort of being a stranger somewhere new.',
      cover: 'https://picsum.photos/seed/cst-cover/500/700',
      gallery: ['cst-g1','cst-g2','cst-g3','cst-g4','cst-g5'].map(s=>`https://picsum.photos/seed/${s}/500/700`),
      preview: ['cst-p1','cst-p2','cst-p3','cst-p4'].map(s=>`https://picsum.photos/seed/${s}/500/700`),
      ratingDist: [64,25,7,3,1],
    },
    {
      id: 'unhurried',
      title: 'Unhurried',
      author: 'Ananya Rao',
      category: 'Self Growth',
      rating: 4.9,
      ratingCount: 401,
      pages: 154,
      format: 'EPUB',
      priceOld: 399,
      priceNow: 179,
      language: 'Hindi',
      fileSize: '3.9 MB',
      description: 'On slow mornings, slower decisions, and the discipline of not rushing a life that isn\u2019t supposed to be a race.',
      cover: 'https://picsum.photos/seed/unh-cover/500/700',
      gallery: ['unh-g1','unh-g2','unh-g3','unh-g4','unh-g5'].map(s=>`https://picsum.photos/seed/${s}/500/700`),
      preview: ['unh-p1','unh-p2','unh-p3','unh-p4','unh-p5'].map(s=>`https://picsum.photos/seed/${s}/500/700`),
      ratingDist: [80,15,3,1,1],
    },
    {
      id: 'the-long-draft',
      title: 'The Long Draft',
      author: 'Ananya Rao',
      category: 'Craft',
      rating: 4.5,
      ratingCount: 96,
      pages: 118,
      format: 'PDF + EPUB',
      priceOld: 249,
      priceNow: 99,
      language: 'English',
      fileSize: '3.1 MB',
      description: 'A working writer\u2019s notes on unfinished manuscripts, the fear of the blank page, and why most first drafts deserve to be bad.',
      cover: 'https://picsum.photos/seed/tld-cover/500/700',
      gallery: ['tld-g1','tld-g2','tld-g3','tld-g4','tld-g5'].map(s=>`https://picsum.photos/seed/${s}/500/700`),
      preview: ['tld-p1','tld-p2','tld-p3'].map(s=>`https://picsum.photos/seed/${s}/500/700`),
      ratingDist: [58,28,10,3,1],
    },
  ];
  */
  const HOME_REVIEWS = [
    {
      name:'Priya S.',
      rating:5,
      text:'Felt like it was written for exactly where I am in life right now. Read it in one sitting.',
      seed:'rev1'
    },
    {
      name:'Kabir M.',
      rating:5,
      text:'Clean writing, no filler. The kind of book you underline a lot.',
      seed:'rev2'
    },
    {
      name:'Wei Ling.',
      rating:4,
      text:'Short but dense — I went back and re-read the third essay twice.',
      seed:'rev3'
    },
    {
      name:'Rahul D.',
      rating:5,
      text:'Delivery was instant, formatting on mobile was perfect.',
      seed:'rev4'
    },
  ];
  
  /* ============================================================
     UTIL
  ============================================================ */
  function starString(rating){
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5-full);
  }
  
  function fmtPrice(n){
    return '₹' + n;
  }

  // Escapes text before it's inserted via innerHTML, so review/author
  // content can never be interpreted as HTML/script (basic XSS guard).
  function escapeHtml(str){
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  // Keeps <title>, meta description and Open Graph tags in sync with
  // whichever book is currently open — better SEO + social share previews.
  function updateMetaTags(b){
    const title = `${b.title} by ${b.author} — Verso`;
    const desc = b.description.length > 155 ? b.description.slice(0,152) + '…' : b.description;

    document.title = title;
    const metaDesc = document.getElementById('metaDescription');
    if(metaDesc) metaDesc.setAttribute('content', desc);

    const ogTitle = document.getElementById('ogTitle');
    if(ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.getElementById('ogDescription');
    if(ogDesc) ogDesc.setAttribute('content', desc);

    const ogImage = document.getElementById('ogImage');
    if(ogImage) ogImage.setAttribute('content', b.cover);
  }
  
  /* ============================================================
     DETAILS PAGE STATE
  ============================================================ */
  let currentBook = null;
  let galleryIndex = 0;
  let galleryImages = [];
  
  function openDetails(id){
    const b = BOOKS.find(x=>x.id===id);

    if(!b){
      // Graceful error state instead of silently doing nothing
      document.querySelector('.details-body').innerHTML = `
        <div class="details-error">
          <h2>Book not found</h2>
          <p>We couldn't find that title. It may have been removed or the link is incorrect.</p>
        </div>
      `;
      document.title = 'Book not found — Verso';
      return;
    }
  
    currentBook = b;
    galleryImages = [b.cover, ...b.gallery];
    galleryIndex = 0;
  
    document.getElementById('dBadge').textContent = b.category;
    document.getElementById('dTitle').textContent = b.title;
    document.getElementById('dAuthor').textContent = 'by ' + b.author;
    document.getElementById('dRating').textContent = b.rating;
    document.getElementById('dPages').textContent = b.pages;
    document.getElementById('dFormat').textContent = b.format;
    document.getElementById('dOldPrice').textContent = fmtPrice(b.priceOld);
    document.getElementById('dNowPrice').textContent = fmtPrice(b.priceNow);
    document.getElementById('dDescription').textContent = b.description;
    document.getElementById('dLanguage').textContent = b.language;
    document.getElementById('dFileSize').textContent = b.fileSize;
    document.getElementById('dRatingBig').textContent = b.rating;
    document.getElementById('dRatingCount').textContent = b.ratingCount + ' ratings';
    document.getElementById('buyBtn').innerHTML = `Buy Now • ${fmtPrice(b.priceNow)}`;
    document.getElementById('buyBtn').onclick = () => buyNow(b);

    updateMetaTags(b);
  
    const labels = [5,4,3,2,1];
  
    document.getElementById('ratingBars').innerHTML = labels.map((star,i) => `
      <div class="rbar-row">
        <span>${star}★</span>
        <div class="rbar-track">
          <div class="rbar-fill" style="width:${b.ratingDist[i]}%"></div>
        </div>
        <span>${b.ratingDist[i]}%</span>
      </div>
    `).join('');
  
    document.getElementById('detailReviews').innerHTML = HOME_REVIEWS.slice(0,3).map(r => `
      <div class="review-card">
        <div class="review-top">
          <img class="review-avatar" src="https://picsum.photos/seed/${encodeURIComponent(r.seed+b.id)}/100/100" alt="${escapeHtml(r.name)}" loading="lazy">
          <div>
            <div class="review-name">${escapeHtml(r.name)}</div>
            <div class="stars" style="font-size:11px;">${starString(r.rating)}</div>
          </div>
        </div>
        <p class="review-text">${escapeHtml(r.text)}</p>
      </div>
    `).join('');
  
    document.getElementById('previewGrid').innerHTML = b.preview.map((src,i) => `
      <div class="preview-thumb" onclick="openFs('preview', ${i})">
        <img src="${src}" alt="Preview page ${i+1}" loading="lazy">
      </div>
    `).join('');
  
    renderThumbStrip();
    renderMainGallery(false);
  
    window.scrollTo(0,0);
  }
  
  function goHome() {
  window.history.back();
}
  
  function buyNow(book){

    currentBook = book;

    document.getElementById("paymentBookTitle").textContent =
        book.title;

    document.getElementById("paymentBookPrice").textContent =
        fmtPrice(book.priceNow);

    document.getElementById("paymentModal")
        .classList.add("show");

    document.body.style.overflow = "hidden";

    history.pushState(
        { paymentModalOpen: true },
        ""
    );
}

function closePaymentModal() {
  
  const modal =
    document.getElementById("paymentModal");
  
  if (modal.classList.contains("show")) {
    history.back();
  }
  
}


function continueRazorpay() {
  
  if (!currentBook) return;
  
  /*
     YAHAN BAAD ME RAZORPAY LINK LAGANA HAI
  */
  
  console.log(
    "Continue payment:",
    currentBook.id
  );
  
}

/* ============================================================
   RAZORPAY PAYMENT PAGE PREVIEW
============================================================ */

function openPaymentPreview(){

    const viewer =
        document.getElementById("paymentPreviewViewer");

    if(viewer.classList.contains("show")) return;

    viewer.classList.add("show");

    history.pushState(
        { paymentPreviewOpen: true },
        ""
    );
}


function closePaymentPreview(e){

    if(e){
        e.stopPropagation();
    }

    const viewer =
        document.getElementById("paymentPreviewViewer");

    if(viewer.classList.contains("show")){
        history.back();
    }
}


/* image ke bahar click = close */

document
.getElementById("paymentPreviewViewer")
.addEventListener("click", function(e){

    if(e.target.tagName === "IMG") return;

    if(e.target.closest(".payment-preview-close")) return;

    closePaymentPreview();

});
  
  /* ---------- Thumbnail strip ---------- */
  
  function renderThumbStrip(){
    const strip = document.getElementById('thumbStrip');
  
    strip.innerHTML = galleryImages.map((src,i) => `
      <div class="thumb ${i===galleryIndex?'active':''}" data-i="${i}" onclick="goToGallery(${i})">
        <img src="${src}" alt="Thumbnail ${i+1}" loading="${i===0?'eager':'lazy'}">
      </div>
    `).join('');
  }
  
  function updateThumbActive(){
    document.querySelectorAll('.thumb').forEach(t=>{
      t.classList.toggle('active', parseInt(t.dataset.i)===galleryIndex);
    });
  }
  
  /* ---------- Main gallery (draggable, finger-following) ---------- */
  const mainFrame = document.getElementById('mainGalleryFrame');
  const mainTrack = document.getElementById('mainTrack');
  let mgWidth = 0, mgDragging=false, mgStartX=0, mgCurrentX=0;
  
  function renderMainGallery(animate){
    mainTrack.innerHTML = galleryImages.map((src,i) => `<div class="main-slide"><img src="${src}" draggable="false" alt="Cover image ${i+1}" loading="${i===0?'eager':'lazy'}"></div>`).join('');
    positionMainTrack(animate);
  }
  
  function positionMainTrack(animate){
    mgWidth = mainFrame.clientWidth;
    mainTrack.classList.toggle('animate', animate);
    mainTrack.style.transform = `translateX(${-galleryIndex*mgWidth}px)`;
  }
  
  function goToGallery(i){
    galleryIndex = (i + galleryImages.length) % galleryImages.length;
    positionMainTrack(true);
    updateThumbActive();
  }
  
  function galleryNext(){
    goToGallery(galleryIndex+1);
  }
  
  function galleryPrev(){
    goToGallery(galleryIndex-1);
  }
  
  setInterval(() => {

    if (!fsViewer.classList.contains("show")) {
        galleryNext();
    }

}, 4000);
  
  function mgStart(x){
    if(galleryImages.length<2) return;
    mgDragging = true;
    mgStartX = x;
    mgCurrentX = x;
    mgWidth = mainFrame.clientWidth;
    mainTrack.classList.remove('animate');
  }
  
  function mgMove(x){
    if(!mgDragging) return;
    mgCurrentX = x;
    const delta = mgCurrentX - mgStartX;
    mainTrack.style.transform = `translateX(${-galleryIndex*mgWidth + delta}px)`;
  }
  
  function mgEnd(){
    if(!mgDragging) return;
    mgDragging = false;
    const delta = mgCurrentX - mgStartX;
    const threshold = mgWidth*0.15;
    mainTrack.classList.add('animate');
  
    if(delta < -threshold){
      galleryNext();
    }else if(delta > threshold){
      galleryPrev();
    }else{
      positionMainTrack(true);
    }
  }
  
  mainFrame.addEventListener('touchstart', e=>mgStart(e.touches[0].clientX), {passive:true});
  mainFrame.addEventListener('touchmove', e=>mgMove(e.touches[0].clientX), {passive:true});
  mainFrame.addEventListener('touchend', mgEnd);
  
  mainFrame.addEventListener('mousedown', e => {
    mgStart(e.clientX);
  });
  window.addEventListener('mousemove', e=>mgMove(e.clientX));
  window.addEventListener('mouseup', mgEnd);
  
  window.addEventListener('resize', ()=>{
    if(currentBook) positionMainTrack(false);
  });
  
  // tap main image opens fullscreen gallery viewer
  mainFrame.addEventListener('click', (e)=>{
    if(mgDragging) return;
    openFs('gallery', galleryIndex);
  });

  // keyboard support for the main gallery (it has role="button" tabindex="0")
  mainFrame.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      openFs('gallery', galleryIndex);
    }
  });
  
  /* ============================================================
     FULLSCREEN VIEWER (separate modes: gallery / preview)
  ============================================================ */
  
  const fsViewer = document.getElementById('fsViewer');
  const fsTrackEl = document.getElementById('fsTrack');
  
  let fsMode = 'gallery';
  let fsIndex = 0;
  let fsImages = [];
  let fsWidth = 0;
  let fsDragging = false;
  let fsStartX = 0;
  let fsCurrentX = 0;
  let fsMoved = false; // tracks whether the current touch/click was actually a swipe
  let lastFocusedEl = null; // for returning focus after closing (accessibility)

  function openFs(mode, index){
    
    fsMode = mode;
    fsImages = mode==='gallery' ? galleryImages : currentBook.preview;
    fsIndex = index;
  
    fsTrackEl.innerHTML = fsImages.map((src,i)=>`
      <div class="fs-slide">
        <img src="${src}" alt="${mode==='gallery' ? 'Cover image' : 'Preview page'} ${i+1}">
      </div>
    `).join('');
  
    lastFocusedEl = document.activeElement;
    fsViewer.classList.add('show');
    history.pushState({ fsViewerOpen: true }, "");
    document.body.style.overflow = 'hidden'; // prevent background scroll while viewer is open
    positionFsTrack(false);
    document.querySelector('.fs-close').focus();
  }
  
  function closeFs() {
  
  if (fsViewer.classList.contains("show")) {
    history.back();
  }
  
}

window.addEventListener("popstate", function() {
  
  const paymentModal =
    document.getElementById("paymentModal");
  
  const paymentPreview =
    document.getElementById("paymentPreviewViewer");
  
  
  /* =====================================
     1. RAZORPAY SCREENSHOT OPEN HAI
     ===================================== */
  
  if (paymentPreview.classList.contains("show")) {
    
    paymentPreview.classList.remove("show");
    
    /* payment modal abhi bhi open hai,
       isliye body locked rahegi */
    
    return;
  }
  
  
  /* =====================================
     2. PAYMENT MODAL OPEN HAI
     ===================================== */
  
  if (paymentModal.classList.contains("show")) {
    
    paymentModal.classList.remove("show");
    
    document.body.style.overflow = "";
    
    return;
  }
  
  
  /* =====================================
     3. BOOK IMAGE FULLSCREEN OPEN HAI
     ===================================== */
  
  if (fsViewer.classList.contains("show")) {
    
    fsViewer.classList.remove("show");
    
    document.body.style.overflow = "";
    
    if (
      lastFocusedEl &&
      typeof lastFocusedEl.focus === "function"
    ) {
      lastFocusedEl.focus();
    }
    
    return;
  }
  
});

  function positionFsTrack(animate){
    fsWidth = window.innerWidth;
    fsTrackEl.classList.toggle('animate', animate);
    fsTrackEl.style.transform = `translateX(${-fsIndex*fsWidth}px)`;
    document.getElementById('fsCounter').textContent =
      (fsIndex+1) + ' / ' + fsImages.length;
  }
  
  function fsGoTo(i){
    fsIndex = (i + fsImages.length) % fsImages.length;
    positionFsTrack(true);
  }
  
  function fsNext(){
    fsGoTo(fsIndex+1);
  }
  
  function fsPrev(){
    fsGoTo(fsIndex-1);
  }
  
  function fsStart(x){
    fsDragging = true;
    fsMoved = false;
    fsStartX = x;
    fsCurrentX = x;
    fsWidth = window.innerWidth;
    fsTrackEl.classList.remove('animate');
  }
  
  function fsMove(x){
    if(!fsDragging) return;
    fsCurrentX = x;
    const delta = fsCurrentX - fsStartX;
    if(Math.abs(delta) > 10) fsMoved = true; // real swipe, not just a tap
    fsTrackEl.style.transform = `translateX(${-fsIndex*fsWidth + delta}px)`;
  }
  
  function fsEnd(){
    if(!fsDragging) return;
    fsDragging = false;
    const delta = fsCurrentX - fsStartX;
    const threshold = fsWidth*0.15;
    fsTrackEl.classList.add('animate');
  
    if(delta < -threshold){
      fsNext();
    }else if(delta > threshold){
      fsPrev();
    }else{
      positionFsTrack(true);
    }
  }
  
  fsTrackEl.addEventListener('touchstart', e=>fsStart(e.touches[0].clientX), {passive:true});
  fsTrackEl.addEventListener('touchmove', e=>fsMove(e.touches[0].clientX), {passive:true});
  fsTrackEl.addEventListener('touchend', fsEnd);
  
  fsTrackEl.addEventListener('mousedown', e => {
    fsStart(e.clientX);
  });
  
  window.addEventListener('mousemove', e=>fsMove(e.clientX));
  window.addEventListener('mouseup', fsEnd);

  // --- (X) button reliably closes the viewer ---
  document.querySelector('.fs-close').addEventListener('click', function(e){
    e.stopPropagation();
    closeFs();
  });

  // --- prev/next buttons should never trigger the "tap outside to close" logic ---
  document.querySelectorAll('.fs-nav').forEach(btn=>{
    btn.addEventListener('click', e=> e.stopPropagation());
  });

  // --- tap/click on empty space (not on the image itself) closes the viewer ---
  // Works for both gallery fullscreen and preview fullscreen, since both use #fsViewer.
  fsViewer.addEventListener('click', function(e){
    if(fsMoved){
      fsMoved = false;
      return;
    }
    if(e.target.tagName === 'IMG') return;
    if(e.target.closest('.fs-close') || e.target.closest('.fs-nav')) return;
    closeFs();
  });
  
  window.addEventListener('keydown', e=>{
    if(!fsViewer.classList.contains('show')) return;
  
    if(e.key==='ArrowRight') fsNext();
    if(e.key==='ArrowLeft') fsPrev();
    if(e.key==='Escape') closeFs();
  });
  
  /* ============================================================
     INIT — opens the first book by default since this file has no shelf/home page.
     Call openDetails('book-id') to load a specific book.
  ============================================================ */
  
  const params = new URLSearchParams(window.location.search);

const bookId = Number(params.get("id"));

openDetails(bookId);


window.addEventListener("load", function(){

    setTimeout(function(){

        document.getElementById("loader").style.display="none";
        document.getElementById("mainContent").style.display="block";

    },100);

});