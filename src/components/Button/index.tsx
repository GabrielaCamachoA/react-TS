import type { IButton } from "./iButton"

export const Button = ({label,color, onClick}: IButton) => {
    return (
        <button className={`rounded-xl p-2 cursor-pointer ${color}`} onClick={onClick}>{label}</button>
    )
}