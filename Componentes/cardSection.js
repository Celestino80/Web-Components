export class CardSection extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.render();
    }
  
    render() {
      const style = `
        .cardSection {
          display: flex;
          gap:20px;
        }
      `;
  
      this.shadowRoot.innerHTML = `
        <style>${style}</style>
        <div class="cardSection">
          <slot></slot>
        </div>
      `;
    }
  }
  
  customElements.define('uc-card-section', CardSection);
  