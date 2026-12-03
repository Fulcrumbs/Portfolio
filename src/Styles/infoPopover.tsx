export default function InfoModal({content} : {content: string}){
    return(
        <div style={{
            position: "absolute", 
            maxWidth:'50%',
            right:'5px'          
            }} >
            <button popoverTarget="page-info" style={{backgroundColor: 'transparent', border: 'none'}}>
                <img src={'/Assets/svgs/infoSymbol.svg'}/>
            </button>
            <div id="page-info" popover="manual" style={{
                positionArea:'bottom',
                backgroundColor:'rgba(20, 20, 20, 0.9)', 
                maxWidth:'40%',
                minHeight:'50%',
                borderRadius:'5px',
                fontFamily:'Archivo Narrow',
                color:'var(--body-text-color)',
                right:'0.5rem'
            }}>
                {content}
            </div>
        </div>
    )
}