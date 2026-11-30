export interface DropdownItem {
    label: string;
    to?: string;
    action?: () => void
}

export interface Dropdown {
    items?: DropdownItem[];
    trigger?: 'hover' | 'click';
    align?: 'left' | 'right';
    triggerClass?: string;
    menuClass?: string;
    panelClass?: string;
    itemClass?: string;
}
