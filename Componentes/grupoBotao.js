export class GrupoBotao extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.render();
    }
  
    render() {
      const style = `
        .grupoBotao {
          display: flex;
          gap:5px;
        }
      `;
  
      this.shadowRoot.innerHTML = `
        <style>${style}</style>
        <div class="grupoBotao">
          <slot></slot>
        </div>
      `;
    }
  }
  
  customElements.define('uc-grupo-botao', GrupoBotao);
  