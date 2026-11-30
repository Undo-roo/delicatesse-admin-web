export interface BaseAvatar {
    name?: string;
    src?: string;
    size?: number;
    hideName?: boolean;
    variant?: 'default' | 'secondary';
    shape?: 'square' | 'circle'
}
