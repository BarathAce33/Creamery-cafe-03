import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-caramel-600 hover:-translate-y-0.5 hover:shadow-lifted",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/70",
        outline:
          "border border-border bg-transparent text-foreground hover:border-caramel-500 hover:text-caramel-700",
        ghost: "text-foreground hover:bg-muted hover:text-foreground",
        light:
          "bg-cream-50 text-espresso-900 shadow-soft hover:bg-white hover:-translate-y-0.5 hover:shadow-lifted",
        dark: "bg-espresso-900 text-cream-50 hover:bg-espresso-800 hover:-translate-y-0.5 hover:shadow-lifted",
        whatsapp:
          "bg-[#1FAF5A] text-white shadow-soft hover:bg-[#178E49] hover:-translate-y-0.5 hover:shadow-lifted",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-[0.82rem]",
        lg: "h-[3.4rem] px-8 text-[0.95rem]",
        icon: "h-11 w-11",
        "icon-sm": "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
