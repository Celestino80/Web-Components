export class Tabela extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"});
        this.render();
    }
    render() {
        const style = `
        table {
            font-family: arial;
            border: 1px solid black;
            border-collapse: collapse;
        }
        th, tr, td {
            border: 1px solid black;
            padding: 8px;
            text-align:center;
        }
        `;
        this.shadowRoot.innerHTML = `
        <style>${style}</style>
        <table>
            ${this.innerHTML}
        </table>
        `;
    }
}
customElements.define('uc-tabela', Tabela);