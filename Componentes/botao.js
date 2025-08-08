export class Botao extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.render();
    }
    render() {
      const style = `
        button {
          padding: 12px 24px;
          font-size: 16px;
          border-radius: 8px;
          color: white;
          background-color: blue;
          border: none;
          cursor: pointer;
        }
        button:hover {
          background-color: rgb(3, 21, 184);
        }
      `
      this.shadowRoot.innerHTML=
      `
      <style>${style}</style>
      <button>
        <slot></slot>
      </button>
      `
    }
  }
customElements.define('uc-button', Botao);
  