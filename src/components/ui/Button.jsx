import './Button.css'

function Button({ text, onClick, className = '' }) {
    return (
        <>
            <div className={`button textButton ${className}`} onClick={onClick}>
                {text}
            </div>
        </>
    )
}

export default Button
