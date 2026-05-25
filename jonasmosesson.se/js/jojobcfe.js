var isScrolling = false;
var scrollTimer = null;
var cursor = "";
var cursorX = 0;
var cursorY = -56;

function init() {
  //initCDN();
  initLogo();
  initEvents();
}

function initCDN() {
  const ciResponsive = new window.CIResponsive({
    token: 'aiwvraancq',
    baseURL: 'https://aiwvraancq.cloudimg.io/v7/jonasmosesson.se/'
  });
}

function initLogo() {
  var logoAnim = lottie.loadAnimation({
      container: document.getElementById('logo-anim'), // the dom element that will contain the animation
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'data/logo.json' // the path to the animation json
    });
    logoAnim.addEventListener("complete", function(e) {});
    logoAnim.setSubframe(false);
    logoAnim.addEventListener('data_ready', function(){
      logoAnim.frameRate = 12;
    });

  var scroll = lottie.loadAnimation({
      container: document.getElementById('scroll-boi'), // the dom element that will contain the animation
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'data/scroll-boi.json' // the path to the animation json
    });
    scroll.addEventListener("complete", function(e) {});
    scroll.setSubframe(false);
    scroll.addEventListener('data_ready', function(){
      scroll.frameRate = 12;
    });

  var pointer = lottie.loadAnimation({
      container: document.getElementById('pointer-boi'), // the dom element that will contain the animation
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'data/pointer-boi.json' // the path to the animation json
    });
    pointer.addEventListener("complete", function(e) {});
    pointer.setSubframe(false);
    pointer.addEventListener('data_ready', function(){
      pointer.frameRate = 12;
    });

  var logoBoi = lottie.loadAnimation({
      container: document.getElementById('logo-boi'), // the dom element that will contain the animation
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'data/logo-boi.json' // the path to the animation json
    });
    logoBoi.addEventListener("complete", function(e) {});
    logoBoi.setSubframe(false);
    logoBoi.addEventListener('data_ready', function(){
      pointer.frameRate = 12;
    });
}

function initEvents() {
  window.onbeforeunload = function () {window.scrollTo(0, 0);}
  window.scrollTo(0, 0);

  document.getElementById("logo").addEventListener("click", onLogo);
  document.getElementById("menu-work").addEventListener("click", onWork);
  document.getElementById("menu-about").addEventListener("click", onAbout);
  document.getElementById("hamburger").addEventListener("click", onToggleMenu);
  document.getElementById("pointer-boi-link").addEventListener("click", onLogo);
  window.addEventListener('mousemove',onMouseMove);
  document.addEventListener('resize',onResize);
  onResize();
  window.onscroll = function() { onScroll(); }
  onScroll();

  var i;
  var links = document.getElementsByClassName("link");
  for (i = 0; i < links.length; i++) {
    links[i].addEventListener('mouseover',onOverLink);
    links[i].addEventListener('mouseout',onOutLink);
  }

  var texts = document.getElementsByClassName("text");
  for (i = 0; i < texts.length; i++) {
    texts[i].addEventListener('mouseover',onOverText);
    texts[i].addEventListener('mouseout',onOutText);
  }

  var works = document.getElementsByClassName("work-grid");
  for (i = 0; i < works.length; i++) {
    works[i].addEventListener('click',onWorkItem);
    works[i].addEventListener('mouseleave',onWorkItemLeave);
  }

  document.addEventListener("mouseenter", onEnterScreen);
  document.addEventListener("mouseleave", onLeaveScreen);
}

function onWorkItem(e) {
  this.classList.toggle("open");
}

function onWorkItemLeave(e) {
  this.classList.remove("open");
}

function onEnterScreen(e) {
  //e.stopPropagation();
  document.getElementById("cursors").style.display = is_touch_enabled()? "none" : "block";
}

function onLeaveScreen(e) {
  //e.stopPropagation();
  document.getElementById("cursors").style.display = "none";
}

function onToggleMenu(e) {
  e.preventDefault();
  if (document.getElementById("hamburger").classList.contains("open")) { 
    document.getElementById("hamburger").classList.remove("open");
    closeMenu();
  } else {
    document.getElementById("hamburger").classList.add("open");
    openMenu();
  }
}

function openMenu() {
  document.body.classList.add("menu");
}

function closeMenu() {
  document.body.classList.remove("menu");
  document.getElementById("hamburger").classList.remove("open");
}

function onLogo(e) {
  e.preventDefault();
  document.getElementById("menu-about").classList.remove("selected");
  document.getElementById("menu-work").classList.remove("selected");
  closeMenu();
  window.scroll({top: 0, left: 0, behavior: 'smooth'});
  isScrolling = true;
  setTimeout(function() { onScrollComplete(); }, 3000);
}

function onWork(e) {
  e.preventDefault();
  document.getElementById("menu-about").classList.remove("selected");
  document.getElementById("menu-work").classList.add("selected");
  closeMenu();
  window.scroll({top: document.getElementById("work").offsetTop, left: 0, behavior: 'smooth'});
  isScrolling = true;
  setTimeout(function() { onScrollComplete(); }, 3000);
}

function onAbout(e) {
  e.preventDefault();
  document.getElementById("menu-work").classList.remove("selected");
  document.getElementById("menu-about").classList.remove("selected");
  closeMenu();
  console.log("scroll", document.getElementById("about").offsetTop, document.getElementById("intro").offsetHeight+document.getElementById("work").offsetHeight)
  window.scroll({top: document.getElementById("about").offsetTop, left: 0, behavior: 'smooth'});
  isScrolling = true;
  setTimeout(function() { onScrollComplete(); }, 3000);
}

function onScrollComplete() {
  isScrolling = false;
}

function onOverLink(e) {
  e.stopPropagation();
  setCursor("pointer");
}

function onOutLink(e) {
  setCursor("");
}

function onOverText(e) {
  e.stopPropagation();
  setCursor("text");
}

function onOutText(e) {
  setCursor("");
}

function setCursor(cursorType) {
  cursor = cursorType;
  switch(cursorType) {
    default:
      cursor = "";
      document.getElementById("cursors").classList.remove("pointer");
      document.getElementById("cursors").classList.remove("text");
      break;

    case "pointer":
      document.getElementById("cursors").classList.add("pointer");
      document.getElementById("cursors").classList.remove("text");
      break;

    case "text":
      document.getElementById("cursors").classList.remove("pointer");
      document.getElementById("cursors").classList.add("text");
      break;
  }
}

function onMouseMove(e) {
  cursorX = e.pageX;
  cursorY = e.pageY;
  setCursorPosition();
}

function setCursorPosition() {
  var offsetX = 0;
  var offsetY = 0;
  if (cursor == "" || cursor == "pointer") {
    offsetX = -6;
    offsetY = -1;
  } else if (cursor == "text") {
    offsetX = -17;
    offsetY = -17;

  }

  var scrollOffset = 0;//document.documentElement.scrollTop
  document.getElementById("cursors").style.left = (cursorX + offsetX) + "px";
  document.getElementById("cursors").style.top = (scrollOffset + cursorY + offsetY) + "px";
}

function onScroll() {
  if (!isScrolling) {
    var scrollValue = document.documentElement.scrollTop;
    if (scrollValue >= document.getElementById("about").offsetTop) {
      if (!document.getElementById("menu-about").classList.contains("selected")) {
        document.getElementById("menu-work").classList.remove("selected");
        document.getElementById("menu-about").classList.add("selected");
      }
    } else if (scrollValue >= document.getElementById("work").offsetTop) {
      if (!document.getElementById("menu-work").classList.contains("selected")) {
        document.getElementById("menu-about").classList.remove("selected");
        document.getElementById("menu-work").classList.add("selected");
      }
    } else {
      if ((document.getElementById("menu-work").classList.contains("selected") || document.getElementById("menu-about").classList.contains("selected"))) {
        document.getElementById("menu-about").classList.remove("selected");
        document.getElementById("menu-work").classList.remove("selected");
      }
    }
  }
  setCursorPosition();
  resetTimer();
}

function resetTimer() {
  document.body.classList.remove("paused");
  if (scrollTimer != null) clearTimeout(scrollTimer);
  if (document.documentElement.scrollTop > 100) scrollTimer = setTimeout(function() { onTimerComplete(); }, 1000);
}

function onTimerComplete() {
  scrollTimer = null;
  document.body.classList.add("paused");
}

function is_touch_enabled() { 
    return ( 'ontouchstart' in window ) ||  
           ( navigator.maxTouchPoints > 0 ) || 
           ( navigator.msMaxTouchPoints > 0 ); 
}

function onResize() {
  document.getElementById("cursors").style.display = is_touch_enabled()? "none" : "block";
}

document.addEventListener("DOMContentLoaded", function(event) { 
  init();
});