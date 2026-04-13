import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
    {
        variants: {
            variant: {
                default: "bg-primary-500 text-white shadow-sm hover:bg-primary-600 hover:shadow-md hover:-translate-y-0.5",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-neutral-200 bg-white hover:bg-neutral-50 hover:text-neutral-800",
                secondary: "bg-secondary-50 text-secondary-600 hover:bg-secondary-100",
                ghost: "hover:bg-neutral-100 hover:text-neutral-800",
                link: "text-primary-600 underline-offset-4 hover:underline",
            },
            size: {
                default: "h-11 px-6 py-2",
                sm: "h-9 rounded-md px-4",
                lg: "h-12 rounded-lg px-8",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
    if (asChild && React.Children.count(props.children) === 1) {
        const child = React.Children.only(props.children);
        return React.cloneElement(child, {
            className: cn(buttonVariants({ variant, size, className }), child.props.className),
            ref,
            ...props,
            children: child.props.children,
        });
    }

    return (
        <button
            className={cn(buttonVariants({ variant, size, className }))}
            ref={ref}
            {...props}
        />
    )
})
Button.displayName = "Button"

export { Button, buttonVariants }
