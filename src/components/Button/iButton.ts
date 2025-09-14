export enum ButtonColor {
    Warning = 'bg-yellow-500 hover:bg-yellow-400',
    Error = 'bg-red-500 hover:bg-red-400',
    Success = 'bg-green-500 hover:bg-green-400'
}

export interface IButton {
    label?: string;
    onClick?: () => void;
    color: ButtonColor;
}