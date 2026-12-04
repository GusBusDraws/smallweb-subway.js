  ////////////////////
 // Scifi x Comics //
////////////////////

class Webring_scifi_comics extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.shadowRoot.appendChild(template_scifi_comics.content.cloneNode(true));
  }
}

let template_scifi_comics = document.createElement("template");
customElements.define('smallweb-subway-scifi_comics', Webring_scifi_comics);
insertWidget_scifi_comics();

function insertWidget_scifi_comics() {
  template_scifi_comics.innerHTML = `
    <div class="webring_scifi_comics">
      <h3>The Smallweb Subway</h3>
      <div>
        <div class="lines">
          <div>
            <button id="tri-left_scifi" onclick="goToPrev_scifi()"></button>
            <div id="line_scifi">
            </div>
            <button id="tri-right_scifi" onclick="goToNext_scifi()"></button>
          </div>
          <div>
            <button id="tri-left_comics" onclick="goToPrev_comics()"></button>
            <div id="line_comics">
            </div>
            <button id="tri-right_comics" onclick="goToNext_comics()"></button>
          </div>
        </div>
        <div class="station">
          <div id="outer-black">
            <div id="outer-white">
              <div id="inner-black">
                <div id="inner-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button id="label_scifi" onclick="goTo_scifi()" title="Sites with original scifi artwork or themes">SCIFI</button>
        <button id="label_comics" onclick="goTo_comics()" title="Sites with original comics">COMICS</button>
      </div>
    </div>

    <style>
      .webring_scifi_comics {
        width: 100%;
        height: auto;
      }
      .webring_scifi_comics > div {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .lines {
        position: absolute;
      }
      .lines > div {
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      }
      .station {
        z-index: 1;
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

      /*********/
      /* scifi */
      /*********/
      #tri-left_scifi {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #A1A3A1;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_scifi:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_scifi {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #A1A3A1;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_scifi:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_scifi {
        width: 120px;
        height: 20px;
        background: #A1A3A1;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /**********/
      /* Comics */
      /**********/

      #tri-left_comics {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #f7941d;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_comics:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_comics {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #f7941d;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_comics:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_comics {
        width: 120px;
        height: 20px;
        background: #f7941d;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #inner-black {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-white {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }
      #label_scifi {
        margin-top: 10px;
        margin-left: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #A1A3A1;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_scifi:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
      #label_comics {
        margin-top: 10px;
        margin-right: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #f7941d;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_comics:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
    </style>
  `;
}

// -----------------------------------------------------------------------------

  /////////////////////////////////////
 // Scifi x Comics x Creatives Club //
/////////////////////////////////////

class Webring_scifi_comics_creativesclub extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.shadowRoot.appendChild(template_scifi_comics_creativesclub.content.cloneNode(true));
  }
}

let template_scifi_comics_creativesclub = document.createElement("template");
customElements.define('smallweb-subway-scifi_comics_creativesclub', Webring_scifi_comics_creativesclub);
insertWidget_scifi_comics_creativesclub();

function insertWidget_scifi_comics_creativesclub() {
  template_scifi_comics_creativesclub.innerHTML = `
    <div class="webring_scifi_comics_creativesclub">
      <h3>The Smallweb Subway</h3>
      <div>
        <div class="lines">
          <div>
            <button id="tri-left_scifi" onclick="goToPrev_scifi()"></button>
            <div id="line_scifi">
            </div>
            <button id="tri-right_scifi" onclick="goToNext_scifi()"></button>
          </div>
          <div>
            <button id="tri-left_creativesclub" onclick="goToPrev_creativesclub()"></button>
            <div id="line_creativesclub">
            </div>
            <button id="tri-right_creativesclub" onclick="goToNext_creativesclub()"></button>
          </div>
          <div>
            <button id="tri-left_comics" onclick="goToPrev_comics()"></button>
            <div id="line_comics">
            </div>
            <button id="tri-right_comics" onclick="goToNext_comics()"></button>
          </div>
        </div>
        <div class="station">
          <div id="outer-black">
            <div id="outer-white">
              <div id="inner-black">
                <div id="inner-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button id="label_scifi" onclick="goTo_scifi()" title="Sites with original scifi artwork or themes">SCIFI</button>
        <button id="label_comics" onclick="goTo_comics()" title="Sites with original comics">COMICS</button>
      </div>
      <div>
        <button id="label_creativesclub" onclick="goTo_creativesclub()" title="Sites of members of Creatives Club, a local art club with chapters in Colorado and Washington, DC">CREATIVES CLUB</button>
      </div>
    </div>

    <style>
      .webring_scifi_comics_creativesclub {
        width: 100%;
        height: auto;
      }
      .webring_scifi_comics_creativesclub > div {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .lines {
        position: absolute;
      }
      .lines > div {
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      }
      .station {
        z-index: 1;
      }
      h3 {
        text-align: center;
        margin-bottom: 20px;
        padding-top: 10px;
      }
      p {
        text-align: center;
        margin-top: 10px;
        margin-bottom: 10px;
        padding-bottom: 10px;
      }

      /*********/
      /* scifi */
      /*********/
      #tri-left_scifi {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #A1A3A1;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_scifi:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_scifi {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #A1A3A1;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_scifi:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_scifi {
        width: 120px;
        height: 20px;
        background: #A1A3A1;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /**********/
      /* Comics */
      /**********/

      #tri-left_comics {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #f7941d;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_comics:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_comics {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #f7941d;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_comics:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_comics {
        width: 120px;
        height: 20px;
        background: #f7941d;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #inner-black {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-white {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }

      /******************/
      /* Creatives Club */
      /******************/

      #tri-left_creativesclub {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #fad447;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_creativesclub:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_creativesclub {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #fad447;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_creativesclub:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_creativesclub {
        width: 120px;
        height: 20px;
        background: #fad447;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #inner-black {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-white {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }
      #label_scifi {
        margin-top: 10px;
        margin-left: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #A1A3A1;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_scifi:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
      #label_creativesclub {
        margin-top: 10px;
        margin-right: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #fad447;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_creativesclub:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
      #label_comics {
        margin-top: 10px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #f7941d;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_comics:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
    </style>
  `;
}

// -----------------------------------------------------------------------------

  ////////////////////////////
 // Zines x Creatives Club //
////////////////////////////

class Webring_zines_creativesclub extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.shadowRoot.appendChild(template_zines_creativesclub.content.cloneNode(true));
  }
}

let template_zines_creativesclub = document.createElement("template");
customElements.define('smallweb-subway-zines_creativesclub', Webring_zines_creativesclub);
insertWidget_zines_creativesclub();

function insertWidget_zines_creativesclub() {
  template_zines_creativesclub.innerHTML = `
    <div class="webring_zines_creativesclub">
      <h3>The Smallweb Subway</h3>
      <div>
        <div class="lines">
          <div>
            <button id="tri-left_zines" onclick="goToPrev_zines()"></button>
            <div id="line_zines">
            </div>
            <button id="tri-right_zines" onclick="goToNext_zines()"></button>
          </div>
          <div>
            <button id="tri-left_creativesclub" onclick="goToPrev_creativesclub()"></button>
            <div id="line_creativesclub">
            </div>
            <button id="tri-right_creativesclub" onclick="goToNext_creativesclub()"></button>
          </div>
        </div>
        <div class="station">
          <div id="outer-black">
            <div id="outer-white">
              <div id="inner-black">
                <div id="inner-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button id="label_zines" onclick="goTo_zines()" title="Sites with original zines or resources for zinemaking">ZINES</button>
        <button id="label_creativesclub" onclick="goTo_creativesclub()" title="Sites of members of Creatives Club, a local art club with chapters in Colorado and Washington, DC">CREATIVES CLUB</button>
      </div>
    </div>

    <style>
      .webring_zines_creativesclub {
        width: 100%;
        height: auto;
      }
      .webring_zines_creativesclub > div {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .lines {
        position: absolute;
      }
      .lines > div {
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      }
      .station {
        z-index: 1;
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

      /*********/
      /* Zines */
      /*********/
      #tri-left_zines {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #0077c0;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_zines:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_zines {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #0077c0;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_zines:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_zines {
        width: 120px;
        height: 20px;
        background: #0077c0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /******************/
      /* Creatives Club */
      /******************/

      #tri-left_creativesclub {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #fad447;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_creativesclub:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_creativesclub {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #fad447;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_creativesclub:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_creativesclub {
        width: 120px;
        height: 20px;
        background: #fad447;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #inner-black {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-white {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }
      #label_zines {
        margin-top: 10px;
        margin-left: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #0077c0;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_zines:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
      #label_creativesclub {
        margin-top: 10px;
        margin-right: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #fad447;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_creativesclub:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
    </style>
  `;
}

// -----------------------------------------------------------------------------

  ////////////////////
 // Zines x Poetry //
////////////////////

class Webring_zines_poetry extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.shadowRoot.appendChild(template_zines_poetry.content.cloneNode(true));
  }
}

let template_zines_poetry = document.createElement("template");
customElements.define('smallweb-subway-zines_poetry', Webring_zines_poetry);
insertWidget_zines_poetry();

function insertWidget_zines_poetry() {
  template_zines_poetry.innerHTML = `
    <div class="webring_zines_poetry">
      <h3>The Smallweb Subway</h3>
      <div>
        <div class="lines">
          <div>
            <button id="tri-left_zines" onclick="goToPrev_zines()"></button>
            <div id="line_zines">
            </div>
            <button id="tri-right_zines" onclick="goToNext_zines()"></button>
          </div>
          <div>
            <button id="tri-left_poetry" onclick="goToPrev_poetry()"></button>
            <div id="line_poetry">
            </div>
            <button id="tri-right_poetry" onclick="goToNext_poetry()"></button>
          </div>
        </div>
        <div class="station">
          <div id="outer-black">
            <div id="outer-white">
              <div id="inner-black">
                <div id="inner-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button id="label_zines" onclick="goTo_zines()" title="Sites with original zines or resources for zinemaking">ZINES</button>
        <button id="label_poetry" onclick="goTo_poetry()" title="Sites showcasing original poetry">POETRY</button>
      </div>
    </div>

    <style>
      .webring_zines_poetry {
        width: 100%;
        height: auto;
      }
      .webring_zines_poetry > div {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .lines {
        position: absolute;
      }
      .lines > div {
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      }
      .station {
        z-index: 1;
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

      /*********/
      /* Zines */
      /*********/
      #tri-left_zines {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #0077c0;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_zines:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_zines {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #0077c0;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_zines:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_zines {
        width: 120px;
        height: 20px;
        background: #0077c0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /**********/
      /* Poetry */
      /**********/

      #tri-left_poetry {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #e51937;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_poetry:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_poetry {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #e51937;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_poetry:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_poetry {
        width: 120px;
        height: 20px;
        background: #e51937;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #inner-black {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-white {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }
      #label_zines {
        margin-top: 10px;
        margin-left: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #0077c0;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_zines:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
      #label_poetry {
        margin-top: 10px;
        margin-right: 5px;
        width: 120px;
        height: 30px;
        border-radius: 15px;
        background: #e51937;
        color: black;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #label_poetry:hover {
        background: black;
        color: white;
        cursor: pointer;
      }
    </style>
  `;
}

// -----------------------------------------------------------------------------

  /////////////////////
 // Central Station //
/////////////////////

class Webring_central extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: "open" })
    this.shadowRoot.appendChild(template_central.content.cloneNode(true));
  }
}

let template_central = document.createElement("template");
customElements.define('smallweb-subway-central', Webring_central);
insertWidget_central();

function insertWidget_central() {
  template_central.innerHTML = `
    <div class="webring_central">
      <div class="lines">
        <div>
          <button id="tri-left_scifi" onclick="goToPrev_scifi()"></button>
          <div id="line_scifi">
          </div>
          <button id="tri-right_scifi" onclick="goToNext_scifi()"></button>
        </div>
        <div>
          <button id="tri-left_zines" onclick="goToPrev_zines()"></button>
          <div id="line_zines">
          </div>
          <button id="tri-right_zines" onclick="goToNext_zines()"></button>
        </div>
        <div>
          <button id="tri-left_doodlecrew" onclick="goToPrev_doodlecrew()"></button>
          <div id="line_doodlecrew">
          </div>
          <button id="tri-right_doodlecrew" onclick="goToNext_doodlecrew()"></button>
        </div>
        <div>
          <button id="tri-left_creativesclub" onclick="goToPrev_creativesclub()"></button>
          <div id="line_creativesclub">
          </div>
          <button id="tri-right_creativesclub" onclick="goToNext_creativesclub()"></button>
        </div>
        <div>
          <button id="tri-left_comics" onclick="goToPrev_comics()"></button>
          <div id="line_comics">
          </div>
          <button id="tri-right_comics" onclick="goToNext_comics()"></button>
        </div>
        <div>
          <button id="tri-left_poetry" onclick="goToPrev_poetry()"></button>
          <div id="line_poetry">
          </div>
          <button id="tri-right_poetry" onclick="goToNext_poetry()"></button>
        </div>
      </div>
      <div class="station">
        <div id="outer-black">
          <div id="outer-white">
            <div id="inner-black">
              <div id="inner-white"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      .webring_central {
        display: flex;
        width: 100%;
        height: auto;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .lines {
        position: absolute;
      }
      .lines > div {
        display: flex;
        gap: 20px;
        align-items: center;
        justify-content: center;
      }
      .station {
        z-index: 1;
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

      /*********/
      /* Scifi */
      /*********/
      #tri-left_scifi {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #A1A3A1;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_scifi:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_scifi {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #A1A3A1;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_scifi:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_scifi {
        width: 120px;
        height: 20px;
        background: #A1A3A1;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /*********/
      /* Zines */
      /*********/
      #tri-left_zines {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #0077c0;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_zines:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_zines {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #0077c0;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_zines:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_zines {
        width: 120px;
        height: 20px;
        background: #0077c0;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /***************/
      /* Doodle Crew */
      /***************/

      #tri-left_doodlecrew {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #25b233;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_doodlecrew:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_doodlecrew {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #25b233;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_doodlecrew:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_doodlecrew {
        width: 120px;
        height: 20px;
        background: #25b233;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /******************/
      /* Creatives Club */
      /******************/

      #tri-left_creativesclub {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #fad447;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_creativesclub:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_creativesclub {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #fad447;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_creativesclub:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_creativesclub {
        width: 120px;
        height: 20px;
        background: #fad447;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /**********/
      /* Comics */
      /**********/

      #tri-left_comics {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #f7941d;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_comics:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_comics {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #f7941d;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_comics:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_comics {
        width: 120px;
        height: 20px;
        background: #f7941d;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /**********/
      /* Poetry */
      /**********/

      #tri-left_poetry {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid #e51937;
        border-bottom: 10px solid transparent;
        outline: none;
        cursor: pointer;
      }
      #tri-left_poetry:hover {
        border-top: 10px solid transparent;
        border-left: none;
        border-right: 20px solid black;
        border-bottom: 10px solid transparent;
      }
      #tri-right_poetry {
        width: 0;
        height: 0;
        background: none;
        border-top: 10px solid transparent;
        border-left: 20px solid #e51937;
        border-right: none;
        border-bottom: 10px solid transparent;
        cursor: pointer;
      }
      #tri-right_poetry:hover {
        border-top: 10px solid transparent;
        border-left: 20px solid black;
        border-right: none;
        border-bottom: 10px solid transparent;
      }
      #line_poetry {
        width: 120px;
        height: 20px;
        background: #e51937;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #outer-black {
        width: 80px;
        height: 80px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #outer-white {
        width: 60px;
        height: 60px;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-black {
        width: 40px;
        height: 40px;
        background: black;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #inner-white {
        width: 20px;
        height: 20px;
        background: white;
        border-radius: 50%;
      }
    </style>
  `;
}
