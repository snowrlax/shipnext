function HeaderTagline({ heading, highlightedText }: { heading: string, highlightedText: string }) {
    return (
        <span className="whitespace-nowrap relative">
            <span className="mr-3 sm:mr-4 md:mr-5">{heading}</span>
            <span className="relative whitespace-nowrap">
                <span className="absolute bg-neutral-content -left-2 -top-1 -bottom-1 -right-2 md:-left-3 md:-top-0 md:-bottom-0 md:-right-3 -rotate-1">
                </span>
                <span className="relative text-neutral">{highlightedText}</span>
            </span>
        </span>
    )
}

export default HeaderTagline