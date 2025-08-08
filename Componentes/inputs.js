export class Input extends HTMLElement{
    constructor(){
        super();
        this.attachShadow({mode:'open'});
        this.placeholder =this.getAttribute("placeholder") || ""
        this.type = this.getAttribute("type") || ""
        this.label = this.getAttribute("label") || ""
        this.render();

    }
    render(){
        const style =
        `
        input{
            border: 2px solid rgb(3, 21, 184);
            padding: 10px;
            border-radius: 5px;
            width: 300px;  
        }
        input:hover{
            
        }

        `
        this.shadowRoot.innerHTML=
        `
        <style>${style}</style>
        <input 
          ${this.type ? `type="${this.type}"` :""} 
          ${this.placeholder ? `placeholder="${this.placeholder}"` : ""}
          ${this.label ? `label="${this.label}"`: ""}

        >
        `
    }
}
customElements.define("uc-input", Input)