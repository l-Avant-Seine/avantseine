console.log('script main')

document.addEventListener('DOMContentLoaded', () => {

console.log('BEGIN')


  /* VARIABLES */
  $body = document.body;
  $masthead = document.getElementById('masthead');
  $main = document.getElementById('primary');
  $main_nav = document.getElementById('site-navigation');

  /* UTILS */

  const checkHeights = ( elements ) => {

    if( elements !== undefined ) {
      let max_height = 0;
      elements.forEach( el => {
        el.style.height = 'auto';
        if( el.offsetHeight > max_height ) max_height = el.offsetHeight
      })

      elements.forEach(el => {
        el.style.height = `${max_height}px`
      })
    }

  }



console.log('STEP SWIPER')

  /* SWIPER */
  
  const swiperCover = new Swiper('.swiper-cover', {
    slidesPerView : 1,
    spaceBetween : 0,
    loop: true,
    navigation: {
      nextEl: '.swiper-btn-next',
      prevEl: '.swiper-btn-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
    },
    on: {
      init: function() {
        console.log('swiper init');
        if( typeof Plyr !== 'undefined' ) {
          const players = Array.from(document.querySelectorAll('.js-player')).map((p) => {
            const player = new Plyr(p, {
              hideControls: true,
              autoplay: true,
              muted: true,
              loop: { active: true },
              storage: { enabled: false },
              youtube: { noCookie: true, rel: 0, showinfo: 0, iv_load_policy: 3, modestbranding: 1 }
            })
            player.muted = true;

            const sound_trigger = p.previousElementSibling;
            sound_trigger.addEventListener('click', () => {

              if( sound_trigger.classList.contains('on') ) {
                console.log('off')
                player.muted = true;
                sound_trigger.classList.remove('on')
              }
              else {
                console.log('off')
                player.muted = false;
                player.volume = 1;
                sound_trigger.classList.add('on')
              }

            })

            
          });
        }
      }
    }
  });

  const swiperSpectacles = new Swiper('.swiper-spectacles', {
    slidesPerView : 4,
    slidesPerGroup: 2,
    spaceBetween : 20,
    loop: false,
    navigation: {
      nextEl: '.swiper-btn-next',
      prevEl: '.swiper-btn-prev',
    },
    breakpoints: {
                      200: {
                        slidesPerView : 1.2,
                        slidesPerGroup: 1,
                      },
                      800: {
                        slidesPerView : 2.2,
                        slidesPerGroup: 1,
                      },
                      1000: {
                        slidesPerView : 3,
                        slidesPerGroup: 2,
                      },
                      1300: {
                        slidesPerView : 3,
                        slidesPerGroup: 3,
                      },
                      1900: {
                        slidesPerView : 4,
                        slidesPerGroup: 3,
                      }
    },
    on: {
      init: function() {
        console.log('swiper init');
       
        const blocs = document.querySelectorAll('.swiper-spectacles .bloc_event')
        if( blocs !== undefined ) {
          checkHeights( blocs )

          window.addEventListener("resize", () => {
            checkHeights( blocs )
          }); 
          
        }

      }
    }
  });

  const swiperVisuels = new Swiper('.swiper-visuels', {
    spaceBetween : 40,
    //centeredSlides: true,
    navigation: {
      nextEl: '.swiper-btn-next',
      prevEl: '.swiper-btn-prev',
    },
    breakpoints: {
      200: {
        slidesPerView : 1.2,
        slidesPerGroup: 1,
      },
      1000: {
        slidesPerView : 2,
        slidesPerGroup: 1,
      },
      1600: {
        slidesPerView : 3,
        slidesPerGroup: 1,
      }
    }
  });


  const swiperMagazine = new Swiper('.swiper-magazine', {
    slidesPerView : 3.5,
    slidesPerGroup: 3,
    spaceBetween : 20,
    navigation: {
      nextEl: '.swiper-btn-next',
      prevEl: '.swiper-btn-prev',
    },
    breakpoints: {
      200: {
        slidesPerView : 1.2,
        slidesPerGroup: 1,
      },
      600: {
        slidesPerView : 2.2,
        slidesPerGroup: 2,
      },
      1200: {
        slidesPerView : 4,
        slidesPerGroup: 3,
      }
    }
  });


console.log('HEAD')


  /* HEAD */

  let didScroll;
  let lastScrollTop = 0;
  let delta = 20;

    const documentIsScrolling = function () {
        didScroll = true;

        // Handle menu
        setInterval(function() {
            if (didScroll) {
                handleScrollForMenu();
                didScroll = false;
            }
        }, 250);
    }


    const handleScrollForMenu = function () {
        let st = window.scrollY;

        // Make sure they scroll more than delta
        if(Math.abs(lastScrollTop - st) <= delta)
            return;
        
        if( st < 50 ) {
            //console.log('documentIsScrolling BACKTOTHETOP');
            document.getElementById('page').classList.remove('scrolling')
            $masthead.classList.remove('fixed');
            $masthead.classList.remove('in');
        }
        else if (st > lastScrollTop ){
            // console.log('documentIsScrolling DOWN');
            document.getElementById('page').classList.add('scrolling')
            $masthead.classList.add('fixed');
            $masthead.classList.remove('in');
        } 
        else {
            // console.log('documentIsScrolling UP');
            document.getElementById('page').classList.add('scrolling')
            $masthead.classList.add('in');
        }

        lastScrollTop = st;
    }


    const item_opened = document.querySelector('.current-menu-ancestor .sub-menu');
    if(item_opened) item_opened.classList.add('displayed');


    const parent_items = document.querySelectorAll('.menu-item-has-children > a');
    const sub_menus = document.querySelectorAll('.sub-menu');

    parent_items.forEach(el => {
      el.addEventListener('click', event => {
        event.preventDefault()
        const displayed = document.querySelector('.sub-menu.displayed')
        if( displayed ) displayed.classList.remove('displayed');
        el.nextElementSibling.classList.add('displayed');

      })
    })





    const close_menu = document.querySelector('#close_menu');
    const menu_trigger = document.querySelector('#open_menu');
    const site_navigation = document.querySelector('#site-navigation');

    menu_trigger.addEventListener('click', () => {
      site_navigation.classList.add('open');
      $body.classList.add('no-scroll')
    })
    close_menu.addEventListener('click', () => {
      site_navigation.classList.remove('open');
      $body.classList.remove('no-scroll')
    })




  /* SAISONS ARCHIVES */

  const archives_groups = document.querySelectorAll('.archives_group');

  if(archives_groups) {
    archives_groups.forEach( el => {
      const title = el.querySelector('.group_title');
      const list = el.querySelector('.group_list');

      const list_height = list.offsetHeight;
      list.style.maxHeight = list_height + 'px';

      list.classList.add('small')
      
      title.addEventListener('click', () => {

        if( el.classList.contains('open') ) {
          el.classList.remove('open');
          el.querySelector('.group_list').classList.add('small')
        }
        else {

          const small = document.querySelector('.group_list:not(.small)')
          if( small ) small.classList.add('small');

          el.classList.add('open');
          el.querySelector('.group_list').classList.remove('small')

          //title.scrollIntoView();
        }

      })
    })
  }

console.log('STEP ACCORDEON')

  /* ACCORDEONS */
  const accordeons = document.querySelectorAll('.entry-accordeon');

  if (accordeons) {
    accordeons.forEach( el => {

      const title = el.querySelector('.accordeon-title');
      const content = el.querySelector('.accordeon-content');
      const content_height = content.offsetHeight;
      content.style.maxHeight = content_height + 'px';

      el.classList.add('close');

      title.addEventListener('click', event => {
        event.preventDefault();

        el.classList.toggle('close');
        el.querySelector('span').classList.toggle('icon-fleche_accordeon').toggle('icon-fleche_accordeon-bottom');
      });
      
    })
  }



    /*
    * EVENT BLOCS HEIGHTS 
    */ 


  const archive_lists = document.querySelectorAll('.archive_list')
  archive_lists.forEach( el => {
    const archive_items = el.querySelectorAll('.archive_item')
    if( archive_items !== undefined ) {
      checkHeights( archive_items )
      window.addEventListener("resize", () => {
        checkHeights( archive_items )
      }); 
    }
  });






    /*
    * CALANDAR 
    */ 
  const calendar = document.querySelector('.mod_calendar');

  if( calendar ) {
  const title = calendar.getAttribute('data-title');
  const loader = document.querySelector('#loader');
  const calendar_inner = document.querySelector('#calendar_inner');

  // DATAS
    let swiperCalendar, swiperDates;
    const data = new FormData();
    const ajaxurl = ajax_datas.ajaxUrl;
    data.set('nonce', ajax_datas.nonce);

    const fetchAndDisplayDatas = async ( append = false ) => {

        data.set('action', 'get_events');
        data.set('title', title);

        fetch(ajaxurl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Cache-Control': 'no-cache',
            },
            body: new URLSearchParams(data),
        })
        .then( response => { return response.json();  } )
        .then( body => {

            if (!body.success) return;

            if( append ) {
                setTimeout( () => {
                    calendar_inner.insertAdjacentHTML('beforeend', body.data); 
                }, 400)
            } else {
                setTimeout( () => {
                    calendar_inner.innerHTML = body.data;                   
                }, 400)
            }
          
        })
        .then( () => {
            console.log('then')

            setTimeout( () => {

                  swiperCalendar = new Swiper('.swiper-calendar', {
                    slidesPerView : 3,
                    slidesPerGroup: 3,
                    spaceBetween : 20,
                    fadeEffect: { crossFade: true, },
                    navigation: {
                      nextEl: '.cal-btn-next',
                      prevEl: '.cal-btn-prev',
                    },
                    breakpoints: {
                      200: {
                        slidesPerView : 1.2,
                        slidesPerGroup: 1,
                      },
                      800: {
                        slidesPerView : 2.2,
                        slidesPerGroup: 1,
                      },
                      1100: {
                        slidesPerView : 3,
                        slidesPerGroup: 2,
                      },
                      1400: {
                        slidesPerView : 4,
                        slidesPerGroup: 3,
                      },
                      2200: {
                        slidesPerView : 5,
                        slidesPerGroup: 3,
                      }
                    }
                  });

                  swiperDates = new Swiper('.swiper-dates', {
                    slidesPerView: "auto",
                    freeMode: true,
                    spaceBetween : 10,
                    navigation: {
                      nextEl: '.dates-btn-next',
                      prevEl: '.dates-btn-prev',
                    },
                    breakpoints: {
                      200: {
                        slidesPerGroup: 4,
                      },
                      820: {
                        slidesPerGroup: 7,
                      },
                      1200: {
                        slidesPerGroup: 7,
                      },
                      1600: {
                        slidesPerGroup: 15,
                      }
                    }
                  });

                const blocs = document.querySelectorAll('.swiper-calendar .bloc_event')
                if( blocs !== undefined ) {
                  checkHeights( blocs )
                  window.addEventListener("resize", () => {
                    checkHeights( blocs )
                  }); 
                }

            }, 1000)
        })
        .then( () => {

          setTimeout( () => {
            calendar.classList.remove('loading')
            calendar_inner.classList.add('visible')
            loader.classList.add('hidden');


            const dates = document.querySelectorAll('.date');
            dates.forEach( el => {
              el.addEventListener('click', () => {
                console.log('fgege')

                const i = el.getAttribute('data-index');

                swiperCalendar.slideTo(i, 100)

              })
            })
          }, 1000 )

        });
    }

    fetchAndDisplayDatas( false );

  }
  


  const popin = document.querySelector('#popin'); 
  const popin_close = document.querySelector('#popin_close'); 
  const popin_link = document.querySelector('#popin .btn'); 
  if (popin) {

    if( ! sessionStorage.getItem('popin_closed') ) {
      popin.classList.remove('hidden');
    }
    popin_close.addEventListener('click', () => {
      popin.classList.add('hidden');
      sessionStorage.setItem('popin_closed', true);
    })
    if(popin_link) {
      popin_link.addEventListener('click', () => {
        sessionStorage.setItem('popin_closed', true);
      })
    }
  }



  if( document.querySelector('.event .single_header')) {
    const players = Array.from(document.querySelectorAll('.js-player')).map((p) => {
      const player = new Plyr(p, {
        hideControls: true,
        autoplay: true,
        muted: true,
        loop: { active: true },
        storage: { enabled: false },
        youtube: { noCookie: true, rel: 0, showinfo: 0, iv_load_policy: 3, modestbranding: 1 }
      })
      player.muted = true;

      const sound_trigger = document.querySelector('#trigger_sound');
      sound_trigger.addEventListener('click', () => {

        if( sound_trigger.classList.contains('on') ) {
          console.log('off')
          player.muted = true;
          sound_trigger.classList.remove('on')
        }
        else {
          console.log('off')
          player.muted = false;
          player.volume = 1;
          sound_trigger.classList.add('on')
        }

      })

    });
  }


  const searchform_trigger = document.querySelector('#searchform_trigger');
  const searchform = document.querySelector('#searchform');
  searchform_trigger.addEventListener('click', () => {
    searchform.classList.toggle('closed');
  })

  /* EVENTS */

  document.addEventListener("scroll", documentIsScrolling, false);

  console.log('ENDING STEP')
})