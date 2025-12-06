interface BadgeProps {
    text: string;
    variant?: 'orange' | 'green' | 'blue' | 'purple';
    size?: 'sm' | 'md' | 'lg';
}

const variantClasses = {
    orange: 'bg-orange-100 text-orange-800 border-orange-300',
    green: 'bg-green-100 text-green-800 border-green-300',
    blue: 'bg-blue-100 text-blue-800 border-blue-300',
    purple: 'bg-purple-100 text-purple-800 border-purple-300',
};

const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
};

export default function Badge({ text, variant = 'orange', size = 'md' }: BadgeProps) {
    return (
        <span className={`inline-flex items-center font-semibold rounded-full border ${variantClasses[variant]} ${sizeClasses[size]}`}>
            {text}
        </span>
    );
}
