
import React from 'react';
import { cn } from "@/lib/utils"

interface EmptyStateProps {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, icon, className }) => {
    return (
        <div className={cn(
            "flex flex-col items-center justify-center p-16 text-center bg-white rounded-md border border-border min-h-[400px]",
            className
        )}>
            {icon && <div className="mb-6 text-muted-foreground [&>svg]:w-12 [&>svg]:h-12">{icon}</div>}
            <h3 className="font-serif text-2xl font-bold mb-4 text-primary">
                {title}
            </h3>
            {description && (
                <p className="font-sans text-muted-foreground max-w-md mx-auto">
                    {description}
                </p>
            )}
        </div>
    );
};

export default EmptyState;
