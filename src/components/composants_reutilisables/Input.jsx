function Input({labelInput,typeInput,nameInput,valeurMin,valeurMax})
{
    return(
        <>
            <div className="input-item">
                <label htmlFor={labelInput}>{labelInput}</label><br/>
                <input type={typeInput} name={nameInput} className="champ-reservation" min={valeurMin} max={valeurMax} required/>
            </div>
        </>
    );
}

export default Input;