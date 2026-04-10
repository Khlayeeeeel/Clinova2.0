import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    {
        variants: {
            variant: {
                default:
                    "border-transparent bg-neutral-100 text-neutral-700 hover:bg-neutral-200",
                secondary:
                    "border-transparent bg-primary-50 text-primary-700 hover:bg-primary-100",
                destructive:
                    "border-transparent bg-red-50 text-red-600 hover:bg-red-100",
                success:
                    "border-transparent bg-green-50 text-green-700 hover:bg-green-100",
                warning:
                    "border-transparent bg-amber-50 text-amber-600 hover:bg-amber-100",
                info:
                    "border-transparent bg-blue-50 text-blue-600 hover:bg-blue-100",
                outline: "text-neutral-600 border-neutral-200",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
)

function Badge({ className, variant, ...props }) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    )
}

export { Badge, badgeVariants }
