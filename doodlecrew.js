let DATA_doodlecrew = [
  {
    "title" : "Smallweb Subway",
    "url"   : "gusbus.space/smallweb-subway/",
    "owner" : "Gus Becker"
  },
  {
    "title" : "feuer-in-soho.art",
    "url"   : "feuer-in-soho.art/",
    "owner" : "Soho"
  },
  {
    "title" : "my art 2026",
    "url"   : "uuupah.neocities.org/art/my-art-2026/",
    "owner" : "uuupah"
  },
  {
    "title" : "s0mewhy/art",
    "url"   : "s0mewhy.neocities.org/",
    "owner" : "s0mewhy"
  },
  {
    "title" : "Aero Art Site",
    "url"   : "gemmiewow.com/",
    "owner" : "Gemmie"
  },
  {
    "title" : "slime pond comics",
    "url"   : "abslimeware.neocities.org/comic/",
    "owner" : "candycanearter07"
  },
  {
    "title" : "Marcy Chow Doodles",
    "url"   : "marcychowdoodles.neocities.org/",
    "owner" : "Marcy Chow"
  },
  {
    "title" : "varve's art gallery",
    "url"   : "www.write-on.org/art/",
    "owner" : "varve"
  },
  {
    "title" : "GUTTERGHOSTT",
    "url"   : "gutterghostt.neocities.org/pages/links",
    "owner" : "Ghostt"
  },
  {
    "title" : "Honora's web garden",
    "url"   : "honora.neocities.org/about",
    "owner" : "Honora"
  },
  {
    "title" : "Gus's Scifi Gallery",
    "url"   : "gusbus.space/scifi/",
    "owner" : "Gus Becker"
  },
  {
    "title" : "The Magic Pencil",
    "url"   : "davethedoodler.neocities.org/",
    "owner" : "Doodledave"
  },
  {
    "title" : "DoodleBot",
    "url"   : "gusbus.space/doodlebot/",
    "owner" : "Gus Becker"
  }
]
// Currently out-of-date sites (to add back into JSON):
  // {
  //   "name" : "Doodles",
  //   "url" : "art.bymegan.com/doodles.html",
  //   "owner" : "Megan Chesterton"
  // },
  // {
  //   "name" : "Webring Landing Page",
  //   "url" : "yamasztuka.com/artindex.html",
  //   "owner" : "Yamasztuka"
  // }


let thisURL_doodlecrew;
let thisSite_doodlecrew;
let matchedSiteIndex_doodlecrew;
let matchedSite_doodlecrew;
let prevSiteIndex_doodlecrew;
let nextSiteIndex_doodlecrew;

// Set site data regardless of widget creation;
document.addEventListener('DOMContentLoaded', function() {
  setData_doodlecrew();
}, false);

class Webring_doodlecrew extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.shadowRoot.appendChild(template_doodlecrew.content.cloneNode(true));
  }
}

function setData_doodlecrew() {
  console.log('---------------')
  console.log('doodlecrew line')
  console.log('---------------')
  if (typeof forceURL_doodlecrew !== 'undefined') {
    console.log('forceURL_doodlecrew: ', forceURL_doodlecrew)
    thisSite_doodlecrew = forceURL_doodlecrew
  } else {
    thisURL_doodlecrew = new URL(window.location.href);
    thisSite_doodlecrew = (
      thisURL_doodlecrew.hostname + thisURL_doodlecrew.pathname
    )
  }
  console.log("This site: "+thisSite_doodlecrew)
  matchedSiteIndex_doodlecrew = DATA_doodlecrew.map(x => x.url).indexOf(thisSite_doodlecrew)
  matchedSite_doodlecrew = DATA_doodlecrew[matchedSiteIndex_doodlecrew];
  if (matchedSite_doodlecrew != null) {
    console.log("Site successfully matched!")
    prevSiteIndex_doodlecrew = matchedSiteIndex_doodlecrew - 1;
    if (prevSiteIndex_doodlecrew === -1) {
      prevSiteIndex_doodlecrew = DATA_doodlecrew.length - 1;
    }
    console.log(
      "Previous site: "+DATA_doodlecrew[prevSiteIndex_doodlecrew].url)
    nextSiteIndex_doodlecrew = matchedSiteIndex_doodlecrew + 1;
    if (nextSiteIndex_doodlecrew === DATA_doodlecrew.length) {
      nextSiteIndex_doodlecrew = 0;
    }
    console.log("Next site: "+DATA_doodlecrew[nextSiteIndex_doodlecrew].url)
  } else {
    console.log("Matched site: Not found.")
  }
}

let template_doodlecrew = document.createElement("template");
customElements.define('smallweb-subway-doodlecrew', Webring_doodlecrew);
insertWidget_doodlecrew();

function getHostName_doodlecrew(url) {
  // this is a bit of a cheat that leverages the URL type to get the hostname automagically
  return new URL(url).hostname;
}

function goToPrev_doodlecrew() {
  // Adding '//' treats the link as an external site, even without "https:"
  location.href = '//' + DATA_doodlecrew[prevSiteIndex_doodlecrew].url
}

function goToNext_doodlecrew() {
  // Adding '//' treats the link as an external site, even without "https:"
  location.href = '//' + DATA_doodlecrew[nextSiteIndex_doodlecrew].url
}

function goTo_doodlecrew() {
  // The leading '//' treats the link as an external site, even without "https:"
  window.open('//gusbus.space/smallweb-subway/doodlecrew')
}

function insertWidget_doodlecrew() {
  template_doodlecrew.innerHTML = `
    <div class="webring_doodlecrew">
      <h3><a href="//gusbus.space/smallweb-subway" target="_blank">The Smallweb Subway</a></h3>
      <div>
        <button id="tri-left" onclick="goToPrev_doodlecrew()"></button>
        <div id="line">
          <div id="outer-circle">
            <div id="inner-circle"></div>
          </div>
        </div>
        <button id="tri-right" onclick="goToNext_doodlecrew()"></button>
      </div>
      <div>
        <button id="label_doodlecrew" onclick="goTo_doodlecrew()" title="Miscellaneous artists' sites and sites of members of the Doodle Crew Discord server">Artists</button>
      </div>
    </div>

    <style>
      .webring_doodlecrew {
        width: 100%;
        height: auto;
      }
      .webring_doodlecrew > div {
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      }
      h3 {
        text-align: center;
        margin-bottom: 10px;
        padding-top: 10px;
      }
      p {
        text-align: center;
        margin-top: 10px;
        margin-bottom: 10px;
        padding-bottom: 10px;
      }
      #tri-left {
        width: 0;
        height: 0;
        background: none;
        border-top: 20px solid transparent;
        border-left: none;
        border-right: 40px solid #25b233;
        border-bottom: 20px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left:hover {
        border-top: 20px solid transparent;
        border-left: none;
        border-right: 40px solid black;
        border-bottom: 20px solid transparent;
      }
      #tri-right {
        width: 0;
        height: 0;
        background: none;
        border-top: 20px solid transparent;
        border-left: 40px solid #25b233;
        border-right: none;
        border-bottom: 20px solid transparent;
        cursor: pointer;
      }
      #tri-right:hover {
        border-top: 20px solid transparent;
        border-left: 40px solid black;
        border-right: none;
        border-bottom: 20px solid transparent;
      }
      #line {
        width: 120px;
        height: 20px;
        background: #25b233;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #outer-circle {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-circle {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }
      #label_doodlecrew {
        margin-top: 10px;
        width: 100px;
        height: 30px;
        border-radius: 15px;
        background: #25b233;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_doodlecrew:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
    </style>
  `;
}
