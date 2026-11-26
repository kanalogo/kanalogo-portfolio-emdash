/**
* 最大幅に基づいてviewport設定を切り替える関数。
* @function
* @param {number} maxWidth - viewportを固定する際の最大幅
*/
const switchViewport = (maxWidth) => {
    const viewport = document.querySelector('meta[name="viewport"]');
    const value =
      window.outerWidth > maxWidth
        ? "width=device-width,initial-scale=1"
        : `width=${maxWidth}`;
    if (viewport.getAttribute("content") !== value) {
      viewport.setAttribute("content", value);
    }
  };
  addEventListener("resize", () => switchViewport(375));
  switchViewport(375);

 
      // ハンバーガーメニュー
    document.addEventListener("DOMContentLoaded", () => {
    //定義
    const drawerIcon = document.querySelector('.drawer__icon');
    const drawer = document.querySelector('.drawer');
    const drawerNavItem = document.querySelectorAll('.drawer__body a[href^="#"]');
    const headerHeight = document.querySelector('header').offsetHeight;
    const headerNav = document.querySelector('.header__navigation');
    const breakpoint = 768;
    const body = document.body;
    const header = document.querySelector('.header');
    let isMenuOpen = false;
    let isMenuOpenAtBreakpoint = false;
  
    //メニューを開くアニメーション
    const openMenu = () => {
      if (!drawer.classList.contains("is-show")) {
        drawer.classList.add("is-show");
        drawerIcon.classList.add("is-show");
        headerNav?.classList.add("is-show");
        header?.classList.add("is-show");
        body.style.overflow = "hidden"; // スクロールを無効化
      }
    }
  
    //メニューを閉じるアニメーション
    const closeMenu = () => {
      if (drawer.classList.contains("is-show")) {
        drawer.classList.remove("is-show");
        drawerIcon.classList.remove("is-show");
        headerNav?.classList.remove("is-show");
        header?.classList.remove("is-show");
        isMenuOpen = false;
        body.style.overflow = ""; // スクロールを有効化
      }
    }
  
    //メニューの開閉動作
    const toggleMenu = () => {
      if (!drawer.classList.contains("is-show")) {
        openMenu();
      } else {
        closeMenu();
      }
    };
  
    //リサイズ処理
    const handleResize = () => {
      const bp = breakpoint;
      const windowWidth = window.innerWidth;
      if (windowWidth > bp && isMenuOpenAtBreakpoint) {
        closeMenu();
      } else if (windowWidth <= bp && drawer.classList.contains("is-show")) {
        isMenuOpenAtBreakpoint = true;
      }
    };
  
    //メニュー外クリック処理
    const clickOuter = (event) => {
      if (drawer.classList.contains("is-show") && !drawer.contains(event.target) && isMenuOpen) {
        closeMenu();
      } else if (drawer.classList.contains("is-show") && !drawer.contains(event.target)) {
        isMenuOpen = true;
      }
    }
  
    //該当箇所までスクロール
    const linkScroll = (target) => {
      if (target) {
        const targetPosition = target.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = targetPosition - headerHeight;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  
    //ヘッダーアイコン クリック時
    drawerIcon.addEventListener("click", toggleMenu);
    //画面幅リサイズ時
    window.addEventListener("resize", handleResize);
    //メニュー外クリック時
    document.addEventListener("click", clickOuter);
    //ページ内リンクナビメニュー クリック時
    drawerNavItem.forEach(item => {
      item.addEventListener("click", event => {
        event.preventDefault();
        closeMenu();
        const targetItem = document.querySelector(item.getAttribute("href"));
        linkScroll(targetItem);
      });
    });
  });
  
  document.addEventListener('DOMContentLoaded', function() {
    const dialogs = document.querySelectorAll('.dialog');
    const modalBg = document.querySelector('.modal-bg');
    const body = document.querySelector('body');
    
    // ダイアログを開く
    const open = document.querySelectorAll('.modal__open-btn');
    open.forEach(button => {
      button.addEventListener('click', () => {
        const dialogId = button.getAttribute('data-id');
        body.style.overflowY = 'hidden';
        modalBg.classList.add('js-show');
        dialogs.forEach(dialog => {
            if(dialogId === dialog.id) {
                dialog.classList.add('js-show');
            }
        })
        
      });
    });
  
    // ダイアログを閉じる
    modalBg.addEventListener('click', () => {
        body.style.overflowY = 'auto';
        modalBg.classList.remove('js-show');
        dialogs.forEach(dialog => {
                dialog.classList.remove('js-show');
          
        })
      });
  });

  //Lenis ===========
let lenis = null;
let breakpoint = 768;

function initializeLenis() {
  if (window.innerWidth >= breakpoint && !lenis) {
    lenis = new Lenis({
      // Lenisの設定
    });
    function raf(time) {
      if (lenis) {
        lenis.raf(time);
      }
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

function destroyLenis() {
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}

// ウィンドウのリサイズ時にもLenisのインスタンスを再初期化
window.addEventListener('resize', function() {
  if (window.innerWidth >= breakpoint) {
    initializeLenis();
  } else {
    destroyLenis();
  }
});

// 初期化
initializeLenis();


  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);
  