export class Checkbox extends HTMLElement{
    constructor(){
        super();
        this.label = this.getAttribute("label") || ""
        this.attachShadow({mode:"open"})
        this.render();
    }
    render(){
    const style =
    `
    label{
        font-family: Arial;
    }
    `
    this.shadowRoot.innerHTML=
    `
    <style>${style}</style>
        <label>
            <input type="checkbox" >
            ${this.label}
        </label>
    `
    }
}
customElements.define("uc-checkbox", Checkbox)