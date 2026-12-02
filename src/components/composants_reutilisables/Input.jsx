function Input({labelInput,typeInput,nameInput,valeur,onChange,valeurMin,valeurMax})
{
    return(
        <>
            <div className="input-item">
                <label htmlFor={labelInput}>{labelInput}</label><br/>
                <input type={typeInput} name={nameInput} className="champ-reservation" min={valeurMin} max={valeurMax} value={valeur} onChange={onChange} required/>
            </div>
        </>
    );
}

export default Input;