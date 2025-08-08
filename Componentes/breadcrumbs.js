export class Breadcrumbs extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.render();
    }
  
    render() {
      const style =
      `
        .breadcrumbs {
          display: flex;
          padding: 10px;
          gap: 3px; 
        }
        nav {
          font-family: Arial;
        }
        ::slotted(a) {
          color: rgb(3, 21, 184);
          margin-right: 15px;
          cursor: pointer;
          text-decoration: none;
        }
        ::slotted(a:not(:last-child))::after {
          content: " > ";
        }
      `
      ;
      this.shadowRoot.innerHTML = `
        <style>${style}</style>
        <nav class="breadcrumbs">
          <slot></slot>
        </nav>
      `;
    }
  }
  customElements.define('uc-breadcrumbs', Breadcrumbs);
  