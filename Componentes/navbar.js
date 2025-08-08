export class NavBar extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.render();
    }
  
    render() {
      const style = `
      .navbar{
          display: flex;
          padding: 10px;
      }  
      
      nav {
          background-color: #aaaaaa;
          padding: 10px;          
        }
  
        ::slotted(a) {
          font-family: Arial;
          text-decoration: none;
          margin-right: 15px;
          cursor: pointer;
          color:white;
        }
  
        ::slotted(a):hover {
          text-decoration: underline;
        }
      `;
  
      this.shadowRoot.innerHTML = `
        <style>${style}</style>
        <div class="navbar">
          <nav>
            <slot></slot>
          </nav>
        </div>
      `;
    }
  }
  
  customElements.define('uc-nav', NavBar);
