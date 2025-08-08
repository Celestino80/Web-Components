export class CardImageButton extends HTMLElement{
    constructor(){
        super();
        this.attachShadow({mode:'open'});
        this.render();
    }
    render(){
        const style=
        `
            .card{
                background-color: #fff;
                border-radius:8px;
                padding: 10px;
                box-shadow:0 2px 6px rgba(0, 0, 0, 0.3) ;
                max-width: 300px;
                font-family: Arial;
            }
            h2{
                margin-top: 0;
                font-size: 19px;
                Text-align:center;
            }
            .conteudo{
                margin-top: 0;
                font-size: 19px;
            }
            .img{
                display: flex;
                justify-content: center;
                margin-bottom:10px;
            }
            ::slotted(img){
                max-width:150px;
                border-radius:4px;
                height:auto;
            }
            uc-button{
                margin-top:10px;
            }
        `
        this.shadowRoot.innerHTML=
        `
            <style> ${style} </style>
            <div class="card">
                <div class="img">
                    <img src="" alt="" name="image">
                    <slot name="image"></slot>
                </div>
                <h2> <slot name="titulo"></slot> </h2>
                <div class="conteudo"> <slot name="conteudo"></slot> </div>
                <uc-button><slot name="button" ></slot></uc-button>
            </div>
        `
    }
}
customElements.define('uc-card-img-button', CardImageButton)